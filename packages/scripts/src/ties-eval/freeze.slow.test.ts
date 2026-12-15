import { BunCrypto, BunServices } from '@effect/platform-bun';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Layer } from 'effect';

import { EVAL_DIR, freeze, LOCK } from './freeze.ts';
import { parseLock } from './lock.ts';

const Live = Layer.mergeAll(BunServices.layer, BunCrypto.layer);

const FROZEN = ['find.jsonl', 'ties.jsonl', LOCK] as const;

describe('the frozen test', () => {
  it.effect.layer(Live)(
    'is drawn again, twice, byte for byte, from the teaching files at the commit its lock names',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const lock = yield* parseLock(yield* fs.readFileString(`${EVAL_DIR}/${LOCK}`));
        const runs = yield* Effect.forEach(
          [1, 2],
          () =>
            Effect.gen(function* () {
              const dir = yield* fs.makeTempDirectoryScoped();
              yield* fs.writeFileString(
                `${dir}/exclude.txt`,
                yield* fs.readFileString(`${EVAL_DIR}/exclude.txt`),
              );
              yield* freeze(lock.source, dir);
              return yield* Effect.forEach(FROZEN, (file) => fs.readFileString(`${dir}/${file}`));
            }),
          { concurrency: 2 },
        );
        const committed = yield* Effect.forEach(FROZEN, (file) =>
          fs.readFileString(`${EVAL_DIR}/${file}`),
        );
        expect(runs[0]).toStrictEqual(committed);
        expect(runs[1]).toStrictEqual(committed);
      }).pipe(Effect.scoped),
  );
});
