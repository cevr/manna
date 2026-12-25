#!/usr/bin/env bun
/* oxlint-disable no-restricted-imports, effect/noGlobals -- a driver of the scan inside @manna/core, timed against the port: nothing stands between a line and the scan. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Layer, Option, Schema, Stdio, Stream } from 'effect';

import { vectorAccel } from '../packages/core/src/search/vector-accel.ts';
import { loadVectorIndex } from '../packages/core/src/search/vector-artifact.ts';
import { layerFileVectorIndexBytes } from '../packages/core/src/search/vector-bytes-fs.ts';
import {
  encodeVectorIndex,
  parseVectorIndex,
  quantize,
  scanVectorIndex,
  VectorManifest,
  type VectorIndex,
} from '../packages/core/src/search/vector-index.ts';
import { Tier, VectorQuestion, WrittenArtifact } from './vectors-questions.ts';

/** A line that asks nothing this program answers. */
class NoQuestion extends Schema.TaggedError<NoQuestion>()('NoQuestion', { line: Schema.String }) {
  override get message() {
    return `no question: ${this.line.slice(0, 80)}`;
  }
}

/** The artifact cannot be read, or this machine lacks the tier. */
class NoIndex extends Schema.TaggedError<NoIndex>()('NoIndex', { path: Schema.String }) {
  override get message() {
    return `no index of this tier from ${this.path}`;
  }
}

type Scorer = NonNullable<Parameters<typeof scanVectorIndex>[2]['scoreRange']>;

const scanned = (index: VectorIndex, scorer: Option.Option<Scorer>, asked: VectorQuestion) =>
  scanVectorIndex(index, Int8Array.from(asked.query), {
    topK: asked.topK,
    ...Option.match(asked.books, {
      onNone: () => ({}),
      onSome: (books) => ({ allow: new Set(books) }),
    }),
    ...Option.match(scorer, { onNone: () => ({}), onSome: (scoreRange) => ({ scoreRange }) }),
  });

const json = <T, E>(schema: Schema.Codec<T, E>) =>
  Schema.decodeUnknownEffect(Schema.fromJsonString(schema));

const refusal = Effect.fn('refusal')(function* (path: string) {
  const fs = yield* FileSystem.FileSystem;
  const bytes = yield* fs.readFile(path);
  const read = parseVectorIndex(new Uint8Array(bytes).buffer);
  if ('index' in read) {
    const { books, paragraphIds } = read.index.manifest;
    return `ok ${JSON.stringify(books.map((book) => book.bookCode))} ${JSON.stringify(paragraphIds)}`;
  }
  if ('found' in read) return `fingerprint ${JSON.stringify(read.found)}`;
  return `malformed ${JSON.stringify(read.detail)}`;
});

const written = Effect.fn('written')(function* (artifact: WrittenArtifact) {
  const fs = yield* FileSystem.FileSystem;
  const bytes = encodeVectorIndex({
    fingerprint: artifact.fingerprint,
    manifest: VectorManifest.make({ books: artifact.books, paragraphIds: artifact.paragraphIds }),
    vectors: Int8Array.from(artifact.rows),
  });
  yield* fs.writeFile(artifact.path, new Uint8Array(bytes));
  return 'written';
});

const answer = Effect.fnUntraced(function* (
  index: VectorIndex,
  scorer: Option.Option<Scorer>,
  line: string,
) {
  const [question = '', text = ''] = line.split('\t');
  switch (question) {
    case 'scan': {
      const found = scanned(index, scorer, yield* json(VectorQuestion)(text));
      const words = found.neighbors.map(
        ({ paragraphId, similarity }) => `${JSON.stringify(paragraphId)} ${similarity}`,
      );
      return [found.scanned, ...words].join('\t');
    }
    case 'timed': {
      const asked = yield* json(VectorQuestion)(text);
      const from = performance.now();
      scanned(index, scorer, asked);
      return `${Math.round(1000 * (performance.now() - from))}`;
    }
    case 'refusal':
      return yield* refusal(yield* json(Schema.String)(text));
    case 'quantize':
      return JSON.stringify([...quantize(yield* json(Schema.Array(Schema.Finite))(text))]);
    case 'encode':
      return yield* written(yield* json(WrittenArtifact)(text));
    default:
      return yield* NoQuestion.make({ line });
  }
});

/** The TypeScript side of the vector scan's parity: answers each line of
 *  standard input with one line, as ergo/cmd/vector-scan.
 *  `vectors-original.ts <artifact> plain|native` */
Effect.gen(function* () {
  const stdio = yield* Stdio.Stdio;
  const [path = '', named = ''] = yield* stdio.args;
  const tier = yield* Schema.decodeUnknownEffect(Tier)(named);
  const loaded = yield* loadVectorIndex.pipe(
    // oxlint-disable-next-line effect/noInlineProvide -- the path is this program's argument
    Effect.provide(Layer.fresh(layerFileVectorIndexBytes(path))),
  );
  if (loaded._tag !== 'index') return yield* NoIndex.make({ path });
  const { index } = loaded;
  const scorer = Option.map(
    Option.filter(yield* vectorAccel(index), ({ kind }) => tier === 'native' && kind !== 'wasm'),
    ({ scoreRange }) => scoreRange,
  );
  if (tier === 'native' && Option.isNone(scorer)) return yield* NoIndex.make({ path });
  yield* stdio.stdin.pipe(
    Stream.decodeText,
    Stream.splitLines,
    Stream.mapEffect((line) => answer(index, scorer, line)),
    Stream.map((text) => `${text}\n`),
    Stream.run(stdio.stdout()),
  );
}).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
