#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Config, Console, Effect, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { generator } from './suite.ts';
import { quoted } from './egw-stores.ts';
import { files } from './vectors-files.ts';
import {
  answersOf,
  belowOf,
  cloned,
  DIMENSIONS,
  queriesOf,
  scanLine,
  type Artifact,
  WrittenArtifact,
} from './vectors-questions.ts';

const SEEDS = [42, 7];
const TOPS = [1, 10, 100];

/** The port gives something else than the original, or not every answer. */
class AnswersOtherwise extends Schema.TaggedError<AnswersOtherwise>()('AnswersOtherwise', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `not equal: ${this.names.join(', ')}`;
  }
}

/** Every query with each number of rows to keep, over all books and over some:
 *  one, a few with one the index lacks, or none. */
const scans = Effect.fn('scans')(function* (artifact: Artifact, seed: number, most: number) {
  const { next } = generator(seed + 1);
  const below = belowOf(next);
  const code = () => artifact.books[below(artifact.books.length)] ?? '';
  const some = () => [[code()], [code(), 'not a book', code(), code(), code()], []][below(9) % 3];
  const queries = yield* queriesOf(artifact, seed, most);
  return queries.flatMap((query) =>
    TOPS.flatMap((topK) => [
      scanLine('scan', { query, topK, books: Option.none() }),
      scanLine('scan', { query, topK, books: Option.some(some() ?? []) }),
    ]),
  );
});

/** Scans at the edge of what the index answers. */
const edges = (artifact: Artifact) => {
  const zero = Array.from({ length: DIMENSIONS }, () => 0);
  return [
    scanLine('scan', { query: zero, topK: 100, books: Option.none() }),
    scanLine('scan', { query: zero, topK: 100, books: Option.some(artifact.books.toReversed()) }),
    scanLine('scan', { query: zero, topK: 0, books: Option.none() }),
    scanLine('scan', { query: zero.map(() => -128), topK: 1000, books: Option.none() }),
    scanLine('scan', { query: zero.slice(1), topK: 10, books: Option.none() }),
    scanLine('scan', { query: [...zero, 0], topK: 10, books: Option.none() }),
    scanLine('scan', { query: [], topK: 10, books: Option.none() }),
  ];
};

const numbers = (seed: number) => {
  const { next } = generator(seed);
  return Array.from({ length: 200 }, () =>
    Array.from({ length: 64 }, (_, i) => (next() / 2 ** 31 - 1) * ([2][i % 8] ?? 0.2)),
  );
};
const numbersIn = Schema.encodeSync(Schema.fromJsonString(Schema.Array(Schema.Finite)));
const artifactIn = Schema.encodeSync(Schema.fromJsonString(WrittenArtifact));
const HALVES = Array.from({ length: 600 }, (_, i) => (i - 300) / 254);

/** Compares the port's vector scan with both scans of the TypeScript one, over
 *  a clone of the installed artifact, and what each reads and writes of one. */
const main = Effect.fn('main')(function* (flags: {
  readonly binary: string;
  readonly queries: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = yield* fs.makeTempDirectoryScoped({ prefix: 'vectors-parity-' });
  const home = yield* Config.String('HOME');
  const artifact = yield* cloned(path.join(home, '.bible/vectors.bvi'), folder);
  yield* Console.log(`vectors.bvi: ${artifact.bytes} bytes, ${artifact.count} rows`);
  const original = `${import.meta.dir}/vectors-original.ts`;
  const wrong: string[] = [];

  const judge = Effect.fnUntraced(function* (
    name: string,
    questions: ReadonlyArray<string>,
    theirs: ReadonlyArray<string>,
    ours: ReadonlyArray<string>,
  ) {
    const unlike = Arr.zip(questions, Arr.zip(theirs, ours)).filter(
      ([, [original, port]]) => original !== port,
    );
    const complete = theirs.length === questions.length && ours.length === questions.length;
    if (unlike.length > 0 || !complete) wrong.push(name);
    yield* Console.log(
      `${name}: ${Math.min(theirs.length, ours.length) - unlike.length} of ${questions.length} equal`,
    );
    yield* Effect.forEach(unlike.slice(0, 3), ([line, [original, port]]) =>
      Console.log(
        `${line.slice(0, 200)}\n  original ${original.slice(0, 300)}\n  port     ${port.slice(0, 300)}`,
      ),
    );
  });

  const asked = [
    ...(yield* Effect.forEach(SEEDS, (seed) => scans(artifact, seed, flags.queries))).flat(),
    ...edges(artifact),
  ];
  const ours = yield* answersOf([flags.binary, artifact.path, '4'], asked);
  for (const tier of ['native', 'plain']) {
    const theirs = yield* answersOf(['bun', original, artifact.path, tier], asked);
    yield* judge(`scans, against the ${tier} scan`, asked, theirs, ours);
  }

  const reads = [
    ...(yield* files(folder, SEEDS, 300)).map((at) => `refusal\t${quoted(at)}`),
    ...[HALVES, ...SEEDS.flatMap(numbers)].map((values) => `quantize\t${numbersIn(values)}`),
  ];
  yield* judge(
    'files read or refused, and vectors quantized',
    reads,
    yield* answersOf(['bun', original, artifact.path, 'plain'], reads),
    yield* answersOf([flags.binary, artifact.path], reads),
  );

  const at = (side: string) => path.join(folder, `written-${side}.bvi`);
  const write = (side: string) =>
    `encode\t${artifactIn({
      fingerprint: 'a é',
      books: [
        { bookCode: 'A"\u2028', offset: 0, count: 1 },
        { bookCode: 'B', offset: 1, count: 1 },
      ],
      paragraphIds: ['1.2', '\b<é>'],
      rows: Array.from({ length: 2 * DIMENSIONS }, (_, i) => (i % 256) - 128),
      path: at(side),
    })}`;
  yield* answersOf(['bun', original, artifact.path, 'plain'], [write('original')]);
  yield* answersOf([flags.binary, artifact.path], [write('port')]);
  const [theirs, port] = yield* Effect.all([fs.readFile(at('original')), fs.readFile(at('port'))]);
  yield* judge(
    'an artifact written',
    ['encode'],
    [Buffer.from(theirs).toString('hex')],
    [Buffer.from(port).toString('hex')],
  );

  if (wrong.length > 0) return yield* AnswersOtherwise.make({ names: wrong });
  yield* Console.log('VECTORS EXIT: 0');
}, Effect.scoped);

Command.make(
  'vectors',
  {
    binary: Flag.String('binary').pipe(
      Flag.withDescription('ergo/cmd/vector-scan, built'),
      Flag.withDefault('bin/vector-scan'),
    ),
    queries: Flag.Int('queries').pipe(
      Flag.withDescription('Queries drawn for each seed'),
      Flag.withDefault(200),
    ),
  },
  main,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
