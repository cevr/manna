/** The index over the whole corpus, in parts a search reads only as far as it reaches.
 *
 *  Each part is a whole index file (`vector-index.ts`). Reading and checking one takes longer the more
 *  paragraphs it holds, so a search of Ellen White's books never pays for the pioneers, nor a search of
 *  the writings for the dictionaries. */

import { Effect, FileSystem, Layer, Option, Stream } from 'effect';

import { bookMatchesFilter, type BookRow } from '../egw-db/book-database.js';
import { isApparatus, isBookType } from '../writings/corpus-class.js';
import { EGW_SCOPE_AUTHORS } from '../writings/corpus-scope.js';
import { vectorUnavailable } from './model.js';
import { SearchCorpusSources, type SearchSourcing } from './service.js';
import { vectorAccel } from './vector-accel.js';
import { loadVectorIndex } from './vector-artifact.js';
import { layerFileVectorIndexBytes } from './vector-bytes-fs.js';
import {
  FINGERPRINT_HEAD_BYTES,
  indexFingerprint,
  MODEL_FINGERPRINT,
  scanVectorIndex,
} from './vector-index.js';
import {
  VectorNeighbors,
  VectorNeighborsUnavailable,
  type NeighborScope,
} from './vector-neighbors.js';

/** The books of Ellen White and her Estate; everyone else's writings; and everyone else's dictionaries,
 *  indexes and Bibles. */
export const VECTOR_PARTS = ['white', 'library', 'reference'] as const;
export type VectorPart = (typeof VECTOR_PARTS)[number];

/** The part that holds a book's paragraphs. */
export const vectorPartOf = (book: {
  readonly author: string;
  readonly type: Option.Option<string>;
}): VectorPart => {
  if (EGW_SCOPE_AUTHORS.some((own) => own === book.author)) return 'white';
  const type = Option.filter(book.type, isBookType);
  if (isApparatus({ type, author: book.author })) return 'reference';
  return 'library';
};

/** Where a part is, beside the index of her books: `vectors.bvi`, `vectors.library.bvi`. */
export const vectorPartFile = (index: string, part: VectorPart): string => {
  if (part === 'white') return index;
  return `${index.replace(/\.bvi$/u, '')}.${part}.bvi`;
};

const indexAt = (file: string) =>
  loadVectorIndex.pipe(Effect.provide(layerFileVectorIndexBytes(file)));

/** Why no part here can be searched: none is there, or another model made them. */
const absenceOf = (models: readonly string[]) => {
  if (models.length === 0) return vectorUnavailable('absent');
  return vectorUnavailable('fingerprint');
};

/** The books a search may reach, by the part they are in; `None` when the corpus cannot list them, and
 *  then every part is read and the results' own filter holds the scope. */
const reachOf = (
  sourcing: SearchSourcing,
  scope: NeighborScope,
): Effect.Effect<Option.Option<ReadonlyMap<VectorPart, ReadonlySet<string>>>> => {
  if (sourcing._tag === 'not-wired') return Effect.succeedNone;
  const reached = (book: BookRow, part: VectorPart): boolean => {
    if (Option.isSome(scope.bookCode)) return book.book_code === scope.bookCode.value;
    const corpus = scope.corpus ?? 'all';
    return (
      (corpus === 'all' || (corpus === 'egw') === (part === 'white')) &&
      bookMatchesFilter(book, scope.filter)
    );
  };
  return Stream.runFold(
    sourcing.sources.paragraphs.getAllBooks,
    () => new Map<VectorPart, Set<string>>(),
    (reach: Map<VectorPart, Set<string>>, book) => {
      const part = vectorPartOf({
        author: book.book_author,
        type: Option.fromNullishOr(book.book_type),
      });
      if (reached(book, part))
        reach.set(part, (reach.get(part) ?? new Set<string>()).add(book.book_code));
      return reach;
    },
  ).pipe(
    Effect.map((reach) => Option.some<ReadonlyMap<VectorPart, ReadonlySet<string>>>(reach)),
    Effect.catchCause((cause) =>
      Effect.logWarning('search.vectorAllow.degraded').pipe(
        Effect.annotateLogs({ reason: String(cause) }),
        Effect.as(Option.none<ReadonlyMap<VectorPart, ReadonlySet<string>>>()),
      ),
    ),
  );
};

/** The parts beside `index` as this process's `VectorNeighbors`: each read once, by the first search
 *  that reaches one of its books. `warm` reads her books' part at once, for a host that stays up. */
export const layerVectorParts = (input: {
  readonly index: string;
  readonly warm: boolean;
}): Layer.Layer<VectorNeighbors, never, SearchCorpusSources | FileSystem.FileSystem> =>
  Layer.effect(
    VectorNeighbors,
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sourcing = yield* SearchCorpusSources;
      const modelOf = Effect.fn('Search.vectorPartModel')(
        function* (file: string) {
          const opened = yield* fs.open(file);
          const head = yield* opened.readAlloc(FINGERPRINT_HEAD_BYTES);
          return Option.flatMap(head, indexFingerprint);
        },
        Effect.scoped,
        Effect.orElseSucceed(() => Option.none<string>()),
      );
      const load = Effect.fn('Search.loadVectorPart')(function* (part: VectorPart) {
        const loaded = yield* Effect.provideService(
          indexAt(vectorPartFile(input.index, part)),
          FileSystem.FileSystem,
          fs,
        );
        if (loaded._tag === 'unavailable') {
          yield* Effect.logInfo('search.vectorIndex.refused').pipe(
            Effect.annotateLogs({ part, reason: loaded.absence.reason }),
          );
          return Option.none();
        }
        yield* Effect.logInfo('search.vectorIndex.resolved').pipe(
          Effect.annotateLogs({ part, vectors: loaded.index.count }),
        );
        return Option.some({ index: loaded.index, accel: yield* vectorAccel(loaded.index) });
      });
      const parts = {
        white: yield* Effect.cached(load('white')),
        library: yield* Effect.cached(load('library')),
        reference: yield* Effect.cached(load('reference')),
      };
      const models = yield* Effect.forEach(VECTOR_PARTS, (part) =>
        modelOf(vectorPartFile(input.index, part)),
      );
      const known = models.flatMap(Option.toArray);
      if (!known.includes(MODEL_FINGERPRINT))
        return VectorNeighbors.of({
          state: { _tag: 'unavailable', absence: absenceOf(known) },
          nearest: () => Effect.succeed({ ids: [], scanned: 0, engine: 'none' }),
        });
      if (input.warm) yield* parts.white;
      return VectorNeighbors.of({
        state: { _tag: 'ready', fingerprint: MODEL_FINGERPRINT, wholeCorpus: true },
        nearest: Effect.fn('Search.nearestInParts')(function* (vector, scope) {
          const reach = yield* reachOf(sourcing, scope);
          const reached = VECTOR_PARTS.filter((part) =>
            Option.match(reach, { onNone: () => true, onSome: (books) => books.has(part) }),
          );
          const scans = yield* Effect.forEach(reached, (part) =>
            Effect.map(
              parts[part],
              Option.map(({ index, accel }) => {
                const allow = Option.flatMap(reach, (books) =>
                  Option.fromNullishOr(books.get(part)),
                );
                const scan = scanVectorIndex(index, vector, {
                  topK: scope.topK,
                  ...Option.match(allow, {
                    onNone: () => ({}),
                    onSome: (codes) => ({ allow: codes }),
                  }),
                  ...Option.match(accel, {
                    onNone: () => ({}),
                    onSome: (ready) => ({ scoreRange: ready.scoreRange }),
                  }),
                });
                return {
                  ...scan,
                  engine: Option.match(accel, {
                    onNone: () => 'js',
                    onSome: (ready) => ready.kind,
                  }),
                };
              }),
            ),
          );
          const ran = scans.flatMap(Option.toArray);
          if (reached.length > 0 && ran.length === 0)
            return yield* VectorNeighborsUnavailable.make({
              engine: 'flat',
              reason: `no index of ${reached.join(', ')}`,
            });
          return {
            ids: ran
              .flatMap((scan) => scan.neighbors)
              .toSorted((a, b) => b.similarity - a.similarity)
              .slice(0, scope.topK)
              .map((neighbor) => neighbor.paragraphId),
            scanned: ran.reduce((sum, scan) => sum + scan.scanned, 0),
            engine: ran[0]?.engine ?? 'none',
          };
        }),
      });
    }),
  );
