#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Duration, Effect, FileSystem, type Option, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { entriesOf, paragraphsOf, question, storesFlag, treeOf } from '../parity/egw-stores.ts';
import { plainly } from '../parity/html.ts';
import { SUMMARY, summaryRow } from './ergo-beside.ts';

const ORIGINAL = 'bin/egw-text-original';
const PORT = 'bin/egw-text';

class RunFailed extends Schema.TaggedError<RunFailed>()('RunFailed', {
  program: Schema.String,
  questions: Schema.String,
}) {
  override get message() {
    return `${this.program} < ${this.questions} did not exit 0`;
  }
}

/** Milliseconds and peak resident bytes of one run over a file of questions. */
const run = Effect.fn('run')(function* (program: string, questions: string) {
  const [took, done] = yield* Effect.sync(() =>
    // oxlint-disable-next-line effect/noGlobals -- no Effect service gives a child's peak memory
    Bun.spawnSync([program], { stdin: Bun.file(questions), stdout: 'ignore' }),
  ).pipe(Effect.timed);
  if (!done.success) return yield* RunFailed.make({ program, questions });
  return { ms: Duration.toMillis(took), megabytes: done.resourceUsage.maxRSS / 1e6 };
});

/** Times the two drivers of the HTML readers over the same questions: one
 *  paragraph, every Webster entry, 100,000 paragraphs, and with --whole every
 *  paragraph of the store. */
const main = Effect.fn('main')(function* (flags: {
  readonly stores: Option.Option<string>;
  readonly whole: boolean;
  readonly runs: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const folder = yield* fs.makeTempDirectoryScoped({ prefix: 'egw-measure-' });
  yield* spawner.string(
    ChildProcess.make(
      'bun',
      ['build', '--compile', '--minify', 'parity/egw-text-original.ts', '--outfile', ORIGINAL],
      { forceKillAfter: '5 seconds' },
    ),
  );
  yield* Console.log(SUMMARY.join('\n'));
  const measure = Effect.fnUntraced(function* <E, R>(
    name: string,
    lines: Stream.Stream<ReadonlyArray<string>, E, R>,
    runs: number,
  ) {
    const file = path.join(folder, 'questions');
    yield* lines.pipe(
      Stream.map((batch) => batch.map((line) => `${line}\n`).join('')),
      Stream.encodeText,
      Stream.run(fs.sink(file)),
    );
    const [original, port] = yield* Effect.all(
      [ORIGINAL, PORT].map((program) =>
        Effect.andThen(run(program, file), Effect.replicateEffect(run(program, file), runs)),
      ),
    );
    yield* Console.log(summaryRow(name, original ?? [], port ?? []));
  });
  const paragraphs = Effect.fnUntraced(function* (most: number) {
    return Stream.map(yield* paragraphsOf(flags.stores, most), (rows) =>
      rows.map((row) => question('nodes', plainly(treeOf(row.nodes_json)))),
    );
  });
  if (flags.whole) {
    const every = yield* paragraphs(Number.MAX_SAFE_INTEGER);
    return yield* measure('every paragraph of the EGW store', every, flags.runs);
  }
  yield* measure('one paragraph', yield* paragraphs(1), flags.runs);
  const entries = yield* entriesOf(flags.stores, Number.MAX_SAFE_INTEGER);
  yield* measure(
    "the definition of each of Webster's 62,391 entries",
    Stream.map(entries, (rows) =>
      rows.map((row) => question('definition', row.headword, row.source_html)),
    ),
    flags.runs,
  );
  yield* measure('100,000 EGW paragraphs', yield* paragraphs(100_000), flags.runs);
}, Effect.scoped);

Command.make(
  'ergo-measure-egw',
  {
    stores: storesFlag,
    whole: Flag.Boolean('whole').pipe(
      Flag.withDescription('Time the whole EGW store alone, about 2 GB of questions'),
      Flag.withDefault(false),
    ),
    runs: Flag.Int('runs').pipe(Flag.withDefault(20)),
  },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
