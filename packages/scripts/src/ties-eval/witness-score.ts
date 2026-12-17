import { EGWParagraphDatabase } from '@manna/core/egw-db';
import * as EGWDbBun from '@manna/core/egw-db/bun';
import {
  fuse,
  layerFileVectorIndexBytes,
  loadVectorIndex,
  MODEL_FINGERPRINT,
  QueryEmbedder,
  QueryEmbedderUnavailable,
  ResolvedVectorIndex,
  scanVectorIndex,
  SearchCorpusSources,
  SearchQuery,
  SearchService,
  VectorIndexBytes,
} from '@manna/core/search';
import { EGW_SCOPE_AUTHORS } from '@manna/core/writings';
import type { Database } from 'bun:sqlite';
import { Clock, Effect, Layer, Option } from 'effect';

import { anyOf, contentWords } from '@manna/core/find';

/** How deep the witness test looks. */
export const WITNESS_DEPTH = 20;

/** A paragraph id without the book code the vector index qualifies it by (`DA:130.3740`). */
export const bareId = (id: string): string => id.slice(id.indexOf(':') + 1);

/** Paragraph ids a witness leg returned for one query, and how long it took. */
export interface Answer {
  readonly ids: readonly string[];
  readonly ms: number;
}

const sourcesOf = (egw: string) =>
  Layer.effect(
    SearchCorpusSources,
    Effect.gen(function* () {
      const paragraphs = yield* EGWParagraphDatabase;
      return SearchCorpusSources.of({ _tag: 'wired', sources: { paragraphs } });
    }),
  ).pipe(Layer.provide(EGWDbBun.layerBun(egw)), Layer.orDie);

const textOnly = Layer.succeed(
  QueryEmbedder,
  QueryEmbedder.of({
    fingerprint: MODEL_FINGERPRINT,
    embedQuery: () =>
      Effect.fail(QueryEmbedderUnavailable.make({ adapter: 'none', reason: 'text-only leg' })),
    embedDocument: () =>
      Effect.fail(QueryEmbedderUnavailable.make({ adapter: 'none', reason: 'text-only leg' })),
  }),
);

const timed = <A, E, R>(effect: Effect.Effect<A, E, R>) =>
  Effect.gen(function* () {
    const started = yield* Clock.currentTimeNanos;
    const value = yield* effect;
    const ms = Number((yield* Clock.currentTimeNanos) - started) / 1e6;
    return [value, ms] as const;
  });

/** The Ellen White search as `manna egw search` answers it, over clones of the corpus and its
 *  index: hybrid (the repo's fusion), text alone (its FTS), and the vector scan alone. */
export const witnessLegs = Effect.fn('tiesEval.witnessLegs')(function* (input: {
  readonly egw: string;
  /** The writable clone the search service opens. */
  readonly search: string;
  readonly index: string;
  readonly queries: readonly string[];
  readonly db: Database;
}) {
  const embedder = yield* QueryEmbedder;
  const loaded = yield* loadVectorIndex.pipe(
    // oxlint-disable-next-line effect/noInlineProvide -- the clone's bytes are read once, here, for both the scan and the service
    Effect.provide(layerFileVectorIndexBytes(input.index)),
  );
  if (loaded._tag !== 'index') return Option.none();
  const vectorLayer = Layer.merge(ResolvedVectorIndex.layerOf(loaded), VectorIndexBytes.None);
  const service = (embedder: Layer.Layer<QueryEmbedder>) =>
    SearchService.Live.pipe(
      Layer.provide(sourcesOf(input.search)),
      Layer.provide(vectorLayer),
      Layer.provide(embedder),
    );
  const ask = (query: string) =>
    Effect.flatMap(Effect.service(SearchService), (search) =>
      timed(
        search.query(
          SearchQuery.make({
            text: query,
            scope: Option.none(),
            bookCode: Option.none(),
            limit: Option.some(WITNESS_DEPTH),
          }),
        ),
      ),
    ).pipe(
      Effect.map(([result, ms]): Answer => ({
        ids: result.paragraphs.map((hit) => bareId(hit.paragraphId)),
        ms,
      })),
    );
  const hybrid = yield* Effect.forEach(input.queries, ask).pipe(
    // oxlint-disable-next-line effect/noInlineProvide -- the hybrid and text-only searches are two services in one run
    Effect.provide(service(Layer.succeed(QueryEmbedder, embedder))),
  );
  const text = yield* Effect.forEach(input.queries, ask).pipe(
    // oxlint-disable-next-line effect/noInlineProvide -- the hybrid and text-only searches are two services in one run
    Effect.provide(service(textOnly)),
  );
  const vector = yield* Effect.forEach(input.queries, (query) =>
    timed(
      Effect.map(embedder.embedQuery(query), (vector) =>
        scanVectorIndex(loaded.index, vector, { topK: WITNESS_DEPTH }).neighbors.map((n) =>
          bareId(n.paragraphId),
        ),
      ),
    ).pipe(
      Effect.map(([ids, ms]): Answer => ({ ids, ms })),
      Effect.orElseSucceed((): Answer => ({ ids: [], ms: 0 })),
    ),
  );
  const marks = EGW_SCOPE_AUTHORS.map(() => '?').join(', ');
  const statement = input.db.prepare<{ readonly id: string }, string[]>(
    `SELECT p.para_id AS id FROM paragraphs_fts f
     JOIN paragraphs p ON p.rowid = f.rowid JOIN books b ON b.book_id = p.book_id
     WHERE paragraphs_fts MATCH ? AND b.book_author IN (${marks}) AND p.para_id IS NOT NULL
     ORDER BY bm25(paragraphs_fts) LIMIT ${WITNESS_DEPTH}`,
  );
  const loose = yield* Effect.forEach(input.queries, (query) =>
    timed(
      Effect.sync(() => {
        const match = anyOf(contentWords(query));
        if (match === '') return [];
        return statement.all(match, ...EGW_SCOPE_AUTHORS).map((row) => row.id);
      }),
    ).pipe(Effect.map(([ids, ms]): Answer => ({ ids, ms }))),
  );
  const looseVector = loose.map((answer, at): Answer => ({
    ids: fuse([
      { ids: answer.ids, weight: 1 },
      { ids: vector[at]?.ids ?? [], weight: 1 },
    ]).map((hit) => hit.id),
    ms: answer.ms + (vector[at]?.ms ?? 0),
  }));
  return Option.some({ hybrid, text, vector, loose, looseVector });
});
