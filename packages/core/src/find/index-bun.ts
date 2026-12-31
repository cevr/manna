import type { FileSystem } from 'effect';
import { Config, Effect, Layer, Option, Path } from 'effect';
import { pioneerBook } from '../pioneer-line/index.js';
import { loadFindEncoder, queryVector } from './encoder-transformers.js';
import { findIn } from './rank.js';
import {
  type FindBuildFailed,
  Find,
  missingIndex,
  staleIndex,
  type FindOptions,
} from './service.js';
import { readerOf } from './reader-bun.js';
import {
  openReadOnly,
  type FindPaths,
  type Stamp,
  changes,
  indexFiles,
  versesWanted,
  pioneerWanted,
  storedStamp,
  buildFind,
} from './build-bun.js';
export {
  TOKENIZER,
  buildPioneer,
  buildVerses,
  listMismatch,
  openReadOnly,
  sourceReaderStamp,
  type FindPaths,
} from './build-bun.js';
export {
  looseParagraphs,
  looseVerses,
  paragraphOf,
  printingsOf,
  quotedOf,
  refsOf,
  versesOf,
  writerIn,
} from './reader-bun.js';

/** The manna data directory (`BIBLE_DATA_DIR`, else `~/.bible`), the corpora in it, and the
 *  model (`BIBLE_MODEL_CACHE`, else `~/.bible/models`). */
export const findPaths = Effect.gen(function* () {
  const path = yield* Path.Path;
  const home = yield* Config.String('HOME');
  const dir = yield* Config.String('BIBLE_DATA_DIR').pipe(
    Config.withDefault(path.join(home, '.bible')),
  );
  const models = yield* Config.String('BIBLE_MODEL_CACHE').pipe(
    Config.withDefault(path.join(home, '.bible', 'models')),
  );
  return {
    dir,
    bible: path.join(dir, 'bible.db'),
    writings: path.join(dir, 'egw-paragraphs.db'),
    models,
  } satisfies FindPaths;
});

/** Opens the built verse and pioneer indexes read-only, failing when one is missing or was built
 *  from something that has changed; `manna find` and `manna ties` read through it. */
export const openIndexes = Effect.fn('Find.openIndexes')(function* (paths: FindPaths) {
  const files = indexFiles(paths.dir);
  const check = (file: string, wanted: Effect.Effect<Stamp, FindBuildFailed>) =>
    Effect.gen(function* () {
      const stored = yield* storedStamp(file);
      if (Option.isNone(stored)) return yield* missingIndex(file);
      const want = yield* Effect.catchTag(wanted, 'FindBuildFailed', (failed) =>
        staleIndex(file, [failed.message]),
      );
      const changed = changes(stored.value, want);
      if (changed.length > 0) return yield* staleIndex(file, changed);
    });
  yield* check(files.verses, versesWanted(paths));
  yield* check(files.pioneer, pioneerWanted(paths));
  return { verses: openReadOnly(files.verses), pioneer: openReadOnly(files.pioneer) };
});

/** Opens the built indexes, failing when one is missing or stale; the reader the search runs
 *  over. */
const openFind = (paths: FindPaths) =>
  Effect.map(openIndexes(paths), (indexes) => readerOf(indexes.verses, indexes.pioneer));

/** `Find` over the indexes under `paths.dir`, the model loaded once on first need. */
export const layerBunFind = (paths: FindPaths): Layer.Layer<Find, never, FileSystem.FileSystem> =>
  Layer.effect(
    Find,
    Effect.gen(function* () {
      const encoder = yield* Effect.cached(loadFindEncoder(paths.models));
      const services = yield* Effect.context<FileSystem.FileSystem>();
      const opened = yield* Effect.cached(Effect.provideContext(openFind(paths), services));
      return Find.of({
        search: Effect.fn('Find.search')(function* (query: string, options: FindOptions) {
          const reader = yield* opened;
          const encode = yield* encoder;
          const vector = yield* queryVector(encode, query);
          return findIn(reader, { query, vector, ...options }, pioneerBook);
        }),
        build: Effect.provideContext(buildFind(paths, encoder), services),
      });
    }),
  );
