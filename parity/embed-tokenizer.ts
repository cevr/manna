import { Config, Effect } from 'effect';

// oxlint-disable-next-line eslint/no-restricted-imports -- the tokenizer is a part of the embedder core keeps to itself, and only this harness reads it
import { loadTransformers } from '../packages/core/src/search/embedder-transformers.ts';

/** The library the TypeScript embedders tokenize with. */
export const transformers = Effect.promise(loadTransformers);

const MODEL = 'onnx-community/embeddinggemma-300m-ONNX';

/** EmbeddingGemma's tokenizer as that library loads it. */
export const gemmaTokenizer = Effect.flatMap(transformers, ({ AutoTokenizer }) =>
  Effect.promise(() => AutoTokenizer.from_pretrained(MODEL)),
);

export const modelsDir = Effect.gen(function* () {
  const home = yield* Config.String('HOME');
  return yield* Config.String('BIBLE_MODEL_CACHE').pipe(
    Config.withDefault(`${home}/.bible/models`),
  );
});
