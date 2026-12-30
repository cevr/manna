/**
 * The mute, and the one door to a simulator that can sound: `sim-mute hold`
 * (`sim-mute/README.md`) starts a holder of its own that keeps every simulated
 * process off the Mac's speakers for as long as the simulator is booted,
 * whatever becomes of the command that asked, since the app plays on between
 * commands. `simctl` boots, spawns in or sends a link to a `Quiet` device
 * alone, and only `hold` answers one, so nothing starts unmuted. No option,
 * variable or flag turns it off.
 */
import { Brand, Console, Context, Duration, Effect, Layer, Path, Ref } from 'effect';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { MuteRefused } from './errors.ts';
import { attempt, DRIVER, type Launch, succeed } from './tools.ts';

/** Long enough for the tool's first build. */
const HOLD_LIMIT = Duration.minutes(3);
const RELEASE_LIMIT = Duration.seconds(30);

interface MuteMembers {
  /** Return once the simulator named so (or by its UDID) is held muted, or refuse. */
  readonly hold: (simulator: string) => Effect.Effect<void, MuteRefused>;
  /** End the mute if the simulator is down, else leave it held: what the tool said, its last line the peak the simulator played into the tap. */
  readonly release: (simulator: string) => Effect.Effect<string>;
  /** Whether `hold` has answered in this run, and no `release` was asked since. */
  readonly held: Effect.Effect<boolean>;
}

export class Mute extends Context.Service<Mute, MuteMembers>()('@manna/sim/Mute') {}

/** The tool's own lines, without the mark it puts before each. */
const linesOf = (output: string) =>
  output
    .split('\n')
    .map((line) => line.replace(/^\[?sim-mute[\]:] /, '').trim())
    .filter((line) => line !== '');

/** The mute over `sim-mute/sim-mute`, run by the platform's own spawner. */
export const MuteLive = Layer.effect(
  Mute,
  Effect.gen(function* () {
    const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const path = yield* Path.Path;
    const holding = yield* Ref.make(false);
    const tool = yield* Effect.orDie(
      path.fromFileUrl(new URL('../sim-mute/sim-mute', import.meta.url)),
    );
    const asked = (verb: 'hold' | 'release', simulator: string, limit: Duration.Duration) =>
      attempt(tool, [verb, simulator], limit).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      );
    return Mute.of({
      hold: (simulator) =>
        Effect.gen(function* () {
          const done = yield* asked('hold', simulator, HOLD_LIMIT).pipe(
            Effect.mapError((error) => MuteRefused.make({ simulator, reason: error.message })),
          );
          const said = linesOf(done.output);
          yield* Effect.forEach(
            said.filter((line) => line.includes('stale')),
            (line) => Console.error(`sim-mute: ${line}`),
          );
          if (done.exitCode !== 0)
            return yield* MuteRefused.make({
              simulator,
              reason: said.at(-1) ?? `sim-mute exited ${done.exitCode}`,
            });
          yield* Ref.set(holding, true);
        }),
      release: (simulator) =>
        Ref.set(holding, false).pipe(
          Effect.andThen(asked('release', simulator, RELEASE_LIMIT)),
          Effect.map((done) => linesOf(done.output).at(-1) ?? ''),
          Effect.catch((error) => Effect.succeed(error.message)),
        ),
      held: Ref.get(holding),
    });
  }),
);

/** The UDID of a simulator whose sound is held off the speakers. */
export type Quiet = string & Brand.Brand<'Quiet'>;
const quiet = Brand.nominal<Quiet>();

/** Hold the simulator muted, or fail before anything starts: the way to name its device to `simctl`. */
export const hold = Effect.fn('Sim.mute')(function* (simulator: string) {
  const mute = yield* Mute;
  yield* mute.hold(simulator);
  return (udid: string) => quiet(udid);
});

/** `use` on a simulator already booted (named or by UDID), held muted from before it begins; a run that fails lets go of one that is not booted after all. */
export const muting = <A, E, R>(simulator: string, use: Effect.Effect<A, E, R>) =>
  Effect.gen(function* () {
    const mute = yield* Mute;
    return yield* Effect.andThen(hold(simulator), use).pipe(
      Effect.onError(() => mute.release(simulator)),
    );
  });

/** Run a `simctl` verb that can start a simulator or something in it, on a muted device alone. */
export const simctl = (
  verb: 'boot' | 'bootstatus' | 'spawn' | 'openurl',
  device: Quiet,
  args: ReadonlyArray<string>,
  limit: Duration.Duration,
) => succeed('xcrun', ['simctl', verb, device, ...args], limit);

/** Run a `simctl` verb that starts nothing, so no sound can come of it. */
export const simctlStill = (
  verb:
    | 'list'
    | 'create'
    | 'install'
    | 'uninstall'
    | 'terminate'
    | 'shutdown'
    | 'get_app_container'
    | 'io',
  args: ReadonlyArray<string>,
  limit: Duration.Duration,
) => succeed('xcrun', ['simctl', verb, ...args], limit);

/** The recorder of the simulator's screen into `video`, which SIGINT ends and saves. */
export const recorder = (udid: string, video: string) =>
  ChildProcess.make(
    'xcrun',
    ['simctl', 'io', udid, 'recordVideo', '--codec', 'h264', '--force', video],
    { detached: false, forceKillAfter: '10 seconds' },
  );

/** The driver's calls that end what it runs, and so need no mute. */
const ENDS: ReadonlySet<string> = new Set(['close', 'daemon']);

/** A program that drives an app on a simulator, refused unless `hold` has answered in this run; one that only ends the drive runs always. */
const drives = Effect.fn('Sim.drives')(function* (
  tool: string,
  args: ReadonlyArray<string>,
  limit: Duration.Duration,
  options: Launch = {},
) {
  const mute = yield* Mute;
  if (!ENDS.has(args[0] ?? '') && !(yield* mute.held))
    return yield* MuteRefused.make({
      simulator: 'the simulator',
      reason: `${tool} was asked for before the mute was held; put the work inside muting (packages/sim/README.md, The mute)`,
    });
  return yield* succeed(tool, args, limit, options);
});

/** Run `agent-device`, the driver every step on a simulator runs through. */
export const agentDevice = (
  args: ReadonlyArray<string>,
  limit: Duration.Duration,
  options: Launch = {},
) => drives(DRIVER.ios, args, limit, options);

/** Run `argent`, which reads a running app from its dev server. */
export const argent = (
  args: ReadonlyArray<string>,
  limit: Duration.Duration,
  options: Launch = {},
) => drives('argent', args, limit, options);
