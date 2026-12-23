import * as BunServices from '@effect/platform-bun/BunServices';
import { expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Path } from 'effect';

import { clearOldCopy } from './scratch-copy.ts';

const test = it.scopedLive.layer(BunServices.layer);

/** A folder with a corpus, an old scratch copy with its side files, and a
 *  link to the folder the copy is in. */
const files = Effect.fn('files')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const home = yield* fs.makeTempDirectoryScoped();
  const scratch = `${home}/scratch/egw.db`;
  const old = [scratch, `${scratch}-wal`, `${scratch}-shm`];
  yield* fs.makeDirectory(`${home}/scratch`);
  yield* fs.symlink(`${home}/scratch`, `${home}/link`);
  for (const path of [`${home}/corpus.db`, ...old]) yield* fs.writeFileString(path, path);
  const kept = Effect.filter(old, (path) => fs.exists(path));
  return { fs, home, scratch, old, kept };
});

test('the old scratch copy, given as the corpus, is refused with nothing deleted', () =>
  Effect.gen(function* () {
    const { home, scratch, old, kept } = yield* files();
    const path = yield* Path.Path;
    for (const given of [scratch, `${home}/link/egw.db`, path.relative(path.resolve(), scratch)]) {
      const refused = yield* Effect.flip(clearOldCopy(given, scratch));
      expect(refused.message).toBe(
        `${given} is the check's own scratch copy, which it deletes and copies anew: give it another database`,
      );
      expect(yield* kept).toEqual(old);
    }
  }));

test('the old scratch copy makes way for another database, which stays', () =>
  Effect.gen(function* () {
    const { fs, home, scratch, kept } = yield* files();
    const corpus = `${home}/corpus.db`;
    yield* clearOldCopy(corpus, scratch);
    expect(yield* kept).toEqual([]);
    expect(yield* fs.exists(corpus)).toBe(true);
  }));
