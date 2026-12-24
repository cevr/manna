#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { sourceReaderStamp } from '@manna/core/find/bun';
import { pioneerLine, PioneerLine } from '@manna/core/pioneer-line';
import { Console, Effect, FileSystem, Path, Schema } from 'effect';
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

/** Writes ergo/pioneers/line.tsv from packages/core/src/pioneer-line, or with
 *  --check fails when it is not what those sources give: an index that one
 *  binary builds reads as stale in the other then. */
const write = Effect.fn('write')(function* (check: boolean) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const file = path.join(import.meta.dir, '..', 'ergo/pioneers/line.tsv');
  const text = yield* table;
  if (!check) return yield* fs.writeFileString(file, text);
  if ((yield* fs.readFileString(file)) !== text) {
    return yield* LineDrifted.make({ file: 'ergo/pioneers/line.tsv' });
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
