import { Effect, FileSystem, Path, Schema, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { generator } from './suite.ts';

/** The two scans of the TypeScript CLI: its own loop, and the C library that
 *  bun:ffi loads (packages/core/native/vector-scan.c). */
export const Tier = Schema.Literals(['plain', 'native']);

/** One scan: the query, how many rows to keep, and the books to read, which
 *  the line gives as null for all. */
export const VectorQuestion = Schema.Struct({
  query: Schema.Array(Schema.Finite),
  topK: Schema.Finite,
  books: Schema.OptionFromNullOr(Schema.Array(Schema.String)),
});
export type VectorQuestion = typeof VectorQuestion.Type;

/** What the writers of both sides are asked to write, and where. */
export const WrittenArtifact = Schema.Struct({
  fingerprint: Schema.String,
  books: Schema.Array(
    Schema.Struct({ bookCode: Schema.String, offset: Schema.Finite, count: Schema.Finite }),
  ),
  paragraphIds: Schema.Array(Schema.String),
  rows: Schema.Array(Schema.Finite),
  path: Schema.String,
});
export type WrittenArtifact = typeof WrittenArtifact.Type;

export const DIMENSIONS = 256;

/** What the parity needs of the installed artifact: where its rows start, how
 *  many there are, and its books. */
export interface Artifact {
  readonly path: string;
  readonly bytes: number;
  readonly rowsAt: number;
  readonly count: number;
  readonly books: ReadonlyArray<string>;
}

const Books = Schema.fromJsonString(
  Schema.Struct({ books: Schema.Array(Schema.Struct({ bookCode: Schema.String })) }),
);

/** The bytes of a file from an offset. */
export const bytesAt = Effect.fn('bytesAt')(function* (path: string, from: number, size: number) {
  const fs = yield* FileSystem.FileSystem;
  const pieces = yield* Stream.runCollect(
    fs.stream(path, { offset: BigInt(from), bytesToRead: BigInt(size) }),
  );
  return Buffer.concat([...pieces]);
});

/** A copy-on-write clone of an artifact in a scratch folder. */
export const cloned = Effect.fn('cloned')(function* (from: string, folder: string) {
  const path = yield* Path.Path;
  const fs = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner;
  const to = path.join(folder, 'vectors.bvi');
  yield* spawner.string(ChildProcess.make('cp', ['-c', from, to], { forceKillAfter: '5 seconds' }));
  const head = yield* bytesAt(to, 0, 18);
  const manifestAt = 18 + head.readUInt16LE(12);
  const manifest = yield* bytesAt(to, manifestAt, head.readUInt32LE(14));
  const { books } = yield* Schema.decodeEffect(Books)(manifest.toString('utf8'));
  return {
    path: to,
    bytes: Number((yield* fs.stat(to)).size),
    rowsAt: manifestAt + manifest.length,
    count: head.readUInt32LE(8),
    books: books.map((book) => book.bookCode),
  } satisfies Artifact;
});

/** What both programs answer to one input. */
export const answersOf = Effect.fn('answersOf')(function* (
  [program, ...args]: readonly [string, ...ReadonlyArray<string>],
  questions: ReadonlyArray<string>,
) {
  const spawner = yield* ChildProcessSpawner;
  const input = new TextEncoder().encode(questions.map((line) => `${line}\n`).join(''));
  const out = yield* spawner.string(
    ChildProcess.make(program, args, {
      stdin: Stream.make(input),
      stderr: 'inherit',
      forceKillAfter: '5 seconds',
    }),
  );
  return out.split('\n').slice(0, -1);
});

/** A number below n, from the high bits: the low bits of the generator repeat
 *  soon. */
export const belowOf = (next: () => number) => (n: number) => Math.floor((next() / 2 ** 32) * n);

/** Queries drawn from a seed: rows of the artifact, most as they are; some with
 *  every number moved, some of few small numbers, which many rows tie on, and
 *  some of the smallest and largest signed byte. */
export const queriesOf = Effect.fn('queriesOf')(function* (
  artifact: Artifact,
  seed: number,
  most: number,
) {
  const { next, pick } = generator(seed);
  const below = belowOf(next);
  return yield* Effect.forEach(Array.from({ length: most }), () =>
    Effect.gen(function* () {
      const at = artifact.rowsAt + below(artifact.count) * DIMENSIONS;
      const row = [...new Int8Array(yield* bytesAt(artifact.path, at, DIMENSIONS))];
      switch (below(10)) {
        case 0:
          return row.map((v) => Math.max(-128, Math.min(127, v + below(21) - 10)));
        case 1:
          return row.map((_, axis) => [below(3) - 1, 0][Math.min(axis % 100, 1)] ?? 0);
        case 2:
          return row.map(() => pick(-128, 127, -127, 0, below(256) - 128));
        default:
          return row;
      }
    }),
  );
});

const encoded = Schema.encodeSync(Schema.fromJsonString(VectorQuestion));

/** A question of the scan, as a line. */
export const scanLine = (question: 'scan' | 'timed', asked: VectorQuestion) =>
  `${question}\t${encoded(asked)}`;
