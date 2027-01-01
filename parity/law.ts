#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Clock, Console, Effect, FileSystem, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { compiler } from '../bench/build.ts';
import { atOnceFlag, caseFlag } from './flags.ts';
import { root } from './world.ts';

/** The seeds every suite is recorded with. */
const SEEDS = [42, 7];

/** The programs of `ergo/cmd` that a command's checks ask beside the CLI. */
const DRIVERS = new Map([['egw-report', ['notes-text']]]);

/** The checks of a command beside its suite. */
const MORE = new Map([
  ['egw-report', ['notes-text.ts']],
  ['egw-vectors', ['egw-vectors-stop.ts']],
  ['init', ['init-packaged.ts']],
  ['lines', ['wizard.ts', 'sync-built.ts']],
]);

class LawFailed extends Schema.TaggedError<LawFailed>()('LawFailed', {
  line: Schema.String,
  code: Schema.Finite,
}) {
  override get message() {
    return `LAW EXIT: 1 (${this.line}: exit ${this.code})`;
  }
}

/** Builds both programs of this checkout, Ergo's by the compiler ERGO names or
 *  the pinned one, then runs every check of each command on them. */
const prove = Effect.fn('prove')(function* ({
  names,
  atOnce,
}: {
  readonly names: ReadonlyArray<string>;
  readonly atOnce: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const base = yield* root;
  const step = Effect.fn('step')(function* (
    [command, ...args]: readonly [string, ...ReadonlyArray<string>],
    env: Readonly<Record<string, string>> = {},
    folder = '.',
  ) {
    const line = [path.basename(command), ...args].join(' ');
    yield* Console.log(`law: ${line}`);
    const began = yield* Clock.currentTimeMillis;
    const code = yield* spawner.exitCode(
      ChildProcess.make(command, args, {
        cwd: path.join(base, folder),
        env,
        extendEnv: true,
        stdin: 'ignore',
        stdout: 'inherit',
        stderr: 'inherit',
        forceKillAfter: '5 seconds',
      }),
    );
    const seconds = Math.round(((yield* Clock.currentTimeMillis) - began) / 1000);
    yield* Console.log(`law: ${seconds} s, ${line}`);
    if (Number(code) !== 0) return yield* LawFailed.make({ line, code: Number(code) });
  });
  const bun = process.execPath;

  yield* step([bun, 'run', '--cwd', 'packages/cli', 'build']);
  const head = yield* spawner.string(
    ChildProcess.make('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: base,
      forceKillAfter: '5 seconds',
    }),
  );
  yield* Effect.scoped(
    Effect.gen(function* () {
      const scratch = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-law-' });
      const ergo = yield* compiler(base, scratch);
      yield* step(['/bin/sh', 'scripts/ergo-build.sh'], {
        ERGO: ergo,
        GOMAXPROCS: '4',
        COMMIT: head.trim(),
      });
      for (const driver of names.flatMap((name) => DRIVERS.get(name) ?? [])) {
        const built = path.join(base, 'bin', driver);
        yield* step([ergo, 'build', '-o', built, `./cmd/${driver}`], { GOMAXPROCS: '4' }, 'ergo');
      }
    }),
  );
  for (const name of names) {
    for (const seed of SEEDS) {
      const which = [`--case=${name}`, `--seed=${seed}`];
      yield* step([bun, 'parity/run.ts', ...which, '--alone']);
      yield* step([bun, 'parity/mutants.ts', ...which, `--at-once=${atOnce}`]);
    }
  }
  yield* step([bun, 'parity/handoff.ts']);
  for (const file of names.flatMap((name) => MORE.get(name) ?? [])) {
    yield* step([bun, `parity/${file}`]);
  }
  yield* Console.log('LAW EXIT: 0');
});

Command.make('law', { names: caseFlag.pipe(Flag.atLeast(1)), atOnce: atOnceFlag }, prove).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
