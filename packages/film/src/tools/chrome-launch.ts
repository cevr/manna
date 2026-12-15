// oxlint-disable-next-line effect/noNodeBuiltinImport -- Playwright starts Chrome through this module's spawn, and only that ChildProcess lets an idle Chrome leave this process free to exit
import childProcess, { type ChildProcess } from 'node:child_process';
import { Effect, Option, Predicate } from 'effect';
import { BrowserFailed } from './errors.ts';

/** How this process's Chrome is launched: the flags it was asked for, its profile and its command line. */
export interface Launch {
  readonly flags: string;
  readonly profile: string;
  readonly argv: ReadonlyArray<string>;
}

/** How long a launch may take before it fails. */
const LAUNCH_TIMEOUT = 30_000;

/** The options of Playwright's `launchPersistentContext` the engine sets. */
interface LaunchOptions {
  readonly channel: 'chromium';
  readonly ignoreDefaultArgs: true;
  readonly args: Array<string>;
  // oxlint-disable-next-line effect/noNullish -- Playwright's own option: null turns its viewport emulation off
  readonly viewport: null;
  readonly handleSIGINT: false;
  readonly handleSIGTERM: false;
  readonly handleSIGHUP: false;
  readonly timeout: number;
}

/**
 * What Playwright launches `launch` with: its own Chromium
 * (`channel: 'chromium'`, never a Chrome installed on the host), the
 * whole command line stated (`ignoreDefaultArgs`: no default of
 * Playwright's, so the keychain flags are `chromeFlags`' own), no signal
 * handler of Playwright's (Effect's runtime owns the process's signals), no
 * viewport of Playwright's (each view sizes its own), and a launch that
 * fails after `LAUNCH_TIMEOUT`.
 */
export const launchOptions = (launch: Launch): LaunchOptions => ({
  channel: 'chromium',
  ignoreDefaultArgs: true,
  args: [...launch.argv],
  // oxlint-disable-next-line effect/noNullish -- Playwright's own option: null turns its viewport emulation off
  viewport: null,
  handleSIGINT: false,
  handleSIGTERM: false,
  handleSIGHUP: false,
  timeout: LAUNCH_TIMEOUT,
});

/** A handle of Chrome's process or pipes that can hold this process's event loop open, or let it go. */
export interface Held {
  readonly ref: () => unknown;
  readonly unref: () => unknown;
}

/** Whether a value is a handle with `ref` and `unref`. */
const isHeld = (value: unknown): value is Held =>
  ['ref', 'unref'].every((name) => Predicate.isFunction(Reflect.get(Object(value), name)));

/** `value` as the handles it is: itself when it holds the loop, else none. */
const heldOf = (value: ChildProcess | ChildProcess['stdio'][number]): ReadonlyArray<Held> => {
  if (isHeld(value)) return [value];
  return [];
};

/** A process Chrome runs as: its pid, and the handles (it and its pipes) that hold this process open. */
interface Spawned {
  readonly pid: number;
  readonly handles: ReadonlyArray<Held>;
}

/** `started` as Chrome's process: its pid, and it and each pipe of its `stdio` that can be referenced. */
const spawnedOf = (started: ChildProcess): Option.Option<Spawned> =>
  Option.map(Option.fromUndefinedOr(started.pid), (pid) => ({
    pid,
    handles: [started, ...started.stdio].flatMap(heldOf),
  }));

/** A module that starts processes as node's `child_process` does. */
interface Spawner {
  spawn: (...args: ReadonlyArray<never>) => unknown;
}

/** Whether a `spawn` call's arguments start a process whose argument list holds `marker`. */
const startsWith = (args: ReadonlyArray<unknown>, marker: string) => {
  const argv = args[1];
  return Array.isArray(argv) && argv.includes(marker);
};

/**
 * `launch` run with `module`'s `spawn` (node's `child_process`, the one
 * Playwright starts Chrome with) wrapped for its length alone, restored
 * however it ends: what it answered, and the process it started whose
 * argument list holds `marker` (the launch's own `--user-data-dir`), when
 * one was started through it. Every other spawn passes through untouched.
 * Callers run one launch at a time (`openView`'s `opening`).
 */
export const spawnedDuring = <A, E>(
  marker: string,
  launch: Effect.Effect<A, E>,
  module: Spawner = childProcess,
): Effect.Effect<{ readonly value: A; readonly spawned: Option.Option<Spawned> }, E> =>
  Effect.suspend(() => {
    const original = module.spawn;
    let caught: Option.Option<Spawned> = Option.none();
    const spawn = (...args: ReadonlyArray<unknown>): ChildProcess => {
      const started: ChildProcess = Reflect.apply(original, module, args);
      if (startsWith(args, marker)) caught = Option.orElse(spawnedOf(started), () => caught);
      return started;
    };
    return Effect.acquireUseRelease(
      Effect.sync(() => Reflect.set(module, 'spawn', spawn)),
      () => Effect.map(launch, (value) => ({ value, spawned: caught })),
      () => Effect.sync(() => Reflect.set(module, 'spawn', original)),
    );
  });

/**
 * The process a launch started, else a loud failure once `close` has
 * ended what the launch opened: a Playwright that starts Chrome past
 * `child_process.spawn` would leave an idle Chrome holding this process
 * open, so it stops the launch instead.
 */
export const startedChrome = <R>(
  spawned: Option.Option<Spawned>,
  close: Effect.Effect<void, never, R>,
): Effect.Effect<Spawned, BrowserFailed, R> =>
  Option.match(spawned, {
    onSome: Effect.succeed,
    onNone: () =>
      Effect.andThen(
        close,
        BrowserFailed.make({
          reason:
            "Playwright started Chrome past child_process.spawn: this process cannot let an idle Chrome go (playwright-core's version changed how it launches)",
        }),
      ),
  });
