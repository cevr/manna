import { Clock, DateTime, Effect, Match, Option, Predicate } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import type * as AtomRegistry from 'effect/reactivity/AtomRegistry';

import { type Device, type Kind, pick } from './devices';
import type { NativeError, Ports } from './ports';
import { abort, type Folder, finish, nextNumber, partialName, sweep, takeName } from './takes';
import { roomToRecord, words } from './words';

/** Where the window stands: starting, unable to show a picture (and why), live, recording since a time, or saving. */
export type Phase =
  | { readonly _tag: 'Starting' }
  | { readonly _tag: 'Blocked'; readonly reason: string }
  | { readonly _tag: 'Live' }
  | { readonly _tag: 'Recording'; readonly since: number; readonly partial: string }
  | { readonly _tag: 'Saving' };

/** A take of this session, in the strip. */
export interface Take {
  readonly path: string;
  readonly name: string;
  readonly seconds: number;
}

export const phase = Atom.make<Phase>({ _tag: 'Starting' }).pipe(Atom.keepAlive);
export const cameras = Atom.make<ReadonlyArray<Device>>([]).pipe(Atom.keepAlive);
export const microphones = Atom.make<ReadonlyArray<Device>>([]).pipe(Atom.keepAlive);
export const camera = Atom.make(Option.none<Device>()).pipe(Atom.keepAlive);
export const microphone = Atom.make(Option.none<Device>()).pipe(Atom.keepAlive);
export const format = Atom.make('').pipe(Atom.keepAlive);
export const level = Atom.make(-160).pipe(Atom.keepAlive);
/** The time of the meter's last reading, in milliseconds: the clock the elapsed time reads. */
export const tick = Atom.make(0).pipe(Atom.keepAlive);
export const inbox = Atom.make('').pipe(Atom.keepAlive);
export const takes = Atom.make<ReadonlyArray<Take>>([]).pipe(Atom.keepAlive);
export const notice = Atom.make(Option.none<string>()).pipe(Atom.keepAlive);
export const playing = Atom.make(Option.none<string>()).pipe(Atom.keepAlive);
/** Whether the iPhone is among the cameras (always, for the test sample). */
export const iphoneHere = Atom.make(true).pipe(Atom.keepAlive);
/** The test sample running in place of the devices, when the launch asked for it. */
const sampleSource = Atom.make(Option.none<string>()).pipe(Atom.keepAlive);

const kinds: ReadonlyArray<Kind> = ['iphone', 'builtin', 'external', 'sample'];
const deviceOf = (source: {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
}): Device => ({
  id: source.id,
  name: source.name,
  kind: kinds.find((kind) => kind === source.kind) ?? 'external',
});

/** Whether a take is open: recording, or being saved. */
const isBusy = Predicate.or(Predicate.isTagged('Recording'), Predicate.isTagged('Saving'));
/** Whether the window has settled after a take: live, or unable to show a picture. */
const isSettled = Predicate.or(Predicate.isTagged('Live'), Predicate.isTagged('Blocked'));

/** An instant on the Mac's own clock, which take names read. */
const localAt = (millis: number) =>
  DateTime.makeZonedUnsafe(millis, { timeZone: DateTime.zoneMakeLocal() });

const keys = { camera: 'camera', microphone: 'microphone', inbox: 'inbox' } as const;
const sample: Device = { id: 'sample', name: 'Test sample', kind: 'sample' };

/** The window's acts over its atoms in `registry`, each an Effect that never fails: a failure is said in the window. */
export const makeSlate = (registry: AtomRegistry.AtomRegistry, ports: Ports) => {
  const { native, kept } = ports;
  const folder: Folder<NativeError> = {
    list: native.list,
    place: native.place,
    remove: native.remove,
  };
  const set = <A>(atom: Atom.Writable<A>, value: A) => Effect.sync(() => registry.set(atom, value));
  const get = <A>(atom: Atom.Atom<A>) => Effect.sync(() => registry.get(atom));
  const say = (text: Option.Option<string>) => set(notice, text);
  const block = (reason: string) => set(phase, { _tag: 'Blocked', reason });

  const openSample = (path: string) =>
    Effect.gen(function* () {
      yield* set(cameras, [sample]);
      yield* set(microphones, [sample]);
      yield* set(camera, Option.some(sample));
      yield* set(microphone, Option.some(sample));
      yield* set(format, yield* native.openSample(path));
      yield* set(phase, { _tag: 'Live' });
    });

  const refused = Effect.gen(function* () {
    const asked = yield* native.access;
    const unanswered = asked.camera === 'undetermined' || asked.microphone === 'undetermined';
    const access = unanswered && (yield* native.authorize);
    const answers = access || asked;
    const which: ReadonlyArray<readonly ['Camera' | 'Microphone', string]> = [
      ['Camera', answers.camera],
      ['Microphone', answers.microphone],
    ];
    return which.filter(([, answer]) => answer === 'denied').map(([name]) => name);
  });

  const openDevices = Effect.gen(function* () {
    if (isBusy(yield* get(phase))) return;
    const denied = yield* refused;
    if (denied.length > 0) return yield* block(words.denied(denied));
    const sources = yield* native.sources;
    const videos = sources.cameras.map(deviceOf);
    const audios = sources.microphones.map(deviceOf);
    yield* set(cameras, videos);
    yield* set(microphones, audios);
    yield* set(
      iphoneHere,
      videos.some((device) => device.kind === 'iphone'),
    );
    const chosenCamera = pick(videos, yield* kept.get(keys.camera));
    const chosenMicrophone = pick(audios, yield* kept.get(keys.microphone));
    yield* set(camera, chosenCamera);
    yield* set(microphone, chosenMicrophone);
    if (Option.isNone(chosenCamera))
      return yield* Effect.andThen(native.close, block(words.noCamera));
    if (Option.isNone(chosenMicrophone))
      return yield* Effect.andThen(native.close, block(words.noMicrophone));
    yield* set(format, yield* native.open(chosenCamera.value.id, chosenMicrophone.value.id));
    yield* set(phase, { _tag: 'Live' });
  });

  /** Runs the devices (or the test sample) in the preview, picking the camera and microphone anew. */
  const refresh = Effect.gen(function* () {
    const running = yield* get(sampleSource);
    yield* Option.match(running, { onNone: () => openDevices, onSome: openSample });
  }).pipe(
    Effect.catchTag('NativeError', (error) =>
      block(`The camera could not start: ${error.reason}.`),
    ),
  );

  /** The device choice again once a take ends, as a device lost mid-take was kept until then (not for the test sample). */
  const afterTake = Effect.flatMap(get(sampleSource), (running) =>
    Option.match(running, { onNone: () => refresh, onSome: () => Effect.void }),
  );

  const run = (effect: Effect.Effect<void>) => {
    Effect.runFork(effect);
  };

  const stop = (since: number, partial: string) =>
    Effect.gen(function* () {
      yield* set(phase, { _tag: 'Saving' });
      const ended = yield* native.stop;
      const dir = yield* get(inbox);
      if (ended._tag === 'Broken') {
        yield* abort(folder, partial);
        return yield* say(Option.some(words.failed(ended.reason)));
      }
      const path = yield* finish(folder, dir, partial, localAt(since));
      const take = { path, name: path.slice(path.lastIndexOf('/') + 1), seconds: ended.seconds };
      yield* Effect.sync(() => registry.update(takes, (list) => [...list, take]));
    }).pipe(
      Effect.ensuring(Effect.ignore(native.release(partial))),
      Effect.catchTag('NativeError', (error) => say(Option.some(words.failed(error.reason)))),
      Effect.ensuring(set(phase, { _tag: 'Live' })),
      Effect.andThen(afterTake),
    );

  const begin = Effect.gen(function* () {
    const dir = yield* get(inbox);
    const free = yield* native.freeBytes(dir);
    if (!roomToRecord(free)) return yield* say(Option.some(words.diskFull(free)));
    yield* say(Option.none());
    yield* set(playing, Option.none());
    const since = yield* Clock.currentTimeMillis;
    const partial = `${dir}/${partialName(String(since))}`;
    const final = `${dir}/${takeName(localAt(since), nextNumber(yield* native.list(dir)))}`;
    yield* native.record(partial, final);
    yield* set(phase, { _tag: 'Recording', since, partial });
  }).pipe(Effect.catchTag('NativeError', (error) => say(Option.some(words.failed(error.reason)))));

  /** Starts a take, or stops the one recording. */
  const press = Effect.flatMap(
    get(phase),
    Match.type<Phase>().pipe(
      Match.tagsExhaustive({
        Recording: ({ since, partial }) => stop(since, partial),
        Live: () => begin,
        Starting: () => Effect.void,
        Blocked: () => Effect.void,
        Saving: () => Effect.void,
      }),
    ),
  );

  const untilPhase = (wanted: (now: Phase) => boolean) =>
    Effect.gen(function* () {
      while (!wanted(yield* get(phase))) yield* Effect.sleep('50 millis');
    });

  /** A launch's script: `record:<ms>` records that long; `hold:<ms>` starts a take and leaves it open that long; `quit` quits. */
  const script = (text: string) =>
    Effect.forEach(text.split(','), (step) =>
      Effect.gen(function* () {
        const [act, value] = step.split(':');
        if (act === 'record') {
          yield* untilPhase((now) => now._tag !== 'Starting');
          yield* press;
          yield* Effect.sleep(Number(value ?? '2000'));
          yield* press;
          yield* untilPhase(isSettled);
        }
        if (act === 'hold') {
          yield* untilPhase((now) => now._tag !== 'Starting');
          yield* press;
          yield* Effect.sleep(Number(value ?? '2000'));
        }
        if (act === 'quit') yield* native.quit;
      }),
    );

  const start = Effect.gen(function* () {
    const launch = yield* native.launch;
    yield* set(sampleSource, launch.sample);
    const built = Option.map(ports.repository, (repo) => `${repo}/inbox`);
    const remembered = yield* kept.get(keys.inbox);
    const dir = Option.getOrElse(
      Option.orElse(launch.inbox, () => Option.orElse(remembered, () => built)),
      () => '',
    );
    yield* set(inbox, dir);
    yield* native.makeFolder(dir);
    const now = yield* Clock.currentTimeMillis;
    const swept = yield* sweep(folder, native, dir, (millis) =>
      localAt(Option.getOrElse(millis, () => now)),
    );
    yield* Effect.sync(() =>
      registry.update(takes, (list) => [
        ...list,
        ...swept.recovered.map((path) => ({
          path,
          name: path.slice(path.lastIndexOf('/') + 1),
          seconds: 0,
        })),
      ]),
    );
    if (swept.trashed.length > 0) yield* say(Option.some(words.trashed(swept.trashed.length)));
    const clock = yield* Clock.Clock;
    yield* native.onLevel((dbfs) => {
      registry.set(level, dbfs);
      registry.set(tick, clock.currentTimeMillisUnsafe());
    });
    if (Option.isNone(launch.sample)) yield* native.onSources(() => run(refresh));
    yield* refresh;
    yield* Option.match(launch.script, { onNone: () => Effect.void, onSome: script });
  }).pipe(
    Effect.catchTag('NativeError', (error) => block(`Slate could not start: ${error.reason}.`)),
  );

  const choose = (key: string, id: string) => Effect.andThen(kept.set(key, id), refresh);

  const chooseInbox = Effect.gen(function* () {
    const chosen = yield* native.chooseFolder(yield* get(inbox));
    if (Option.isNone(chosen)) return;
    yield* kept.set(keys.inbox, chosen.value);
    yield* set(inbox, chosen.value);
  }).pipe(
    Effect.catchTag('NativeError', (error) =>
      say(Option.some(`The folder could not be chosen: ${error.reason}.`)),
    ),
  );

  const discard = (take: Take) =>
    Effect.gen(function* () {
      yield* native.trash(take.path);
      yield* Effect.sync(() =>
        registry.update(takes, (list) => list.filter((t) => t.path !== take.path)),
      );
      const shown = yield* get(playing);
      if (Option.getOrUndefined(shown) === take.path) yield* set(playing, Option.none());
    }).pipe(
      Effect.catchTag('NativeError', (error) =>
        say(Option.some(`The take could not go to the Trash: ${error.reason}.`)),
      ),
    );

  return {
    effects: { start, press, refresh },
    start: () => run(start),
    chooseCamera: (id: string) => run(choose(keys.camera, id)),
    chooseMicrophone: (id: string) => run(choose(keys.microphone, id)),
    chooseInbox: () => run(chooseInbox),
    press: () => run(press),
    play: (take: Take) => registry.set(playing, Option.some(take.path)),
    stopPlaying: () => registry.set(playing, Option.none()),
    reveal: (take: Take) => run(Effect.ignore(native.reveal(take.path))),
    discard: (take: Take) => run(discard(take)),
  };
};

export type Slate = ReturnType<typeof makeSlate>;
