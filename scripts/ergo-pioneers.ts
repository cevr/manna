#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { sourceReaderStamp } from '@manna/core/find/bun';
import { pioneerLine, PioneerLine } from '@manna/core/pioneer-line';
import { Console, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

/** ergo/pioneers/line.tsv is not what the TypeScript sources give. */
class LineDrifted extends Schema.TaggedError<LineDrifted>()('LineDrifted', {
  file: Schema.String,
}) {
  override get message() {
    return `PIONEERS EXIT: 1 (${this.file} is not made from books.json and the reader as they are; run bun scripts/ergo-pioneers.ts)`;
  }
}

const stamp = Effect.map(
  Schema.encodeEffect(Schema.fromJsonString(PioneerLine))(pioneerLine()),
  (text) => new Bun.CryptoHasher('sha256').update(text).digest('hex'),
);

/** The list as the Ergo port embeds it: the two stamps a pioneer index carries
 *  when it is built from this list by this reader, then a row for each book. */
const table = Effect.map(stamp, (list) =>
  [
    `list\t${list}`,
    `reader\t${sourceReaderStamp()}`,
    ...pioneerLine().books.map((book) =>
      [
        book.id,
        book.code,
        book.title,
        book.author,
        book.ruling,
        book.rule,
        book.yearBasis,
        book.year ?? 0,
        ...(book.yearRange ?? [0, 0]),
      ].join('\t'),
    ),
    '',
  ].join('\n'),
);

/** A fact that not every row has. */
const fact = (name: string, value?: string | number | true) =>
  Option.toArray(Option.map(Option.fromUndefinedOr(value), (held) => [name, held]));

/** What the reader of a book needs beside its name and its year
 *  (ergo/pioneers/reader): a fact on each line. */
const rows = [
  ...pioneerLine().books.flatMap((book) => {
    return [
      ...fact('year', book.year ?? book.yearRange?.[1]),
      ...fact('until', book.until),
      ...fact('local', book.local),
      ...(book.overlap?.pages ?? []).map((pages) => ['pages', ...pages]),
      ...(book.apparatus ?? []).map(({ from, to }) => ['apparatus', from, to]),
      ...(book.writers ?? []).map(({ from, to, author }) => ['writer', from, to, author]),
    ].map((cells) => [book.id, ...cells].join('\t'));
  }),
  '',
].join('\n');

/** Writes line.tsv and reader/rows.tsv of ergo/pioneers from
 *  packages/core/src/pioneer-line, or with --check fails when they are not what
 *  those sources give: an index that one binary builds reads as stale in the
 *  other then. */
const write = Effect.fn('write')(function* (check: boolean) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  for (const [name, text] of [
    ['ergo/pioneers/line.tsv', yield* table],
    ['ergo/pioneers/reader/rows.tsv', rows],
  ] as const) {
    const file = path.join(import.meta.dir, '..', name);
    if (!check) yield* fs.writeFileString(file, text);
    if ((yield* fs.readFileString(file)) !== text) return yield* LineDrifted.make({ file: name });
  }
  yield* Console.log(`PIONEERS EXIT: 0 (${pioneerLine().books.length} books)`);
});

const check = Flag.Boolean('check').pipe(
  Flag.withDescription('Compare the file, write nothing'),
  Flag.withDefault(false),
);

Command.make('ergo-pioneers', { check }, (flags) => write(flags.check)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
