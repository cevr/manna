/* oxlint-disable effect/noGlobals, eslint/no-await-in-loop, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError, effect/noNewPromise -- the simulator tools' mute, a host boundary: it answers in promises, as the tools do. */

/** Runs a command to its end and answers its exit code. */
type Exec = (argv: ReadonlyArray<string>) => Promise<{ readonly exitCode: number }>;

/** `sim-mute release`'s code when the simulator is booted, so its mute stays. */
const STILL_BOOTED = 3;
/** How long a stopped run waits for the driver to close its session, in ms. */
const CLOSE_WITHIN = 15_000;

interface Run {
  ending: boolean;
  /** The arguments that name the driver's session, from the last command it was sent. */
  session: ReadonlyArray<string>;
}

/** Whether a command may start a simulator or reach the app in one, which may play: every command of a program that can, but those that start nothing. */
const reaches = ([program, tool, verb]: ReadonlyArray<string>) => {
  switch (program) {
    case 'agent-device':
      return true;
    case 'idb':
      return tool !== 'list-targets';
    case 'xcrun':
      return tool !== 'swiftc' && !(tool === 'simctl' && verb === 'shutdown');
    case 'bun':
      return !(tool === 'run' && verb === 'build:app-one3:ios');
    default:
      return false;
  }
};

/**
 * What stands between the steps and the simulator, so no hymn reaches the
 * Mac's speakers: a command that reaches a simulator is refused until
 * `sim-mute hold` has answered that its sound is held off them
 * (`packages/sim/sim-mute`), and again once `sim-mute release` was asked.
 * `end` is a stopped run's last act: nothing starts any more, the driver's
 * session is closed, the simulator is shut down and its mute released. The
 * driver's daemon outlives a stopped command and boots its simulator again to
 * finish it, so a release that finds it booted is followed by another
 * shutdown.
 */
export const muteDoor = (exec: Exec) => {
  const asked = new Set<string>();
  const held = new Set<string>();
  const run: Run = { ending: false, session: [] };
  return {
    admit: (argv: ReadonlyArray<string>) => {
      const [program, verb, simulator = ''] = argv;
      if (run.ending) throw new Error(`the run was stopped, so ${program} is not started`);
      if (program === 'sim-mute' && verb === 'hold') asked.add(simulator);
      const session = argv.indexOf('--session');
      if (program === 'agent-device' && session > 0) run.session = argv.slice(session);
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
    /** Whether the run was stopped, so what it still waits for is of no account. */
    ending: () => run.ending,
    end: async () => {
      run.ending = true;
      if (run.session.length > 0)
        await Promise.race([
          exec(['agent-device', 'close', ...run.session]),
          Bun.sleep(CLOSE_WITHIN),
        ]);
      for (const simulator of asked)
        for (let tries = 0; tries < 3; tries++) {
          await exec(['xcrun', 'simctl', 'shutdown', simulator]);
          const { exitCode } = await exec(['sim-mute', 'release', simulator]);
          if (exitCode !== STILL_BOOTED) break;
        }
    },
  };
};
