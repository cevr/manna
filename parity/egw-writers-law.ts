#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Path } from 'effect';

import { compiler } from '../bench/build.ts';
import { run } from '../bench/shell.ts';
import { root } from './world.ts';

const SUITES = ['egw-local', 'egw-relink', 'egw-catalog', 'egw-supply'];
const SEEDS = [42, 7];

/** The last line that a script says of itself, its verdict. */
const verdictOf = (said: string) => said.trimEnd().split('\n').at(-1) ?? '';

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const cwd = yield* root;
  const scratch = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-egw-writers-' });
  const ergo = yield* compiler(cwd, scratch);
  yield* run([process.execPath, 'run', '--cwd', 'packages/cli', 'build'], { cwd });
  yield* run(['scripts/ergo-build.sh'], {
    cwd,
    env: {
      ERGO_ROOT: path.resolve(path.dirname(ergo), '..'),
      GOMAXPROCS: '4',
      GOPRIVATE: 'github.com/cevr/*',
    },
  });
  const alone = path.join(scratch, 'manna-without-the-original');
  yield* fs.copyFile(path.join(cwd, 'bin/manna-ergo'), alone);
  const judged = Effect.fn('judged')(function* (script: string, suite: string, seed: number) {
    const words = [`parity/${script}.ts`, `--case=${suite}`, `--seed=${seed}`];
    const said = yield* run([process.execPath, ...words, `--binary=${alone}`], { cwd });
    yield* Console.log(`${script} ${suite} ${seed}: ${verdictOf(said)}`);
  });
  yield* Effect.forEach(SUITES, (suite) =>
    Effect.gen(function* () {
      yield* Effect.forEach(SEEDS, (seed) => judged('run', suite, seed));
      yield* judged('mutants', suite, 42);
    }),
  );
  yield* Console.log('EGW WRITERS EXIT: 0');
}).pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
