import { BunCrypto, BunServices } from '@effect/platform-bun';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Layer, Path } from 'effect';

import { lockExcludes } from './freeze.ts';
import { checkLock, LOCKED, lockText, parseLock, sha256Of } from './lock.ts';

const Live = Layer.mergeAll(BunServices.layer, BunCrypto.layer);

const lockOver = Effect.fn('lockTest.lockOver')(function* (dir: string) {
  const path = yield* Path.Path;
  const sums = yield* Effect.forEach(LOCKED, (file) =>
    Effect.map(sha256Of(path.join(dir, file)), (sum) => [file, sum] as const),
  );
  const lock: Parameters<typeof lockText>[0] = {
    version: 1,
    seed: 1,
    source: 'abc123',
    counts: [['pool gloss', 3]],
    sums,
    files: [
      ['packages/cli/outputs/a.md', 'dev'],
      ['packages/cli/outputs/b c.md', 'held-out'],
    ],
  };
  return lock;
});

describe('the lock over the test files', () => {
  it.effect.layer(Live)('reads back what it wrote', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped();
      yield* Effect.forEach(LOCKED, (file) => fs.writeFileString(`${dir}/${file}`, file));
      const lock = yield* lockOver(dir);
      expect(yield* parseLock(lockText(lock))).toEqual(lock);
    }).pipe(Effect.scoped),
  );

  it.effect.layer(Live)('passes the files it locked and names the one that changed', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const dir = yield* fs.makeTempDirectoryScoped();
      yield* Effect.forEach(LOCKED, (file) => fs.writeFileString(`${dir}/${file}`, file));
      const lock = yield* lockOver(dir);
      const before = yield* checkLock(dir, lock);
      expect(before.filter((c) => !c.ok)).toEqual([]);
      yield* fs.writeFileString(`${dir}/ties.jsonl`, 'ties.jsonl, one item struck by hand');
      const after = yield* checkLock(dir, lock);
      expect(after.filter((c) => !c.ok).map((c) => c.file)).toEqual(['ties.jsonl']);
      yield* fs.remove(`${dir}/exclude.txt`);
      const gone = yield* checkLock(dir, lock);
      expect(gone.filter((c) => !c.ok).map((c) => c.file)).toEqual(['ties.jsonl', 'exclude.txt']);
    }).pipe(Effect.scoped),
  );

  it.effect.layer(Live)(
    'records a strike list that names items of the test, and refuses one that does not',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const dir = yield* fs.makeTempDirectoryScoped();
        yield* fs.writeFileString(`${dir}/find.jsonl`, '{"id":"g-1","query":"q"}\n');
        yield* fs.writeFileString(`${dir}/ties.jsonl`, '{"id":"t-2","from":"a"}\n');
        yield* fs.writeFileString(`${dir}/exclude.txt`, '');
        yield* fs.writeFileString(`${dir}/v1.lock`, lockText(yield* lockOver(dir)));
        yield* fs.writeFileString(`${dir}/exclude.txt`, 't-2\n');
        yield* lockExcludes(dir);
        const lock = yield* parseLock(yield* fs.readFileString(`${dir}/v1.lock`));
        expect((yield* checkLock(dir, lock)).every((c) => c.ok)).toBe(true);
        yield* fs.writeFileString(`${dir}/exclude.txt`, 't-2\ng-9\n');
        const refused = yield* Effect.flip(lockExcludes(dir));
        expect(refused.message).toBe('exclude.txt names no item: g-9');
      }).pipe(Effect.scoped),
  );
});
