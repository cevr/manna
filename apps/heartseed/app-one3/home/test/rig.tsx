/* oxlint-disable effect/noGlobals, effect/noNullish, effect/noAsyncFunction, effect/noNewPromise, effect/noFixedWaitInTests -- a screen rig: it mounts home in happy-dom through React's promise-based `act`, and the runtime's forked work runs on the host's clock, so each turn is handed over in `act` until what a test waits on lands, at most 3 s. */

/**
 * Home for its tests: `HomeOver` mounted in happy-dom's page, one at a time, over the app's real
 * services, a store in memory that outlives launches, the app's state told
 * by the test through the One 3 app's own `foregroundOn`, and a recognizer
 * that hears every recital said whole at its finish.
 */

import { RegistryContext } from '@effect/atom-react';
import { Effect, Layer, Logger, Option } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import passage from 'virtual:heartseed-passage';

import { appAtoms } from '~/app/atoms';
import { appServices } from '~/app/services';
import { DictationSource, type DictationEvent } from '~/dictation';
import { CHAIN } from '~/dictation/attempt';
import { recite } from '~/dictation/script';
import { TAUGHT } from '~/promises';
import { Haptics } from '~/sayit';
import { clockOf, type Time } from '~/test/clock';
import { waitUntil } from '~/test/elapsed';

import { naturalModule } from '../../natural/live';
import { voiceSource } from '../../reading/live';
import { foregroundOn } from '../../state/foreground';
import { liveChime } from '../../today/live';
import { HomeOver, type HomeProps } from '../HomeOver';

/** The reader's store, which outlives every launch. */
export type Disk = Map<string, string>;

const refusal = (method: string, key: string) =>
  new KeyValueStore.KeyValueStoreError({ message: `test: ${method}`, method, key });

/** The store over `disk`, whose reads of a key in `unread` fail. */
const storeOf = (disk: Disk, unread: ReadonlySet<string>) =>
  Layer.succeed(
    KeyValueStore.KeyValueStore,
    KeyValueStore.makeStringOnly({
      get: (key) => {
        if (unread.has(key)) return Effect.fail(refusal('get', key));
        return Effect.sync(() => disk.get(key));
      },
      set: (key, value) => Effect.sync(() => void disk.set(key, value)),
      remove: (key) => Effect.fail(refusal('remove', key)),
      clear: Effect.fail(refusal('clear', '')),
      size: Effect.sync(() => disk.size),
      keys: Effect.sync(() => [...disk.keys()]),
    }),
  );

/** A recognizer that opens each listen and, at its finish, hears the app's own verse whole. */
const recognizer = () => {
  const told = { send: (_event: DictationEvent) => {}, session: 0 };
  const event = (kind: DictationEvent['kind']): DictationEvent => ({
    session: told.session,
    kind,
    final: false,
    runs: [],
    reason: '',
  });
  return Layer.succeed(
    DictationSource,
    DictationSource.of({
      engines: () => Effect.succeed(CHAIN.map((engine) => ({ engine, status: 'ready' }))),
      listen: (session) =>
        Effect.sync(() => {
          told.session = session;
          told.send(event('start'));
        }),
      finish: Effect.sync(() => {
        for (const { final, runs } of recite(passage.text, { every: 5, pace: 1 }))
          told.send({ ...event('result'), final, runs });
        told.send(event('end'));
      }),
      cancel: Effect.void,
      subscribe: (next) => Effect.sync(() => void (told.send = next)),
    }),
  );
};

/** What a launch may be given in place of its own: the keys whose reads fail. */
interface Given {
  readonly unread?: ReadonlySet<string>;
}

/** A launch of the app's services over `disk` at `time`. */
export const launch = (disk: Disk, time: Time, { unread = new Set() }: Given = {}) => {
  const hears = new Set<(state: string) => void>();
  const atoms = appAtoms(
    Atom.runtime(
      appServices({
        source: recognizer(),
        haptics: Layer.succeed(Haptics, Haptics.of({ tick: Effect.void })),
        store: storeOf(disk, unread),
        chime: liveChime,
        voice: voiceSource,
        natural: naturalModule,
        foreground: foregroundOn({
          current: () => 'active',
          subscribe: (listener) => {
            hears.add(listener);
            return () => hears.delete(listener);
          },
        }),
        promises: TAUGHT,
      }).pipe(Layer.provideMerge(Layer.merge(clockOf(time), Logger.layer([])))),
    ),
  );
  const registry = AtomRegistry.make();
  registry.mount(atoms.sessionView);
  registry.mount(atoms.sayItView);
  registry.mount(atoms.startHere);
  const turn = (run: () => void = () => {}) =>
    act(async () => {
      run();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  /** Runs `first`, then turns until `holds`; fails when it never does. */
  const until = async (holds: () => boolean, first: () => void = () => {}) => {
    if (
      await waitUntil(
        holds,
        3000,
        () => turn(),
        () => turn(first),
      )
    )
      return;
    await Effect.runPromise(Effect.die(`never came: ${holds}`));
  };
  const session = () => Option.getOrThrow(AsyncResult.value(registry.get(atoms.sessionView)));
  /** Turns until the services answer. */
  const answered = () =>
    until(() => Option.isSome(AsyncResult.value(registry.get(atoms.sessionView))));
  const sayIt = () => Option.getOrThrow(AsyncResult.value(registry.get(atoms.sayItView)));
  return {
    atoms,
    registry,
    turn,
    until,
    answered,
    session,
    sayIt,
    /** Tells the app's states, in order. */
    tell: (...states: ReadonlyArray<string>) =>
      turn(() => {
        for (const state of states) for (const hear of hears) hear(state);
      }),
    /** Ends the launch: its services' scopes close, and nothing it held is kept but what it wrote. */
    end: () => turn(() => registry.dispose()),
  };
};

export type Launch = ReturnType<typeof launch>;

/** What a screen may give home in place of its own. */
type Props = Partial<Pick<HomeProps, 'scrolled' | 'tips' | 'adding' | 'pictured'>>;

/** Home mounted over `app` until `first` is drawn, every way on told in `went` and every frame's text kept in `frames`. */
export const mount = async (app: Launch, given: Props = {}, first = 'h1') => {
  const host = Option.getOrThrow(Option.fromNullishOr(document.body));
  const went: Array<string> = [];
  const frames: Array<string> = [];
  const watch = new MutationObserver(() => void frames.push(String(host.textContent)));
  watch.observe(host, { childList: true, subtree: true, characterData: true });
  const go = (way: string) => () => void went.push(way);
  const root = createRoot(host);
  const draw = (props: Props) =>
    root.render(
      <RegistryContext.Provider value={app.registry}>
        <HomeOver
          atoms={app.atoms}
          scheme="light"
          sheets={{ add: <p>the Add sheet</p>, settings: () => <p>the Settings sheet</p> }}
          adding={false}
          tips={false}
          pictured
          scrolled={0}
          onScrolled={(offset) => void went.push(`scrolled ${offset}`)}
          onToday={go('today')}
          onAdd={go('add')}
          onAddDone={go('add done')}
          onAny={go('any')}
          onAbout={go('about')}
          onHow={go('how')}
          onGotIt={go('got it')}
          onOpen={(id) => void went.push(`open ${id}`)}
          {...props}
        />
      </RegistryContext.Provider>,
    );
  await app.until(
    () => host.querySelector(first) !== null,
    () => draw(given),
  );
  const button = (name: string) =>
    Option.fromNullishOr(host.querySelector(`button[aria-label="${name}"]`));
  return {
    host,
    went,
    frames,
    button,
    buttons: () =>
      [...host.querySelectorAll('button')].map((each) => each.getAttribute('aria-label') ?? ''),
    part: (id: string) =>
      Option.getOrThrow(Option.fromNullishOr(host.querySelector(`[data-testid="${id}"]`))),
    again: (props: Props) => app.turn(() => draw(props)),
    /** Presses the button `name` `times` times in one turn. */
    press: (name: string, times = 1) =>
      app.turn(() => {
        for (let press = 0; press < times; press += 1) Option.getOrThrow(button(name)).click();
      }),
    leave: async () => {
      watch.disconnect();
      await act(async () => root.unmount());
    },
  };
};
