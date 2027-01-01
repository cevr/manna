#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Path, Schema } from 'effect';
import { Command } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { compiler } from '../bench/build.ts';
import { caseFlag } from './flags.ts';
import { root } from './world.ts';

/** The seeds every suite is recorded with. */
const SEEDS = [42, 7];

/** The checks of a command beside its suite. */
const MORE = new Map([['egw-vectors', ['egw-vectors-stop.ts']]]);

class LawFailed extends Schema.TaggedError<LawFailed>()('LawFailed', {
  line: Schema.String,
  code: Schema.Finite,
}) {
  override get message() {
    return `LAW EXIT: 1 (${this.line}: exit ${this.code})`;
  }
}

/** Builds both programs of this checkout, Ergo's by the compiler ERGO names or
 *  the pinned one, then runs every check of the command on them. */
const prove = Effect.fn('prove')(function* ({ name }: { readonly name: string }) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const base = yield* root;
  const step = Effect.fn('step')(function* (
    [command, ...args]: readonly [string, ...ReadonlyArray<string>],
    env: Readonly<Record<string, string>> = {},
  ) {
    const line = [path.basename(command), ...args].join(' ');
    yield* Console.log(`law: ${line}`);
    const code = yield* spawner.exitCode(
      ChildProcess.make(command, args, {
        cwd: base,
        env,
        extendEnv: true,
        stdin: 'ignore',
        stdout: 'inherit',
        stderr: 'inherit',
        forceKillAfter: '5 seconds',
      }),
    );
    if (Number(code) !== 0) return yield* LawFailed.make({ line, code: Number(code) });
  });
  const bun = process.execPath;

  yield* step([bun, 'run', '--cwd', 'packages/cli', 'build']);
  yield* Effect.scoped(
    Effect.gen(function* () {
      const scratch = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-law-' });
      const ergo = yield* compiler(base, scratch);
      yield* step(['/bin/sh', 'scripts/ergo-build.sh'], { ERGO: ergo, GOMAXPROCS: '4' });
    }),
  );
  for (const seed of SEEDS) {
    yield* step([bun, 'parity/run.ts', `--case=${name}`, `--seed=${seed}`, '--alone']);
    yield* step([bun, 'parity/mutants.ts', `--case=${name}`, `--seed=${seed}`]);
  }
  yield* step([bun, 'parity/handoff.ts']);
  for (const file of MORE.get(name) ?? []) yield* step([bun, `parity/${file}`]);
  yield* Console.log('LAW EXIT: 0');
});

Command.make('law', { name: caseFlag }, prove).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
