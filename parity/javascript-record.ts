#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, FileSystem, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { seedFlag } from './flags.ts';
import { generator } from './suite.ts';

const LONGEST = 12;
const PLANES = [0x80, 0x250, 0x600, 0x3000, 0x10000, 0x1e944, 0x110000] as const;

/** Characters the rules treat apart: sigmas and the letters, marks and signs
 *  around them, white space and its neighbours, JSON's escapes, and characters
 *  of two units. */
const APART = [
  ...[
    'Σ',
    'Σ',
    'Σ',
    'Σ',
    'σ',
    'Α',
    'α',
    'A',
    'z',
    'İ',
    'ß',
    'ŉ',
    'ǅ',
    'ª',
    'ʰ',
    'ⓐ',
    '中',
    '1',
    '²',
  ],
  ...[
    "'",
    '.',
    ':',
    '^',
    '`',
    '¨',
    '\u00ad',
    '·',
    '’',
    '‘',
    '\u0301',
    '\u0903',
    '\u200b',
    '\u200d',
    '_',
  ],
  ...[
    ' ',
    '\t',
    '\n',
    '\v',
    '\f',
    '\r',
    '\u0085',
    '\u00a0',
    '\u180e',
    '\u2003',
    '\u2028',
    '\u2029',
  ],
  ...['\ufeff', '\b', '\u0000', '\u001f', '\u007f', '"', '\\', '\\u2028', '/', '<', '😀', '𐐀', '𝐀'],
] as const;

/** A character: mostly one of those, else any. The generator's low bits repeat
 *  after a few draws, so a number is drawn from the bits above them. */
const characterOf = (g: ReturnType<typeof generator>) => {
  if (g.next() % 5 < 4) return g.pick(...APART);
  const code = (g.next() >>> 8) % g.pick(...PLANES);
  return String.fromCodePoint(code).toWellFormed();
};

/** What JavaScript itself makes of one text. */
const answers = (text: string, n: number) => ({
  lower: text.toLowerCase(),
  trim: text.trim(),
  fields: text.split(/\s+/).filter((part) => part !== ''),
  words: text.match(/[\p{L}\p{N}]+/gu) ?? [],
  units: text.length,
  n,
  cut: text.slice(0, n).toWellFormed(),
});
const Row = Schema.Struct({
  lower: Schema.String,
  trim: Schema.String,
  fields: Schema.Array(Schema.String),
  words: Schema.Array(Schema.String),
  units: Schema.Finite,
  n: Schema.Finite,
  cut: Schema.String,
});
const encodeRow = Schema.encodeSync(Schema.fromJsonString(Row));
const quoted = Schema.encodeSync(Schema.fromJsonString(Schema.String));

/** Records JavaScript's own answers for generated texts in
 *  ergo/javascript/testdata/text-<seed>.tsv, for the port's test
 *  TextIsJavaScripts: "<text as JSON.stringify writes it>\t<answers>". */
const record = Effect.fn('record')(function* (seed: number, count: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const rows = Arr.makeBy(count, () => {
    const text = Arr.makeBy(1 + ((g.next() >>> 8) % LONGEST), () => characterOf(g)).join('');
    return `${quoted(text)}\t${encodeRow(answers(text, (g.next() >>> 8) % LONGEST))}\n`;
  });
  const folder = path.join(import.meta.dir, '../ergo/javascript/testdata');
  yield* fs.makeDirectory(folder, { recursive: true });
  const file = path.join(folder, `text-${seed}.tsv`);
  yield* fs.writeFileString(file, rows.join(''));
  yield* Console.log(`${file}: ${count} texts`);
});

const count = Flag.Int('count').pipe(Flag.withDefault(2000));

Command.make('javascript-record', { seed: seedFlag, count }, ({ seed, count: texts }) =>
  record(seed, texts),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
