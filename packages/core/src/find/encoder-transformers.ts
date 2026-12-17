import type { Tensor } from '@huggingface/transformers';
import { Effect, Option, Schema } from 'effect';

import { loadTransformers } from '../search/embedder-transformers.js';
import { DOCUMENT_PREFIX, QUERY_PREFIX, truncateToMrl } from '../search/embedding.js';
import { quantize } from '../search/vector-index.js';
import { FIND_WIDTH } from './rank.js';

/** The model the verse vectors and the query vectors come from. */
export const FIND_MODEL = 'onnx-community/embeddinggemma-300m-ONNX';

/** What the verse vectors are, as the index records it: the model, its dtype, the document
 *  prompt, the width and the int8 geometry. */
export const FIND_VECTORS = `${FIND_MODEL} fp32, sentence_embedding, "${DOCUMENT_PREFIX}", ${FIND_WIDTH}-d MRL int8`;

/** How many texts go through the model at once while the index is built. */
export const FIND_BATCH = 16;

/** The model could not be loaded or run. */
export class FindEncoderUnavailable extends Schema.TaggedError<FindEncoderUnavailable>()(
  'FindEncoderUnavailable',
  { message: Schema.String },
) {}

/** Encodes texts, prompts already applied: each a unit vector at full width. */
export type Encode = (
  texts: readonly string[],
) => Effect.Effect<readonly Float32Array[], FindEncoderUnavailable>;

const normalized = (values: Float32Array): Float32Array => {
  let sum = 0;
  for (const value of values) sum += value * value;
  const norm = Math.sqrt(sum) || 1;
  return values.map((value) => value / norm);
};

const unavailable = (cause: unknown) =>
  FindEncoderUnavailable.make({
    message: `the embedding model ${FIND_MODEL} is unavailable: ${String(cause)}`,
  });

/** Loads the model from `cacheDir` (never from the network) on 4 CPU threads, fp32, and returns
 *  its encoder: the model's sentence embedding, each row normalized. */
export const loadFindEncoder = Effect.fn('Find.loadEncoder')(function* (cacheDir: string) {
  const module = yield* Effect.tryPromise({
    try: loadTransformers,
    catch: unavailable,
  });
  module.env.cacheDir = cacheDir;
  module.env.allowRemoteModels = false;
  const tokenizer = yield* Effect.tryPromise({
    try: () => module.AutoTokenizer.from_pretrained(FIND_MODEL),
    catch: unavailable,
  });
  const model = yield* Effect.tryPromise({
    try: () =>
      module.AutoModel.from_pretrained(FIND_MODEL, {
        dtype: 'fp32',
        device: 'cpu',
        session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 },
      }),
    catch: unavailable,
  });
  const encode: Encode = (texts) =>
    Effect.gen(function* () {
      const inputs = tokenizer([...texts], { padding: true, truncation: true, max_length: 512 });
      const output = yield* Effect.tryPromise({
        try: (): Promise<Readonly<Record<string, Tensor>>> => model(inputs),
        catch: unavailable,
      });
      const sentence = output['sentence_embedding'];
      if (!sentence) return yield* unavailable('no sentence_embedding output');
      const [count = 0, width = 0] = sentence.dims;
      const data = Float32Array.from(sentence.data, Number);
      return Array.from({ length: count }, (_, row) =>
        normalized(data.slice(row * width, (row + 1) * width)),
      );
    });
  return encode;
});

/** A unit vector in the verse index's geometry: the first 256 dimensions re-normalized, as int8;
 *  zeros when the vector cannot be truncated. */
export const findGeometry = (vector: Float32Array): Int8Array =>
  Option.getOrElse(Option.map(truncateToMrl(vector), quantize), () => new Int8Array(FIND_WIDTH));

/** A query as a vector in the verse index's geometry. */
export const queryVector = (encode: Encode, query: string) =>
  Effect.map(encode([QUERY_PREFIX + query]), ([vector = new Float32Array(FIND_WIDTH)]) =>
    findGeometry(vector),
  );

/** Every text as a vector in the verse index's geometry, embedded `FIND_BATCH` at a time
 *  shortest first, row `i` the `i`th text; `progress` hears how many are done. */
export const documentMatrix = Effect.fn('Find.documentMatrix')(function* (
  encode: Encode,
  texts: readonly string[],
  progress: (done: number) => Effect.Effect<void>,
) {
  const order = texts
    .map((text, row) => ({ text, row }))
    .toSorted((a, b) => a.text.length - b.text.length);
  const matrix = new Int8Array(texts.length * FIND_WIDTH);
  for (let at = 0; at < order.length; at += FIND_BATCH) {
    const batch = order.slice(at, at + FIND_BATCH);
    const vectors = yield* encode(batch.map((entry) => DOCUMENT_PREFIX + entry.text));
    batch.forEach((entry, index) => {
      const vector = vectors[index];
      if (vector) matrix.set(findGeometry(vector), entry.row * FIND_WIDTH);
    });
    if ((at / FIND_BATCH) % 125 === 0) yield* progress(at);
  }
  return matrix;
});
