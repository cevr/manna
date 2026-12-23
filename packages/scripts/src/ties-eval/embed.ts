import {
  AutoModel,
  AutoModelForSequenceClassification,
  AutoTokenizer,
  env,
  type Tensor,
} from '@huggingface/transformers';
import { loadFindEncoder } from '@manna/core/find';
import { DOCUMENT_PREFIX, QUERY_PREFIX } from '@manna/core/search';
import { Effect } from 'effect';
import { pooled } from './pooled.ts';

/** A local embedding model a vector leg runs: where it lives, its licence, and the prompts its
 *  model card asks for. */
export interface ModelSpec {
  readonly name: string;
  readonly id: string;
  readonly licence: string;
  readonly query: string;
  readonly document: string;
  readonly pooling: 'sentence' | 'cls' | 'mean';
  readonly home: 'bible' | 'cache';
}

/** The current model and the two others the table weighs it against. */
export const MODELS: readonly ModelSpec[] = [
  {
    name: 'gemma',
    id: 'onnx-community/embeddinggemma-300m-ONNX',
    licence: 'Gemma Terms of Use (free, local)',
    query: QUERY_PREFIX,
    document: DOCUMENT_PREFIX,
    pooling: 'sentence',
    home: 'bible',
  },
  {
    name: 'bge',
    id: 'Xenova/bge-base-en-v1.5',
    licence: 'MIT',
    query: 'Represent this sentence for searching relevant passages: ',
    document: '',
    pooling: 'cls',
    home: 'cache',
  },
  {
    name: 'nomic',
    id: 'nomic-ai/nomic-embed-text-v1.5',
    licence: 'Apache-2.0',
    query: 'search_query: ',
    document: 'search_document: ',
    pooling: 'mean',
    home: 'cache',
  },
];

/** The cross-encoder the rerank leg runs over a fused top 50. */
export const RERANKER = { id: 'mixedbread-ai/mxbai-rerank-base-v1', licence: 'Apache-2.0' };

/** Where the models load from: the current model from `~/.bible/models` with no download, the
 *  others from the scratch cache, fetched once without an account. */
export interface ModelHomes {
  readonly bible: string;
  readonly cache: string;
}

/** How many threads one model session runs on (the host's heavy share). */
const THREADS = 4;

const sessionOptions = { intraOpNumThreads: THREADS, interOpNumThreads: 1 };

const placeModel = (home: 'bible' | 'cache', homes: ModelHomes) =>
  Effect.sync(() => {
    env.cacheDir = homes[home];
    env.allowRemoteModels = home === 'cache';
  });

/** A unit vector, or the zero vector for a zero input. */
const normalized = (values: Float32Array): Float32Array => {
  let sum = 0;
  for (const value of values) sum += value * value;
  const norm = Math.sqrt(sum) || 1;
  return values.map((value) => value / norm);
};

/** Encodes texts with a model, prompts already applied: each a unit vector at full width. */
type Encode = (texts: readonly string[]) => Effect.Effect<readonly Float32Array[]>;

/** Loads a model once and returns its encoder; the current model through core's find encoder. */
export const loadEncoder = Effect.fn('tiesEval.loadEncoder')(function* (
  spec: ModelSpec,
  homes: ModelHomes,
) {
  if (spec.pooling === 'sentence') {
    const find = yield* Effect.orDie(loadFindEncoder(homes[spec.home]));
    const encode: Encode = (texts) => Effect.orDie(find(texts));
    return encode;
  }
  yield* placeModel(spec.home, homes);
  const tokenizer = yield* Effect.promise(() => AutoTokenizer.from_pretrained(spec.id));
  const model = yield* Effect.promise(() =>
    AutoModel.from_pretrained(spec.id, {
      dtype: 'fp32',
      device: 'cpu',
      session_options: sessionOptions,
    }),
  );
  const encode: Encode = (texts) =>
    Effect.gen(function* () {
      const inputs = yield* Effect.sync(() =>
        tokenizer([...texts], { padding: true, truncation: true, max_length: 512 }),
      );
      const output = yield* Effect.promise((): Promise<Readonly<Record<string, Tensor>>> =>
        model(inputs),
      );
      const hidden = output['last_hidden_state'];
      if (!hidden) return [];
      const [count = 0, tokens = 0, width = 0] = hidden.dims;
      const states = Float32Array.from(hidden.data, Number);
      const mask: Tensor = inputs.attention_mask;
      let pooling: 'cls' | 'mean' = 'mean';
      if (spec.pooling === 'cls') pooling = 'cls';
      return Array.from({ length: count }, (_, row) =>
        normalized(pooled({ states, mask: mask.data, row, tokens, width, pooling })),
      );
    });
  return encode;
});

/** Scores (query, passage) pairs with the cross-encoder: higher is more relevant. */
type Rerank = (query: string, passages: readonly string[]) => Effect.Effect<readonly number[]>;

/** Loads the reranker once and returns its scorer. */
export const loadReranker = Effect.fn('tiesEval.loadReranker')(function* (homes: ModelHomes) {
  yield* placeModel('cache', homes);
  const tokenizer = yield* Effect.promise(() => AutoTokenizer.from_pretrained(RERANKER.id));
  const model = yield* Effect.promise(() =>
    AutoModelForSequenceClassification.from_pretrained(RERANKER.id, {
      dtype: 'fp32',
      device: 'cpu',
      session_options: sessionOptions,
    }),
  );
  const rerank: Rerank = (query, passages) =>
    Effect.gen(function* () {
      if (passages.length === 0) return [];
      const inputs = yield* Effect.sync(() =>
        tokenizer(
          passages.map(() => query),
          { text_pair: [...passages], padding: true, truncation: true, max_length: 512 },
        ),
      );
      const output = yield* Effect.promise((): Promise<Readonly<Record<string, Tensor>>> =>
        model(inputs),
      );
      const logits = output['logits'];
      if (!logits) return [];
      return Array.from(logits.data, Number);
    });
  return rerank;
});
