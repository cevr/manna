#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Config, Console, Duration, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { suiteNamed, type Environment } from '../parity/suite.ts';
import { worldFor } from '../parity/world.ts';
import { SUMMARY, summaryRow } from './ergo-beside.ts';

const WARM = 3;
const RUNS = 20;

/** The command lines a package is measured on, in the world of a parity suite:
 *  `all` when none is named, with `env` besides the world's. */
const Measured = Schema.fromJsonString(
  Schema.Struct({
    suite: Schema.optional(Schema.String),
    commands: Schema.Array(Schema.Array(Schema.String)),
    env: Schema.optional(Schema.Record(Schema.String, Schema.String)),
  }),
);

class RunFailed extends Schema.TaggedError<RunFailed>()('RunFailed', { line: Schema.String }) {
  override get message() {
    return `${this.line} did not exit 0`;
  }
}

/** Milliseconds and peak resident megabytes of one run. It is awaited, not
 *  spawned in sync: a suite's replayed pages are served from this process. */
const run = Effect.fn('run')(function* (
  program: string,
  args: ReadonlyArray<string>,
  env: Environment,
) {
  const [took, child] = yield* Effect.gen(function* () {
    const started = yield* Effect.sync(() =>
      // oxlint-disable-next-line effect/noGlobals -- no Effect service gives a child's peak memory
      Bun.spawn([program, ...args], {
        env,
        stdin: 'ignore',
        stdout: 'ignore',
        stderr: 'ignore',
      }),
    );
    yield* Effect.promise(() => started.exited);
    return started;
  }).pipe(Effect.timed);
  const used = Option.fromNullishOr(child.resourceUsage());
  if (child.exitCode !== 0 || Option.isNone(used)) {
    return yield* RunFailed.make({ line: [program, ...args].join(' ') });
  }
  return { ms: Duration.toMillis(took), megabytes: used.value.maxRSS / 1e6 };
});

const runs = Effect.fn('runs')(function* (
  program: string,
  args: ReadonlyArray<string>,
  env: Environment,
) {
  yield* Effect.replicateEffect(run(program, args, env), WARM);
  return yield* Effect.replicateEffect(run(program, args, env), RUNS);
});

/** What a shell command line prints. */
const shell = Effect.fn('shell')(function* (line: string) {
  const spawner = yield* ChildProcessSpawner;
  const out = yield* spawner.string(
    ChildProcess.make('/bin/sh', ['-c', line], { stdin: 'ignore', forceKillAfter: '5 seconds' }),
  );
  return out.trim();
});

/** Times the TypeScript binary and the Ergo one, by turns, on the command lines
 *  of ergo/<package>/measure.json, in a scratch HOME of cloned stores and with
 *  no network, and prints the Summary of the package's MEASURE.md. */
const measure = Effect.fn('measure')(function* (folder: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.resolve(import.meta.dir, '..');
  const ergoRoot = yield* Config.String('ERGO_ROOT');
  const {
    commands,
    env: more = {},
    suite = 'all',
  } = yield* Schema.decodeEffect(Measured)(
    yield* fs.readFileString(path.join(root, 'ergo', folder, 'measure.json')),
  );
  const world = yield* worldFor(yield* suiteNamed(suite));
  const env = { ...world.env, ...more };
  const load = shell('sysctl -n vm.loadavg | cut -d" " -f2');
  const before = yield* load;
  const rows = yield* Effect.forEach(commands, (args) =>
    Effect.gen(function* () {
      const original = yield* runs(path.join(root, 'bin/manna-ts'), args, env);
      const port = yield* runs(path.join(root, 'bin/manna-ergo'), args, env);
      return summaryRow(`\`${args.join(' ')}\``, original, port);
    }),
  );
  const toolchain = yield* shell(`git -C "${ergoRoot}" rev-parse --short=10 HEAD`);
  const machine = yield* shell('sysctl -n machdep.cpu.brand_string');
  yield* Console.log(
    [
      '## Summary',
      '',
      `${machine}, Ergo at ${toolchain}, 1-minute load ${before} to ${yield* load}: ${RUNS} runs after ${WARM} that are not counted, by \`bun scripts/ergo-measure.ts --package=${folder}\`.`,
      '',
      ...SUMMARY,
      ...rows,
    ].join('\n'),
  );
}, Effect.scoped);

const folder = Flag.String('package').pipe(
  Flag.withDescription('A folder of ergo/ that holds a measure.json'),
);

Command.make('ergo-measure', { folder }, (flags) => measure(flags.folder)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
