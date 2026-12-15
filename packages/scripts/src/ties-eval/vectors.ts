import { Clock, Console, Effect, FileSystem, Option, Path, Schema } from 'effect';

import { currentGeometry, loadEncoder, type ModelHomes, type ModelSpec } from './embed.ts';

/** How many texts go through the model at once. */
const BATCH = 16;

/** A verse index for one model: every verse's unit vector, row `i` the `i`th verse in
 *  canonical order, with what building it cost. */
export interface VerseVectors {
  readonly spec: ModelSpec;
  readonly dims: number;
  readonly matrix: Float32Array;
  readonly seconds: number;
  readonly bytes: number;
}

const Meta = Schema.fromJsonString(
  Schema.Struct({
    id: Schema.String,
    dims: Schema.Finite,
    count: Schema.Finite,
    seconds: Schema.Finite,
    bytes: Schema.Finite,
  }),
);

/** The rows of the `k` best dot products with `query`, best first; row `skip` left out. */
export const nearest = (input: {
  readonly matrix: Float32Array | Int8Array;
  readonly dims: number;
  readonly query: Float32Array | Int8Array;
  readonly k: number;
  readonly skip?: number;
}): readonly number[] => {
  const { matrix, dims, query, k } = input;
  const best: Array<{ readonly row: number; readonly score: number }> = [];
  const count = matrix.length / dims;
  for (let row = 0; row < count; row += 1) {
    if (row === input.skip) continue;
    let score = 0;
    const base = row * dims;
    for (let axis = 0; axis < dims; axis += 1) {
      score += (matrix[base + axis] ?? 0) * (query[axis] ?? 0);
    }
    if (best.length === k && score <= (best.at(-1)?.score ?? 0)) continue;
    const at = best.findIndex((entry) => entry.score < score);
    if (at === -1) best.push({ row, score });
    else best.splice(at, 0, { row, score });
    if (best.length > k) best.pop();
  }
  return best.map((entry) => entry.row);
};

/** One row of a matrix. */
export const rowOf = (matrix: Float32Array, dims: number, row: number): Float32Array =>
  matrix.subarray(row * dims, (row + 1) * dims);

/** The whole matrix in the current search's geometry: 256 int8 dimensions per row. */
export const geometryMatrix = (vectors: VerseVectors): Int8Array => {
  const count = vectors.matrix.length / vectors.dims;
  const out = new Int8Array(count * 256);
  for (let row = 0; row < count; row += 1) {
    const small = currentGeometry(rowOf(vectors.matrix, vectors.dims, row));
    if (Option.isSome(small)) out.set(small.value, row * 256);
  }
  return out;
};

/** The verse index for a model, read from the scratch cache or embedded once and written there. */
export const verseVectors = Effect.fn('tiesEval.verseVectors')(function* (input: {
  readonly spec: ModelSpec;
  readonly texts: readonly string[];
  readonly cache: string;
  readonly homes: ModelHomes;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const dir = path.join(input.cache, 'vectors');
  const file = path.join(dir, `${input.spec.name}.f32`);
  const metaFile = path.join(dir, `${input.spec.name}.json`);
  if ((yield* fs.exists(file)) && (yield* fs.exists(metaFile))) {
    const meta = yield* Schema.decodeEffect(Meta)(yield* fs.readFileString(metaFile));
    const bytes = yield* fs.readFile(file);
    const matrix = new Float32Array(bytes.slice().buffer);
    if (meta.count === input.texts.length && matrix.length === meta.count * meta.dims) {
      return {
        spec: input.spec,
        dims: meta.dims,
        matrix,
        seconds: meta.seconds,
        bytes: meta.bytes,
      };
    }
  }
  yield* Console.log(`embedding ${input.texts.length} verses with ${input.spec.id} ...`);
  const encode = yield* loadEncoder(input.spec, input.homes);
  const order = input.texts
    .map((text, row) => ({ text, row }))
    .toSorted((a, b) => a.text.length - b.text.length);
  const started = yield* Clock.currentTimeMillis;
  const rows = new Map<number, Float32Array>();
  for (let at = 0; at < order.length; at += BATCH) {
    const batch = order.slice(at, at + BATCH);
    const vectors = yield* encode(batch.map((entry) => input.spec.document + entry.text));
    batch.forEach((entry, index) => {
      const vector = vectors[index];
      if (vector) rows.set(entry.row, vector);
    });
    if ((at / BATCH) % 125 === 0) {
      const elapsed = ((yield* Clock.currentTimeMillis) - started) / 1000;
      yield* Console.log(`  ${at}/${order.length} in ${elapsed.toFixed(0)} s`);
    }
  }
  const seconds = ((yield* Clock.currentTimeMillis) - started) / 1000;
  const dims = rows.get(0)?.length ?? 0;
  const matrix = new Float32Array(input.texts.length * dims);
  for (const [row, vector] of rows) matrix.set(vector, row * dims);
  yield* fs.makeDirectory(dir, { recursive: true });
  yield* fs.writeFile(file, new Uint8Array(matrix.buffer));
  const bytes = matrix.byteLength;
  yield* fs.writeFileString(
    metaFile,
    yield* Schema.encodeEffect(Meta)({
      id: input.spec.id,
      dims,
      count: input.texts.length,
      seconds,
      bytes,
    }),
  );
  return { spec: input.spec, dims, matrix, seconds, bytes };
});
