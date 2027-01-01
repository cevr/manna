/**
 * `bun tools/ios-one3.ts run <unit>`: a unit's checks of the One 3 app
 * (`ios-steps/<unit>.ts`), each told in one line, `ok` or `FAIL`, and exit
 * 1 when any fails. Peach's run first, over the app's dev server; then, behind
 * the Mac's one iOS build lock, the app is built for the simulator and the
 * steps Peach lacks something for run there. `--no-build` takes the
 * simulator's app as it was last built, `--only <text>` the steps whose name
 * holds the text, and `--on peach` or `--on simulator` one phone's.
 * Screenshots stay in `.one-heartseed/shots/<unit>`.
 */

import { Console, Effect, FileSystem, Option, Path, Record } from 'effect';
import { Argument, Command, Flag } from 'effect/cli';
import { ChildProcess, ChildProcessSpawner } from 'effect/process';

import { script } from '@manna/sim/script';

import { units } from './ios-steps/index';
import { peachOn } from './one3/peach';
import { StepFailed } from './one3/phone';
import { simulatorOn } from './one3/simulator';
import type { Step } from './one3/step';

const LOCK = '/tmp/manna-ios-build.lock';
const unit = Argument.Literals('unit', Record.keys(units));
const flags = {
  unit,
  noBuild: Flag.Boolean('no-build').pipe(Flag.withDefault(false)),
  on: Flag.Literals('on', ['peach', 'simulator', 'each']).pipe(Flag.withDefault('each' as const)),
  only: Flag.String('only').pipe(Flag.withDefault('')),
};

const isOn =
  <On extends Step['on']>(on: On) =>
  (step: Step): step is Extract<Step, { readonly on: On }> =>
    step.on === on;

/** Runs one step and tells it: whether it held. */
const told = (step: Step, run: Effect.Effect<void, unknown>) =>
  run.pipe(
    Effect.timeout('5 minutes'),
    Effect.matchEffect({
      onSuccess: () => Effect.as(Console.log(`ok   ${step.on}: ${step.name}`), true),
      onFailure: (error) =>
        Effect.as(Console.log(`FAIL ${step.on}: ${step.name}: ${String(error)}`), false),
    }),
  );

/** Fails the run when a step did not hold. */
const all = (held: ReadonlyArray<boolean>) => {
  const failed = held.filter((each) => !each).length;
  if (failed === 0) return Effect.void;
  return Effect.fail(StepFailed.make({ message: `${failed} of ${held.length} steps failed` }));
};

/** The app's folder, and the unit's for its screenshots, made. */
const places = Effect.fn('One3.places')(function* (name: string) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const root = path.resolve(import.meta.dir, '..');
  const out = path.join(root, '.one-heartseed/shots', name);
  yield* fs.makeDirectory(out, { recursive: true });
  return { root, out };
});

/** A command run on this terminal to its end. */
const inherit = Effect.fn('One3.inherit')(function* (
  command: string,
  args: ReadonlyArray<string>,
  cwd: string,
) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const code = yield* spawner.exitCode(
    ChildProcess.make(command, args, {
      cwd,
      extendEnv: true,
      stdout: 'inherit',
      stderr: 'inherit',
      forceKillAfter: '30 seconds',
    }),
  );
  if (code !== 0)
    return yield* StepFailed.make({ message: `${command} ${args.join(' ')} exited ${code}` });
});

const named = (only: string) => (step: Step) => step.name.includes(only);

const simulator = Command.make('simulator', flags, ({ unit: name, noBuild, only }) =>
  Effect.scoped(
    Effect.gen(function* () {
      const { root, out } = yield* places(name);
      if (!noBuild) yield* inherit('bun', ['run', 'build:app-one3:ios'], root);
      const phone = yield* simulatorOn(root, out);
      yield* Effect.flatMap(
        Effect.forEach(units[name].filter(isOn('simulator')).filter(named(only)), (step) =>
          told(step, step.run(phone)),
        ),
        all,
      );
    }),
  ),
).pipe(
  Command.withDescription(
    'The steps Peach lacks something for; `run` calls it holding the build lock',
  ),
);

const run = Command.make('run', flags, ({ unit: name, noBuild, on, only }) =>
  Effect.gen(function* () {
    const { root, out } = yield* places(name);
    const steps = units[name].filter(named(only)).filter((step) => on === 'each' || step.on === on);
    if (steps.length === 0)
      return yield* StepFailed.make({ message: `${name} has no step named so` });
    const onPeach = steps.filter(isOn('peach'));
    const peach = Effect.scoped(
      Effect.gen(function* () {
        const phone = yield* peachOn(root, out);
        return yield* Effect.forEach(onPeach, (step) => told(step, step.run(phone)));
      }),
    );
    const held = yield* peach.pipe(
      Effect.when(Effect.succeed(onPeach.length > 0)),
      Effect.map(Option.getOrElse((): ReadonlyArray<boolean> => [])),
    );
    const onSimulator = steps.filter(isOn('simulator'));
    yield* Effect.forEach(onSimulator, (step) =>
      Console.log(`simulator for "${step.name}": Peach lacks ${step.lacks}`),
    );
    const built = ['--no-build'].filter(() => noBuild);
    const args = ['tools/ios-one3.ts', 'simulator', name, '--only', only, ...built];
    const rest = yield* Effect.isSuccess(inherit('lockf', ['-k', LOCK, 'bun', ...args], root)).pipe(
      Effect.when(Effect.succeed(onSimulator.length > 0)),
    );
    yield* all([...held, ...Option.toArray(rest)]);
  }),
).pipe(Command.withDescription('Every step of a unit, each on the phone that can make it'));

if (import.meta.main)
  script(
    Command.make('ios-one3').pipe(
      Command.withSubcommands([run, simulator]),
      Command.run({ version: '1' }),
    ),
  );
