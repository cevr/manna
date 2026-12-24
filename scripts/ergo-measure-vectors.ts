#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import {
  Array as Arr,
  Config,
  Console,
  Duration,
  Effect,
  FileSystem,
  Option,
  Order,
  Path,
  Schema,
} from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { answersOf, cloned, queriesOf, scanLine } from '../parity/vectors-questions.ts';
import { SUMMARY, summaryRow } from './ergo-beside.ts';

const WARM = 3;
const ORIGINAL = 'bin/vectors-original';
const PORT = 'bin/vector-scan';

class RunFailed extends Schema.TaggedError<RunFailed>()('RunFailed', { program: Schema.String }) {
  override get message() {
    return `${this.program} did not exit 0`;
  }
}

type Program = readonly [string, ...ReadonlyArray<string>];

/** Milliseconds and peak resident megabytes of one run over a file of questions. */
const run = Effect.fn('run')(function* (program: Program, questions: string) {
  const [took, done] = yield* Effect.sync(() =>
    // oxlint-disable-next-line effect/noGlobals -- no Effect service gives a child's peak memory
    Bun.spawnSync([...program], { stdin: Bun.file(questions), stdout: 'ignore' }),
  ).pipe(Effect.timed);
  if (!done.success) return yield* RunFailed.make({ program: program.join(' ') });
  return { ms: Duration.toMillis(took), megabytes: done.resourceUsage.maxRSS / 1e6 };
});

/** The median and the least of some microseconds, as milliseconds. */
const middle = (answers: ReadonlyArray<string>) => {
  const sorted = Arr.sort(answers.map(Number), Order.Number);
  const at = (i: number) => ((sorted[i] ?? 0) / 1000).toFixed(1);
  return `${at(Math.floor(sorted.length / 2))} | ${at(0)}`;
};

/** Times the vector scan of both sides over a clone of the installed artifact:
 *  whole processes, then each scan alone. The C library is measured from the
 *  checkout, since a compiled binary does not find it. The queries are the parity's. */
const main = Effect.fn('main')(function* (flags: { readonly runs: number }) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = yield* fs.makeTempDirectoryScoped({ prefix: 'vectors-measure-' });
  const home = yield* Config.String('HOME');
  const artifact = yield* cloned(path.join(home, '.bible/vectors.bvi'), folder);
  const lines = (yield* queriesOf(artifact, 42, 200)).map((query) =>
    scanLine('timed', { query, topK: 10, books: Option.none() }),
  );
  const spawner = yield* ChildProcessSpawner;
  yield* spawner.string(
    ChildProcess.make(
      'bun',
      ['build', '--compile', '--minify', 'parity/vectors-original.ts', '--outfile', ORIGINAL],
      { forceKillAfter: '5 seconds' },
    ),
  );
  const compiled: Program = [ORIGINAL, artifact.path, 'plain'];
  const native: Program = ['bun', 'parity/vectors-original.ts', artifact.path, 'native'];
  const port = (workers: number): Program => [PORT, artifact.path, `${workers}`];

  yield* Console.log(SUMMARY.join('\n'));
  yield* Effect.forEach([1, 200], (count) =>
    Effect.gen(function* () {
      const questions = path.join(folder, `${count}`);
      yield* fs.writeFileString(
        questions,
        lines
          .slice(0, count)
          .map((line) => `${line}\n`)
          .join(''),
      );
      const timed = Effect.fnUntraced(function* (program: Program) {
        yield* Effect.replicateEffect(run(program, questions), WARM);
        return yield* Effect.replicateEffect(run(program, questions), flags.runs);
      });
      const plain = yield* timed(compiled);
      const c = yield* timed(native);
      const one = yield* timed(port(1));
      const four = yield* timed(port(4));
      const work = `read the artifact and scan ${count}`;
      yield* Console.log(summaryRow(`${work}: compiled, against 1 task`, plain, one));
      yield* Console.log(summaryRow(`${work}: compiled, against 4 tasks`, plain, four));
      yield* Console.log(summaryRow(`${work}: Bun with the C library, against 1 task`, c, one));
      yield* Console.log(summaryRow(`${work}: Bun with the C library, against 4 tasks`, c, four));
    }),
  );

  yield* Console.log('\n| One scan | Median ms | Minimum ms |\n| --- | --- | --- |');
  yield* Effect.forEach(
    [
      ['TypeScript, compiled', compiled],
      ['TypeScript, Bun with the C library', native],
      ['Ergo, 1 task', port(1)],
      ['Ergo, 4 tasks', port(4)],
      ['Ergo, 12 tasks', port(12)],
    ] as const,
    ([name, program]) =>
      Effect.gen(function* () {
        yield* Console.log(`| ${name} | ${middle(yield* answersOf(program, lines))} |`);
      }),
  );
}, Effect.scoped);

Command.make(
  'ergo-measure-vectors',
  { runs: Flag.Int('runs').pipe(Flag.withDefault(20)) },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
