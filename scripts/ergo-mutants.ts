#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Config, Console, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

/** One change to a file of ergo/, and the tests or laws that must fail on it. */
const Mutant = Schema.Struct({
  name: Schema.String,
  file: Schema.String,
  from: Schema.String,
  to: Schema.String,
  killers: Schema.Array(Schema.String),
});
const Ledger = Schema.fromJsonString(Schema.Struct({ mutants: Schema.Array(Mutant) }));

/** Mutants that no named killer killed. */
class MutantsSurvived extends Schema.TaggedError<MutantsSurvived>()('MutantsSurvived', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `MUTANTS EXIT: 1 (${this.names.join(', ')})`;
  }
}

/** `ergo test` of one package, without the cache of proved laws. */
const testPackage = Effect.fn('testPackage')(function* (root: string, folder: string) {
  const spawner = yield* ChildProcessSpawner;
  const ergo = yield* Config.String('ERGO').pipe(Config.withDefault('ergo'));
  const child = yield* spawner.spawn(
    ChildProcess.make(ergo, ['test', `./${folder}`], {
      cwd: root,
      env: { ERGO_LAWCACHE: 'off' },
      extendEnv: true,
      forceKillAfter: '5 seconds',
    }),
  );
  const out = yield* Stream.mkString(Stream.decodeText(child.all));
  return { out, code: Number(yield* child.exitCode) };
}, Effect.scoped);

/** The tests and laws an `ergo test` output says failed. */
const failedIn = (out: string) =>
  out
    .split('\n')
    .filter((line) => line.startsWith('FAIL '))
    .map((line) => line.slice(5).replace(/^law /, '').split(/[: ]/)[0] ?? '');

/** Applies a mutant, tests its package and puts the file back. */
const judge = Effect.fn('judge')(function* (root: string, mutant: typeof Mutant.Type) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const file = path.join(root, mutant.file);
  const original = yield* fs.readFileString(file);
  const [before = '', after = '', ...more] = original.split(mutant.from);
  if (more.length > 0 || !original.includes(mutant.from)) {
    yield* Console.log(`FAIL ${mutant.name}: "from" is not found once in ${mutant.file}`);
    return false;
  }
  const { out, code } = yield* Effect.acquireUseRelease(
    fs.writeFileString(file, `${before}${mutant.to}${after}`),
    () => testPackage(root, path.dirname(mutant.file)),
    () => Effect.orDie(fs.writeFileString(file, original)),
  );
  const failed = failedIn(out);
  const killers = mutant.killers.filter((name) => failed.includes(name));
  if (code !== 0 && killers.length > 0) {
    yield* Console.log(`ok ${mutant.name}: killed by ${killers.join(', ')}`);
    return true;
  }
  if (code !== 0 && failed.length === 0) {
    yield* Console.log(
      `FAIL ${mutant.name}: the package fails to build or check, not killed by a test\n${out.slice(0, 600)}`,
    );
    return false;
  }
  yield* Console.log(`FAIL ${mutant.name}: survived (failed: ${failed.join(', ') || 'none'})`);
  return false;
});

/** Runs the Ergo port's mutant ledger, ergo/mutants.json: each mutant must be
 *  killed by one of its named killers. ERGO names the `ergo` to run. */
const run = Effect.fn('run')(function* (only: Option.Option<string>) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.join(import.meta.dir, '..', 'ergo');
  const ledger = yield* Schema.decodeEffect(Ledger)(
    yield* fs.readFileString(path.join(root, 'mutants.json')),
  );
  const chosen = ledger.mutants.filter(({ name }) => Option.getOrElse(only, () => name) === name);
  const judged = yield* Effect.forEach(chosen, (mutant) =>
    Effect.map(judge(root, mutant), (killed) => ({ name: mutant.name, killed })),
  );
  const names = judged.filter(({ killed }) => !killed).map(({ name }) => name);
  if (names.length > 0) return yield* MutantsSurvived.make({ names });
  yield* Console.log(`MUTANTS EXIT: 0 (${judged.length} killed)`);
});

Command.make('ergo-mutants', { only: Flag.String('only').pipe(Flag.optional) }, ({ only }) =>
  run(only),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
