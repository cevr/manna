import { describe, expect, test } from 'bun:test';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem } from 'effect';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const reader = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    return yield* fs.readFileString(`${import.meta.dir}/reader.tsx`);
  }).pipe(Effect.provide(BunServices.layer)),
);

describe('the reader', () => {
  test('offers no "Read deeper" control; its depth tabs are the only way down', () => {
    expect(reader).not.toMatch(/Read deeper/i);
    expect(reader).not.toMatch(/class="deeper"/);
  });
});
