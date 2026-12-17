import { BunRuntime, BunServices } from '@effect/platform-bun';
import { loadFindEncoder } from '@manna/core/find';
import { Config, Console, Effect } from 'effect';

import { ensureOnnxDylibs } from '../../src/lib/onnx-dylibs.js';

const program = Effect.gen(function* () {
  yield* ensureOnnxDylibs;
  const encode = yield* loadFindEncoder(yield* Config.String('BIBLE_MODEL_CACHE'));
  const [vector] = yield* encode(['the latter rain']);
  yield* Console.log(`embedded ${String(vector?.length ?? 0)}`);
});

program.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
