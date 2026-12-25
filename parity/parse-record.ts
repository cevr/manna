#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { parseBibleQuery, type ParsedBibleQuery } from '@manna/core/bible';
import { Console, Effect, FileSystem, Match, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { seedFlag } from './flags.ts';
import { generator } from './suite.ts';
import { verseQuery } from './verse-query.ts';

/** A query with a tab or newline cannot be a line of the file. */
class HoldsSeparator extends Schema.TaggedError<HoldsSeparator>()('HoldsSeparator', {
  query: Schema.String,
}) {
  override get message() {
    return `query holds a separator: ${this.query}`;
  }
}

/** Edge queries the generator rarely draws, one per reference rule: JavaScript's
 *  toLowerCase of U+0130, "." stopping at \\r, \\s holding U+00A0, chapter 0, and
 *  a text that starts with its numbers. */
const FIXED = [
  '',
  ' ',
  'john',
  'John 3:16',
  '1 john 4:8',
  '1john 4 : 8',
  'ps 23',
  'song',
  'qqq 1:1',
  'x',
  'İsaiah 1:1',
  'İsa 1',
  'jo\rhn 3:16',
  '\rjohn 3',
  'john\u00a03:16',
  'john\u00a0',
  '\u00a0ruth',
  'john 3:16 ',
  'ps 23\u00a0',
  'john 3 - 5\r',
  'john 0',
  'john 0:1',
  'john 0-2',
  '3',
  '1:2',
  '12',
  '1 2',
  '1-2',
  '1 2:3',
  '2 3',
];

/** The parser's answer: `single <book> <chapter> <verse>`, `chapter <book>
 *  <chapter>`, `verseRange <book> <chapter> <start> <end>`, `chapterRange <book>
 *  <start> <end>`, `fullBook <book>` or `search <query as given>`. */
const answer = Match.type<ParsedBibleQuery>().pipe(
  Match.tagsExhaustive({
    single: ({ ref }) => `single ${ref.book} ${ref.chapter} ${ref.verse}`,
    chapter: ({ ref }) => `chapter ${ref.book} ${ref.chapter}`,
    verseRange: ({ ref: { start, end } }) =>
      `verseRange ${start.book} ${start.chapter} ${start.verse} ${end.verse}`,
    chapterRange: ({ start, end }) => `chapterRange ${start.book} ${start.chapter} ${end.chapter}`,
    fullBook: ({ ref }) => `fullBook ${ref.book}`,
    search: ({ query }) => `search ${query}`,
  }),
);
const answerOf = (query: string) => answer(parseBibleQuery(query));

/** Records the TypeScript parser's answers for generated queries in
 *  ergo/bible/testdata/parse-<seed>.tsv, beside the Ergo test that embeds it, for
 *  the port's property ParseIsTheReference. One "<query>\\t<answer>" per line. */
const record = Effect.fn('record')(function* (seed: number, count: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const queries = [
    ...FIXED,
    ...Array.from({ length: Math.max(0, count - FIXED.length) }, () => verseQuery(g)),
  ];
  yield* Effect.forEach(
    queries.filter((query) => /[\t\n]/.test(query)),
    (query) => HoldsSeparator.make({ query }),
  );
  const file = path.join(import.meta.dir, '../ergo/bible/testdata', `parse-${seed}.tsv`);
  yield* fs.writeFileString(
    file,
    queries.map((query) => `${query}\t${answerOf(query)}\n`).join(''),
  );
  yield* Console.log(`recorded ${queries.length} parser answers into ${file}`);
});

const countFlag = Flag.Int('count').pipe(Flag.withDefault(5000));

Command.make('parse-record', { seed: seedFlag, count: countFlag }, ({ seed, count }) =>
  record(seed, count),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
