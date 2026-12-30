/* oxlint-disable effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNewPromise -- the simulator tools' mute, a host boundary: it answers in promises, as the tools do. */

/** Runs a command to its end and answers its exit code. */
type Exec = (argv: ReadonlyArray<string>) => Promise<{ readonly exitCode: number }>;

/** The tools that reach a simulator, whose app may play. */
const reaches = ([program, tool, verb]: ReadonlyArray<string>) =>
  program === 'agent-device' || (program === 'xcrun' && tool === 'simctl' && verb !== 'shutdown');

/**
 * What stands between the steps and the simulator, so no hymn reaches the
 * Mac's speakers: a command that reaches a simulator is refused until
 * `sim-mute hold` has answered that its sound is held off them
 * (`packages/sim/sim-mute`), and again once `sim-mute release` was asked.
 * `end` is a stopped run's last act: nothing starts any more, the simulator
 * is shut down and its mute released.
 */
export const muteDoor = (exec: Exec) => {
  const asked = new Set<string>();
  const held = new Set<string>();
  const run = { ending: false };
  return {
    admit: (argv: ReadonlyArray<string>) => {
      const [program, verb, simulator = ''] = argv;
      if (run.ending) throw new Error(`the run was stopped, so ${program} is not started`);
      if (program === 'sim-mute' && verb === 'hold') asked.add(simulator);
      if (reaches(argv) && held.size === 0)
        throw new Error(
          `the simulator is not held muted, so ${argv.slice(0, 3).join(' ')} is not started: hold it first (muted, tools/ios-sim.ts)`,
        );
    },
    /** Learns from a command that has ended whether the mute is held. */
    ended: ([program, verb, simulator = '']: ReadonlyArray<string>, exitCode: number) => {
      if (program !== 'sim-mute') return;
      if (verb === 'hold' && exitCode === 0) held.add(simulator);
      if (verb !== 'release') return;
      held.clear();
      asked.clear();
    },
    /** The simulators whose mute was asked for and not yet released. */
    left: () => [...asked],
    end: async () => {
      run.ending = true;
      await Promise.all(
        [...asked].map(async (simulator) => {
          await exec(['xcrun', 'simctl', 'shutdown', simulator]);
          await exec(['sim-mute', 'release', simulator]);
        }),
      );
    },
  };
};
