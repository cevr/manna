/**
 * What each button of the natural voice's probe does, over the module
 * itself and the voice that reads through it, as v2's probe does: each act
 * tells what it saw through `show`. The app's own voice is not in it.
 */

import { Clock, Effect, Fiber, Layer, ManagedRuntime, Option, Stream } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import { dev } from 'virtual:heartseed-build';
import passage from 'virtual:heartseed-passage';

import { BIBLE_BOOKS } from '@manna/core/bible';

import { versesOf } from '~/kjv';
import { lexicon } from '~/natural/lexicon';
import { baseFor, FILES, type NaturalVoice, REVISION, TOTAL_BYTES } from '~/natural/manifest';
import { NaturalModule } from '~/natural/module';
import {
  type LoadOutcome,
  type ProbeView,
  readBegun,
  readRendered,
  readSeen,
  type ReadTally,
  recording,
  soakBegun,
  soakCounted,
  soakVerse,
  speakingIn,
} from '~/natural/probe';
import { BASE_KEY } from '~/natural/service';
import { naturalVoiceSource } from '~/natural/voice';
import { layer as voiceLayer, Voice } from '~/voice';

import { store } from '../live/store';
import { naturalModule } from './live';

/** Changes what the probe shows. */
export type Show = (change: (view: ProbeView) => ProbeView) => void;

/** The probe's runtime: the module, and the voice over it with every speak in `voice`, each chunk voiced shown, its choice kept nowhere. */
export const runtimeOf = (show: Show, voice: NaturalVoice) => {
  const recorded = recording((voiced) =>
    show((view) => ({ ...view, read: readRendered(view.read, voiced) })),
  ).pipe(Layer.provide(naturalModule));
  const source = speakingIn(voice).pipe(
    Layer.provide(naturalVoiceSource(lexicon)),
    Layer.provide(recorded),
  );
  const spoken = voiceLayer.pipe(Layer.provide(Layer.merge(source, KeyValueStore.layerMemory)));
  return ManagedRuntime.make(Layer.merge(naturalModule, spoken));
};

export type Runtime = ReturnType<typeof runtimeOf>;

/** Asks the module what the phone holds and shows it. */
export const refresh = Effect.fn('NaturalProbe.refresh')(function* (show: Show) {
  const module = yield* NaturalModule;
  const status = yield* module.status(REVISION, FILES);
  show((view) => ({ ...view, status }));
});

/** Shows each download event, and what the phone holds at the start and each time a download ends; it never ends itself. */
export const watchInstall = (show: Show) =>
  Effect.gen(function* () {
    const module = yield* NaturalModule;
    const runFork = Effect.runForkWith(yield* Effect.context<never>());
    yield* module.subscribeInstall((event) => {
      show((view) => ({ ...view, install: Option.some(event) }));
      if (event.kind === 'done' || event.kind === 'failed')
        runFork(Effect.provideService(refresh(show), NaturalModule, module));
    });
    yield* refresh(show);
    return yield* Effect.never;
  }).pipe(Effect.scoped);

/** Downloads from `base`; a refusal is shown as a failed download. */
export const install = Effect.fn('NaturalProbe.install')(function* (
  show: Show,
  base: Option.Option<string>,
) {
  const module = yield* NaturalModule;
  yield* module.install(baseFor(dev, base), REVISION, FILES).pipe(
    Effect.catchTag('NaturalUnavailable', ({ reason }) =>
      Effect.sync(() =>
        show((view) => ({
          ...view,
          install: Option.some({ kind: 'failed', bytes: 0, total: TOTAL_BYTES, reason }),
        })),
      ),
    ),
  );
});

/** What a load of `voice` came to. */
const loaded = (voice: NaturalVoice) =>
  NaturalModule.use((module) => module.load(REVISION, FILES, `${voice}.bin`)).pipe(
    Effect.map((millis): LoadOutcome => ({ _tag: 'Loaded', millis })),
    Effect.catchTag('NaturalUnavailable', ({ reason }) =>
      Effect.succeed<LoadOutcome>({ _tag: 'Refused', reason }),
    ),
  );

/** Loads the model with `voice`'s pack, and shows its time or its refusal. */
export const load = Effect.fn('NaturalProbe.load')(function* (show: Show, voice: NaturalVoice) {
  const outcome = yield* loaded(voice);
  show((view) => ({ ...view, load: Option.some(outcome) }));
  yield* refresh(show);
});

/** Reads Today's passage through the voice, folding each of its views into the tally until it ends. */
export const read = Effect.fn('NaturalProbe.read')(function* (show: Show) {
  const voice = yield* Voice;
  const began = yield* Clock.currentTimeMillis;
  show((view) => ({ ...view, read: readBegun }));
  const watch = yield* Effect.forkChild(
    voice.changes.pipe(
      Stream.mapEffect((seen) =>
        Effect.map(Clock.currentTimeMillis, (now) => ({ seen, at: now - began })),
      ),
      Stream.scan(
        (): ReadTally => readBegun,
        (tally, { seen, at }) => readSeen(tally, seen, at),
      ),
      Stream.tap((tally) =>
        Effect.sync(() =>
          show((view) => ({ ...view, read: { ...tally, renders: view.read.renders } })),
        ),
      ),
      Stream.takeUntil((tally) => tally.phase._tag === 'Ended'),
      Stream.runDrain,
    ),
    { startImmediately: true },
  );
  yield* voice.read(passage.text);
  yield* Fiber.join(watch);
  yield* refresh(show);
});

/** The first `asked` KJV verses in canon order. */
function* versesInOrder(asked: number) {
  let given = 0;
  for (const book of BIBLE_BOOKS) {
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      for (const verse of versesOf(book.number, chapter)) {
        if (given >= asked) return;
        given++;
        yield verse;
      }
    }
  }
}

/** Renders every chunk of the first `asked` verses in `voice`, no play, and counts. */
export const soak = Effect.fn('NaturalProbe.soak')(function* (
  show: Show,
  asked: number,
  voice: NaturalVoice,
) {
  show((view) => ({ ...view, soak: soakBegun(asked) }));
  const outcome = yield* loaded(voice);
  if (outcome._tag === 'Refused') show((view) => ({ ...view, load: Option.some(outcome) }));
  const words = lexicon(voice);
  let utterance = 0;
  for (const verse of versesInOrder(asked)) {
    utterance++;
    const came = yield* soakVerse(words, utterance, verse, voice);
    show((view) => ({ ...view, soak: soakCounted(view.soak, came) }));
    if (utterance % 1000 === 0) yield* refresh(show);
  }
  yield* refresh(show);
});

/** Removes the download and unloads the model. */
export const remove = Effect.fn('NaturalProbe.remove')(function* (show: Show) {
  yield* NaturalModule.use((module) => module.remove).pipe(
    Effect.catchTag('NaturalUnavailable', ({ reason }) =>
      Effect.logWarning('natural.probe.remove').pipe(Effect.annotateLogs({ reason })),
    ),
  );
  show((view) => ({ ...view, load: Option.none() }));
  yield* refresh(show);
});

/** Keeps `base` in the app's own store, where the app's download in a development build reads it; a failed write is the store's to log. */
export const storeBase = (base: string) =>
  KeyValueStore.KeyValueStore.use((kv) => kv.set(BASE_KEY, base)).pipe(
    Effect.catchTag('KeyValueStoreError', () => Effect.void),
    Effect.provide(store),
  );
