/** The vector index's builder: which texts it embeds, in what order, and what is left when it stops. */

import { Database } from 'bun:sqlite';
import { BunServices } from '@effect/platform-bun';
import { describe, expect, it } from 'effect-bun-test';
import {
  Deferred,
  Effect,
  Exit,
  Fiber,
  FileSystem,
  Layer,
  Option,
  type Path,
  type Scope,
} from 'effect';

import { QueryEmbedder, QueryEmbedderUnavailable } from './embedder.js';
import { EGWParagraphDatabase } from '../egw-db/book-database.js';
import { nodesToText } from '../egw/ast.js';
import { NO_FILTER } from '../writings/corpus-class.js';
import type { CorpusScope } from '../writings/corpus-scope.js';
import {
  GOLDEN_PARAGRAPHS,
  goldenSearchSources,
  goldenVector,
  goldenVectorIndexBytes,
} from './golden-fixture.js';
import { SearchQuery } from './model.js';
import { SearchCorpusSources, SearchService } from './service.js';
import { MODEL_FINGERPRINT, parseVectorIndex, type VectorIndex } from './vector-index.js';
import { VectorNeighbors, type NeighborScope } from './vector-neighbors.js';
import { layerVectorParts, vectorPartFile, type VectorPart } from './vector-parts.js';
import { buildVectorIndex, type EmbedDocuments, type VectorPaths } from './vector-store-bun.js';

const AFTER_ADOPTION = '2099-01-01T00:00:00.000Z';

/** The rulings of the pioneer list the scratch corpus's books stand under. */
const LIST = [
  { id: 30, ruling: 'kept' },
  { id: 31, ruling: 'kept' },
] as const;

interface Text {
  readonly text: string;
  readonly updatedAt?: string;
}

const corpusAt = (file: string) => {
  const db = new Database(file, { create: true });
  db.run('PRAGMA synchronous = OFF');
  db.run(
    'CREATE TABLE books (book_id INTEGER PRIMARY KEY, book_code TEXT, book_title TEXT, book_author TEXT, book_type TEXT)',
  );
  db.run(
    'CREATE TABLE paragraphs (book_id INTEGER, ref_code TEXT, para_id TEXT, refcode_short TEXT, content_text TEXT, puborder INTEGER, updated_at TEXT, PRIMARY KEY (book_id, ref_code))',
  );
  return {
    put: db.transaction(
      (
        id: number,
        code: string,
        author: string,
        texts: readonly Text[],
        { from = 1, type = 'book' }: { readonly from?: number; readonly type?: string } = {},
      ) => {
        db.run('INSERT OR REPLACE INTO books VALUES (?, ?, ?, ?, ?)', [
          id,
          code,
          code,
          author,
          type,
        ]);
        db.run('DELETE FROM paragraphs WHERE book_id = ?', [id]);
        for (const [at, { text, updatedAt }] of texts.entries()) {
          const order = from + at;
          db.run('INSERT INTO paragraphs VALUES (?, ?, ?, ?, ?, ?, ?)', [
            id,
            `${code} ${order}`,
            `${code}-${order}`,
            `${code} ${order}`,
            text,
            order,
            updatedAt ?? '2026-01-01T00:00:00.000Z',
          ]);
        }
      },
    ),
    close: () => db.close(),
  };
};

const texts = (code: string, count: number): readonly Text[] =>
  Array.from({ length: count }, (_, at) => ({ text: `${code} paragraph ${at + 1}` }));

/** A scratch corpus of a kept book and a book of Ellen White's, its paths, and a build over it that
 *  records each batch it is asked to embed. */
const scratch = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'vector-store-' });
  const paths: VectorPaths = {
    writings: `${dir}/egw-paragraphs.db`,
    store: `${dir}/vectors.db`,
    index: `${dir}/vectors.bvi`,
  };
  const corpus = yield* Effect.acquireRelease(
    Effect.sync(() => corpusAt(paths.writings)),
    (opened) => Effect.sync(opened.close),
  );
  corpus.put(10, 'WHITE', 'Ellen Gould White', texts('WHITE', 40));
  corpus.put(30, 'KEPT', 'A Pioneer', texts('KEPT', 40));

  const embedding = (
    first: (batch: number) => Effect.Effect<unknown, QueryEmbedderUnavailable>,
  ) => {
    const batches: (readonly string[])[] = [];
    const embed: EmbedDocuments = (asked) =>
      Effect.gen(function* () {
        yield* first(batches.length);
        batches.push(asked);
        return asked.map(goldenVector);
      });
    return { batches, embed };
  };
  const run = (embed: EmbedDocuments, skipReference = false) =>
    buildVectorIndex({
      paths,
      skipReference,
      list: LIST,
      embedder: Effect.succeed(embed),
      progress: () => Effect.void,
    });
  const built = Effect.fn('built')(function* (skipReference: boolean) {
    const { batches, embed } = embedding(() => Effect.void);
    const report = yield* run(embed, skipReference);
    return { report, embedded: batches.flat() };
  });
  const indexOf = Effect.fn('indexOf')(function* (part: VectorPart) {
    const bytes = yield* fs.readFile(vectorPartFile(paths.index, part));
    const parsed = parseVectorIndex(Uint8Array.from(bytes).buffer);
    if (parsed._tag !== 'ok') return Option.none<VectorIndex>();
    return Option.some(parsed.index);
  });
  return { fs, paths, corpus, embedding, run, build: built(false), built, indexOf };
});

const heldIds = (index: Option.Option<VectorIndex>): readonly string[] =>
  Option.match(index, { onNone: () => [], onSome: (found) => found.manifest.paragraphIds });

/** The vector the index holds for one paragraph. */
const vectorOf = (index: Option.Option<VectorIndex>, id: string): readonly number[] =>
  Option.match(index, {
    onNone: () => [],
    onSome: ({ manifest, vectors }) => {
      const row = manifest.paragraphIds.indexOf(id);
      return [...vectors.subarray(row * 256, (row + 1) * 256)];
    },
  });

const live = <A, E>(effect: Effect.Effect<A, E, FileSystem.FileSystem | Path.Path | Scope.Scope>) =>
  effect.pipe(Effect.scoped, Effect.provide(BunServices.layer));

describe('the vector index covers the corpus, a text at a time', () => {
  it.effect('embeds the kept books first, and every paragraph has its own vector', () =>
    live(
      Effect.gen(function* () {
        const { build, indexOf } = yield* scratch;
        const { report, embedded } = yield* build;
        expect(embedded.slice(0, 40).every((text) => text.startsWith('KEPT '))).toBe(true);
        expect([embedded.length, report.paragraphs]).toEqual([80, 80]);
        const found = yield* indexOf('library');
        expect(vectorOf(found, 'KEPT:KEPT-7')).toEqual([...goldenVector('KEPT paragraph 7')]);
        expect(vectorOf(yield* indexOf('white'), 'WHITE:WHITE-40')).toEqual([
          ...goldenVector('WHITE paragraph 40'),
        ]);
      }),
    ),
  );

  it.effect('embeds a book added to the corpus alone, and nothing on the run after', () =>
    live(
      Effect.gen(function* () {
        const { corpus, build, indexOf } = yield* scratch;
        yield* build;
        corpus.put(31, 'NEW', 'A Pioneer', texts('NEW', 5));
        const added = yield* build;
        expect(added.embedded.toSorted()).toEqual(texts('NEW', 5).map(({ text }) => text));
        expect(heldIds(yield* indexOf('library'))).toHaveLength(45);
        const again = yield* build;
        expect([again.embedded.length, again.report.written]).toEqual([0, false]);
      }),
    ),
  );

  it.effect('embeds a changed paragraph alone, and drops one the corpus no longer has', () =>
    live(
      Effect.gen(function* () {
        const { corpus, build, indexOf } = yield* scratch;
        yield* build;
        corpus.put(30, 'KEPT', 'A Pioneer', [
          { text: 'KEPT paragraph 1, corrected' },
          ...texts('KEPT', 39).slice(1),
        ]);
        const { embedded } = yield* build;
        expect(embedded).toEqual(['KEPT paragraph 1, corrected']);
        const found = yield* indexOf('library');
        expect(heldIds(found)).not.toContain('KEPT:KEPT-40');
        expect(vectorOf(found, 'KEPT:KEPT-1')).toEqual([
          ...goldenVector('KEPT paragraph 1, corrected'),
        ]);
      }),
    ),
  );

  it.effect('embeds a text once, whatever books it stands in', () =>
    live(
      Effect.gen(function* () {
        const { corpus, build, indexOf } = yield* scratch;
        corpus.put(31, 'NEW', 'A Pioneer', texts('KEPT', 3));
        const { embedded } = yield* build;
        expect(embedded).toHaveLength(80);
        expect(heldIds(yield* indexOf('library'))).toContain('NEW:NEW-3');
      }),
    ),
  );
});

describe('a build that stops goes on where it stopped', () => {
  it.effect('embeds only the rest after the model fails midway', () =>
    live(
      Effect.gen(function* () {
        const { embedding, run, build } = yield* scratch;
        const dying = embedding((batch) =>
          Effect.when(
            Effect.fail(QueryEmbedderUnavailable.make({ adapter: 'stub', reason: 'killed' })),
            Effect.sync(() => batch >= 2),
          ),
        );
        expect(Exit.isFailure(yield* Effect.exit(run(dying.embed)))).toBe(true);
        const first = dying.batches.flat();
        const { embedded } = yield* build;
        expect(first.length).toBeGreaterThan(0);
        expect(new Set([...first, ...embedded]).size).toBe(80);
        expect(first.length + embedded.length).toBe(80);
      }),
    ),
  );

  it.effect('writes the index over what it has when it is told to stop', () =>
    live(
      Effect.gen(function* () {
        const { embedding, run, indexOf } = yield* scratch;
        const reached = yield* Deferred.make<boolean>();
        const waiting = embedding((batch) =>
          Effect.when(
            Effect.andThen(Deferred.succeed(reached, true), Effect.never),
            Effect.sync(() => batch >= 1),
          ),
        );
        const fiber = yield* Effect.forkChild(run(waiting.embed));
        yield* Deferred.await(reached);
        yield* Fiber.interrupt(fiber);
        expect(heldIds(yield* indexOf('library'))).toHaveLength(waiting.batches.flat().length);
      }),
    ),
  );
});

describe('the reference works can wait for another run', () => {
  it.effect('leaves only their new texts out, and embeds just those when run again', () =>
    live(
      Effect.gen(function* () {
        const { corpus, build, built, indexOf } = yield* scratch;
        corpus.put(40, 'DICT', 'A Lexicographer', texts('DICT', 6), { type: 'dictionary' });
        const first = yield* built(true);
        expect(first.embedded).toHaveLength(80);
        expect(first.embedded.some((text) => text.startsWith('DICT'))).toBe(false);
        const rest = yield* build;
        expect(rest.embedded.toSorted()).toEqual(texts('DICT', 6).map(({ text }) => text));
        expect(heldIds(yield* indexOf('reference'))).toHaveLength(6);
      }),
    ),
  );
});

describe('the index already installed', () => {
  it.effect('gives its vectors to the first build, but for a paragraph changed since', () =>
    live(
      Effect.gen(function* () {
        const { fs, paths, corpus, build } = yield* scratch;
        yield* build;
        yield* fs.remove(paths.store);
        corpus.put(10, 'WHITE', 'Ellen Gould White', [
          { text: 'WHITE paragraph 1, corrected', updatedAt: AFTER_ADOPTION },
          ...texts('WHITE', 40).slice(1),
        ]);
        const { report, embedded } = yield* build;
        expect(report.adopted).toBe(79);
        expect(embedded).toEqual(['WHITE paragraph 1, corrected']);
      }),
    ),
  );
});

const meaning = (meant: string) =>
  Layer.succeed(
    QueryEmbedder,
    QueryEmbedder.of({
      fingerprint: MODEL_FINGERPRINT,
      embedQuery: () => Effect.succeed(goldenVector(meant)),
      embedDocument: (text) => Effect.succeed(goldenVector(text)),
    }),
  );

const asks = (text: string, scope: CorpusScope) =>
  SearchQuery.make({
    text,
    scope: Option.some(scope),
    bookCode: Option.none(),
    limit: Option.none(),
  });

const idsFound = (
  query: SearchQuery,
  search: Layer.Layer<SearchService, never, FileSystem.FileSystem>,
) =>
  Effect.flatMap(SearchService, (service) => service.query(query)).pipe(
    Effect.map((found) => found.paragraphs.map((hit) => hit.paragraphId)),
    Effect.provide(search),
  );

/** What each search in turn read of the index, by `read`, and what it found nearest. */
const nearestEach = (
  searches: readonly Omit<NeighborScope, 'topK'>[],
  read: string[],
  neighbors: Layer.Layer<VectorNeighbors>,
) =>
  Effect.gen(function* () {
    const { nearest } = yield* VectorNeighbors;
    const start = read.splice(0);
    const answers = yield* Effect.forEach(searches, (search) =>
      Effect.map(
        nearest(goldenVector('DICT paragraph 4'), { ...search, topK: 1 }),
        ({ ids, scanned }) => ({ read: read.splice(0), ids, scanned }),
      ),
    );
    return { start, answers };
  }).pipe(Effect.provide(neighbors));

const stateOf = (neighbors: Layer.Layer<VectorNeighbors, never, FileSystem.FileSystem>) =>
  VectorNeighbors.pipe(
    Effect.map((found) => found.state),
    Effect.provide(neighbors),
  );

describe('find by meaning over the built index', () => {
  const QUERY = 'tamid meant heathen worship abolished';
  const MEANT = 'The daily as the pioneers used the word denotes the paganism of Rome.';

  const asked = (scope: CorpusScope) =>
    live(
      Effect.gen(function* () {
        const { paths, corpus, build } = yield* scratch;
        corpus.put(
          3,
          'DAR',
          'Uriah Smith',
          GOLDEN_PARAGRAPHS.filter((row) => row.bookCode === 'DAR').map((row) => ({
            text: nodesToText(row.nodes),
          })),
          { from: 8 },
        );
        yield* build;
        const search = SearchService.layer.pipe(
          Layer.provide(layerVectorParts({ index: paths.index, warm: false })),
          Layer.provide(goldenSearchSources),
          Layer.provide(meaning(MEANT)),
        );
        return yield* idsFound(asks(QUERY, scope), search);
      }),
    );

  it.effect('returns a kept book’s paragraph for a question that shares no word with it', () =>
    Effect.gen(function* () {
      expect((yield* asked('pioneer'))[0]).toBe('DAR:DAR-9');
    }),
  );

  it.effect('leaves it out of a search of Ellen White’s books', () =>
    Effect.gen(function* () {
      expect(yield* asked('egw')).not.toContain('DAR:DAR-9');
    }),
  );
});

describe('a search reads only the parts of the index it reaches', () => {
  const book = (book_id: number, book_code: string, book_author: string, book_type = 'book') => ({
    book_id,
    book_code,
    book_title: book_code,
    book_author,
    book_type,
    paragraph_count: 6,
    created_at: '',
  });
  const sources = Layer.unwrap(
    Effect.map(EGWParagraphDatabase, (paragraphs) => SearchCorpusSources.wired({ paragraphs })),
  ).pipe(
    Layer.provide(
      EGWParagraphDatabase.Test({
        books: [
          book(10, 'WHITE', 'Ellen Gould White'),
          book(30, 'KEPT', 'A Pioneer'),
          book(40, 'DICT', 'A Lexicographer', 'dictionary'),
        ],
        paragraphs: [],
      }),
    ),
  );

  const reads = (searches: readonly Omit<NeighborScope, 'topK'>[], warm = false) =>
    live(
      Effect.gen(function* () {
        const { fs, paths, corpus, build } = yield* scratch;
        corpus.put(40, 'DICT', 'A Lexicographer', texts('DICT', 6), { type: 'dictionary' });
        yield* build;
        const read: string[] = [];
        const watched = Layer.succeed(FileSystem.FileSystem, {
          ...fs,
          readFile: (file) => {
            read.push(file.slice(file.lastIndexOf('/') + 1));
            return fs.readFile(file);
          },
        });
        const neighbors = layerVectorParts({ index: paths.index, warm }).pipe(
          Layer.provide(sources),
          Layer.provide(watched),
        );
        return yield* nearestEach(searches, read, neighbors);
      }),
    );
  const writings = {
    bookCode: Option.none(),
    filter: { ...NO_FILTER, excludeApparatus: true },
  } as const;

  it.effect('her books alone by default, once, and the pioneers’ alone when they are asked', () =>
    Effect.gen(function* () {
      const { start, answers } = yield* reads([
        { ...writings, corpus: 'egw' },
        { ...writings, corpus: 'egw' },
        { ...writings, corpus: 'pioneer' },
        { ...writings, corpus: 'all' },
      ]);
      expect(start).toEqual([]);
      expect(answers.map((answer) => [answer.read, answer.scanned])).toEqual([
        [['vectors.bvi'], 40],
        [[], 40],
        [['vectors.library.bvi'], 40],
        [[], 80],
      ]);
    }),
  );

  it.effect('the reference works only when a search takes them in', () =>
    Effect.gen(function* () {
      const { answers } = yield* reads([
        { bookCode: Option.some('DICT'), filter: writings.filter, corpus: 'all' },
        { bookCode: Option.none(), filter: NO_FILTER, corpus: 'all' },
      ]);
      expect(answers).toEqual([
        { read: ['vectors.reference.bvi'], ids: ['DICT:DICT-4'], scanned: 6 },
        { read: ['vectors.bvi', 'vectors.library.bvi'], ids: ['DICT:DICT-4'], scanned: 86 },
      ]);
    }),
  );

  it.effect('her books before the first search in a host that stays up', () =>
    Effect.gen(function* () {
      const { start, answers } = yield* reads([{ ...writings, corpus: 'egw' }], true);
      expect([start, answers[0]?.read]).toEqual([['vectors.bvi'], []]);
    }),
  );

  it.effect('and refuses one another model made without reading it whole', () =>
    live(
      Effect.gen(function* () {
        const { fs, paths } = yield* scratch;
        yield* fs.writeFile(
          paths.index,
          new Uint8Array(goldenVectorIndexBytes('some-other-model/512d')),
        );
        const state = yield* stateOf(
          layerVectorParts({ index: paths.index, warm: true }).pipe(Layer.provide(sources)),
        );
        expect(state).toMatchObject({ _tag: 'unavailable', absence: { reason: 'fingerprint' } });
      }),
    ),
  );
});
