#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { quantize, truncateToMrl } from '@manna/core/search';
import { Console, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command } from 'effect/cli';

import { transformers } from './embed-tokenizer.ts';
import { generator } from './suite.ts';

/** A tokenizer.json of the model's kind, small enough to keep: joins that
 *  compete, added tokens that begin alike or hold spaces and newlines, and the
 *  256 byte tokens that spell every other character. */
const smallTokenizer = () => {
  const added = ['<pad>', '<eos>', '<bos>', '<unk>', '<x>', '<xy>', '\n\n', '\n\n\n', '▁▁▁'];
  const bytes = Array.from(
    { length: 256 },
    (_, byte) => `<0x${byte.toString(16).toUpperCase().padStart(2, '0')}>`,
  );
  const merges = [
    ['a', 'b'],
    ['b', 'c'],
    ['▁', 'a'],
    ['a', 'a'],
    ['ab', 'c'],
    ['a', 'bc'],
    ['▁', '▁'],
    ['▁a', 'b'],
    ['aa', 'aa'],
    ['é', 'a'],
    ['▁▁', 'ab'],
    ['x', 'y'],
    ['<', 'x'],
  ] as const;
  const joined = merges.map(([left, right]) => left + right);
  const characters = ['a', 'b', 'c', 'é', 'x', 'y', '<', '>', '▁', '\n'];
  const vocab = [...new Set([...added, ...bytes, ...characters, ...joined])];
  return {
    version: '1.0',
    added_tokens: added.map((content, id) => ({
      id,
      content,
      single_word: false,
      lstrip: false,
      rstrip: false,
      normalized: false,
      special: id < 4,
    })),
    normalizer: { type: 'Replace', pattern: { String: ' ' }, content: '▁' },
    pre_tokenizer: {
      type: 'Split',
      pattern: { String: ' ' },
      behavior: 'MergedWithPrevious',
      invert: false,
    },
    post_processor: {
      type: 'TemplateProcessing',
      single: [
        { SpecialToken: { id: '<bos>', type_id: 0 } },
        { Sequence: { id: 'A', type_id: 0 } },
        { SpecialToken: { id: '<eos>', type_id: 0 } },
      ],
      pair: [],
      special_tokens: {},
    },
    decoder: { type: 'Fuse' },
    model: {
      type: 'BPE',
      unk_token: '<unk>',
      fuse_unk: true,
      byte_fallback: true,
      vocab: Object.fromEntries(vocab.map((token, id) => [token, id])),
      merges,
    },
  };
};

const json = Schema.encodeEffect(Schema.fromJsonString(Schema.Unknown));

/** Values as text, one JSON value a line. */
const lines = (values: readonly unknown[]) =>
  Effect.map(
    Effect.forEach(values, (value) => json(value)),
    (each) => `${each.join('\n')}\n`,
  );

/** A unit whose numbers scale to 63.5 and -63.5: a half rounds up, away from
 *  zero or towards it. */
const HALVES = [0.5, -0.5, 0.5, -0.5, ...Array.from({ length: 252 }, () => 0)];

const PIECES = [
  'a',
  'b',
  'c',
  'é',
  'x',
  'y',
  ' ',
  '\n',
  '<x>',
  '<xy>',
  '<',
  '>',
  '▁',
  '漢',
  '<bos>',
] as const;

/** Records what the Ergo tests of ergo/embed hold it to without the model: the
 *  original tokenizer's ids for drawn texts over a small vocabulary, and the
 *  TypeScript geometry's rows for drawn vectors, one JSON value a line. */
const record = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = path.join(import.meta.dir, '../ergo/embed/testdata');
  yield* fs.makeDirectory(folder, { recursive: true });
  const { PreTrainedTokenizer } = yield* transformers;
  const file = smallTokenizer();
  const tokenizer = new PreTrainedTokenizer(file, {});
  const g = generator(42);
  const texts = Array.from({ length: 400 }, (_, at) =>
    Array.from({ length: at % 14 }, () => g.pick(...PIECES)).join(''),
  );
  yield* fs.writeFileString(path.join(folder, 'tokenizer.json'), yield* lines([file]));
  yield* fs.writeFileString(
    path.join(folder, 'tokens.jsonl'),
    yield* lines(
      texts.map((text, at) => {
        const window = 3 + (at % 17);
        return { text, window, ids: tokenizer.encode(text).slice(0, window) };
      }),
    ),
  );
  const vectors = [
    HALVES,
    ...Array.from({ length: 11 }, () =>
      Array.from({ length: 300 }, () => (((g.next() >>> 8) % 4097) - 2048) / 4096),
    ),
  ];
  yield* fs.writeFileString(
    path.join(folder, 'geometry.jsonl'),
    yield* lines(
      vectors.map((vector) => {
        const row = Option.map(truncateToMrl(Float32Array.from(vector)), quantize);
        return { vector, row: Array.from(Option.getOrThrow(row)) };
      }),
    ),
  );
  yield* Console.log(`recorded ${texts.length} texts and ${vectors.length} vectors into ${folder}`);
});

Command.make('embed-testdata', {}, () => record).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
