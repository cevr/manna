/**
 * The mute, and the one door to a simulator that can sound: `sim-mute hold`
 * (`sim-mute/README.md`) starts a holder of its own that keeps every simulated
 * process off the Mac's speakers for as long as the simulator is booted,
 * whatever becomes of the command that asked, since the app plays on between
 * commands. `simctl` boots, spawns in or sends a link to a `Quiet` device
 * alone, and only `hold` answers one, so nothing starts unmuted. No option,
 * variable or flag turns it off.
 */
import { Brand, Console, Context, Duration, Effect, Layer, Path } from 'effect';
import { ChildProcessSpawner } from 'effect/process';

import { MuteRefused } from './errors.ts';
import { attempt, succeed } from './tools.ts';

/** Long enough for the tool's first build. */
const HOLD_LIMIT = Duration.minutes(3);
const RELEASE_LIMIT = Duration.seconds(30);

interface MuteMembers {
  /** Return once the simulator named so (or by its UDID) is held muted, or refuse. */
  readonly hold: (simulator: string) => Effect.Effect<void, MuteRefused>;
  /** End the mute if the simulator is down, else leave it held: what the tool said, its last line the peak the simulator played into the tap. */
  readonly release: (simulator: string) => Effect.Effect<string>;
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
        }),
      release: (simulator) =>
        asked('release', simulator, RELEASE_LIMIT).pipe(
          Effect.map((done) => linesOf(done.output).at(-1) ?? ''),
          Effect.catch((error) => Effect.succeed(error.message)),
        ),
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
