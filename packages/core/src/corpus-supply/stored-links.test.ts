import { BunCrypto } from '@effect/platform-bun';
import * as SqliteBun from '@effect/sql-sqlite-bun/SqliteClient';
import { Effect, Layer, Option, Schema, Stream } from 'effect';
import * as SqlClient from 'effect/sql/SqlClient';
import { describe, expect, it } from 'effect-bun-test';

import { EGWParagraphDatabase } from '../egw-db/book-database.js';
import { KJV_BOOK_ID } from '../egw-db/kjv-text.js';
import { Node } from '../egw/ast.js';
import { EGWApiClient } from '../egw/client.js';
import type { Book, Paragraph, TocItem } from '../egw/schemas.js';
import { publicationId } from '../writings/model.js';
import fixture from './fixtures/verse-only-links.json';
import { CorpusSupplyInput, Target } from './model.js';
import { CorpusSupply } from './service.js';
import { layerEgwWritingsAssetSource } from './writings-egw-source.js';

const wireNull = Option.getOrNull(Option.none<never>());
const decodeNodes = Schema.decodeUnknownSync(Schema.Array(Node));

const bookOf = (id: number, code: string): Book => ({
  book_id: id,
  code,
  lang: 'en',
  type: 'book',
  title: code,
  author: 'Nobody',
  npages: 1,
  pub_year: '1890',
  folder_id: 1,
  cover: {},
  files: {},
  permission_required: 'public',
  sort: 1,
  is_audiobook: false,
  nelements: 1,
});

const paragraphOf = (refcode: string, nodes: Paragraph['nodes'], at: number): Paragraph => ({
  para_id: Option.some(refcode),
  refcode_short: Option.some(refcode),
  refcode_long: wireNull,
  element_type: 'p',
  element_subtype: wireNull,
  nodes,
  puborder: at + 1,
});

const CITING = bookOf(1391, 'GTI');
const KJV = bookOf(KJV_BOOK_ID, 'KJV');
const citing = fixture.paragraphs.map(({ refcode, nodes }, at) =>
  paragraphOf(refcode, decodeNodes(nodes), at),
);
const kjv = fixture.kjv.map(({ refcode, text }, at) =>
  paragraphOf(refcode, [{ _tag: 'Text', text }], at),
);

const toc: TocItem = {
  para_id: Option.some('chapter-1'),
  level: 1,
  refcode_short: Option.some('1'),
  puborder: 1,
};

/** The library, holding the citing book and the KJV. */
const library = Layer.succeed(
  EGWApiClient,
  EGWApiClient.of({
    getLanguages: Effect.succeed([]),
    getFoldersByLanguage: () => Effect.succeed([]),
    getBooksByFolder: () => Effect.succeed([]),
    getBooks: () => Stream.fromIterable([CITING, KJV]),
    getBook: (id) => Effect.succeed([CITING, KJV].find((book) => book.book_id === id) ?? CITING),
    getBookToc: () => Effect.succeed([toc]),
    getChapterContent: (id) => {
      if (id === KJV_BOOK_ID) return Effect.succeed(kjv);
      return Effect.succeed(citing);
    },
    downloadBook: () => Effect.succeed(new ArrayBuffer(0)),
    search: () =>
      Effect.succeed({ next: wireNull, previous: wireNull, total: 0, count: 0, results: [] }),
    getSuggestions: () => Effect.succeed([]),
    getBookCoverUrl: () => Effect.succeed('https://example.test/cover'),
    getMirrors: Effect.succeed([]),
  }),
);

/** The supply over a new database, with the database itself. */
const corpus = () =>
  CorpusSupply.layer.pipe(
    Layer.provide(layerEgwWritingsAssetSource),
    Layer.provide(library),
    Layer.provideMerge(EGWParagraphDatabase.layerCore),
    Layer.provideMerge(SqliteBun.layer({ filename: ':memory:' })),
    Layer.provideMerge(BunCrypto.layer),
    Layer.fresh,
  );

const download = Effect.fn('download')(function* (book: Book) {
  const supply = yield* CorpusSupply;
  yield* supply.ensure(
    CorpusSupplyInput.make({
      target: Target.writings([publicationId(book.book_id)]),
      refresh: true,
    }),
  );
});

/** Each paragraph's stored links, "book.chapter:verse". */
const storedLinks = Effect.gen(function* () {
  const sql = yield* SqlClient.SqlClient;
  const rows = yield* sql<{ readonly refcode: string; readonly link: string }>`
    SELECT p.refcode_short AS refcode,
      r.bible_book || '.' || r.bible_chapter || ':' || coalesce(r.bible_verse, '*') AS link
    FROM paragraph_bible_refs r
    JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
    WHERE r.para_book_id = ${CITING.book_id}
    ORDER BY p.puborder, r.bible_book, r.bible_chapter, r.bible_verse
  `;
  return (refcode: string) => rows.filter((row) => row.refcode === refcode).map((row) => row.link);
});
const everyParagraph = fixture.paragraphs.map(({ refcode }) => refcode);

/** The verses the round-2 check found a reading without the KJV adds wrongly. */
const WRONG: readonly (readonly [string, string])[] = [
  ['GTI 107.1', '51.1:10'],
  ['GTI 28.1', '19.62:7'],
  ['SOSL 27.3', '58.10:16'],
  ['WOR 126.4', '43.3:4'],
  ['WOR 39.1', '43.1:16'],
];
/** Verses these paragraphs name in lists the text beside them does not contradict. */
const RIGHT: readonly (readonly [string, string])[] = [
  ['KPC 31.5', '58.9:12'],
  ['SDSNA 23.2', '40.5:43'],
];

describe('the links a download and a relink store', () => {
  it.effect('are the same rows, held to the KJV the database has', () =>
    Effect.gen(function* () {
      const db = yield* EGWParagraphDatabase;
      yield* download(KJV);
      yield* download(CITING);
      const downloaded = yield* storedLinks;

      const report = yield* db.relinkBibleRefs(['GTI']);
      const relinked = yield* storedLinks;

      expect(downloaded('GTI 107.1')).toEqual(['43.3:18', '51.1:9']);
      expect(everyParagraph.map(relinked)).toEqual(everyParagraph.map(downloaded));
      for (const [refcode, link] of RIGHT) expect(downloaded(refcode)).toContain(link);
      expect(report.waiting).toBe(0);
    }).pipe(Effect.provide(corpus())),
  );

  it.effect('are the same with no KJV, which leaves the verses it would judge waiting', () =>
    Effect.gen(function* () {
      const db = yield* EGWParagraphDatabase;
      yield* download(CITING);
      const downloaded = yield* storedLinks;
      const waiting = yield* db.linksWaiting;

      const report = yield* db.relinkBibleRefs(['GTI']);
      const relinked = yield* storedLinks;

      expect(everyParagraph.map(relinked)).toEqual(everyParagraph.map(downloaded));
      for (const [refcode, link] of [...WRONG, ...RIGHT])
        expect(downloaded(refcode)).not.toContain(link);
      expect(downloaded('LIFIN 36.2')).toContain('27.2:8');
      expect([waiting, report.waiting]).toEqual([7, 7]);
    }).pipe(Effect.provide(corpus())),
  );

  it.effect('gain the waiting verses from a relink once the KJV is downloaded', () =>
    Effect.gen(function* () {
      const db = yield* EGWParagraphDatabase;
      yield* download(CITING);
      yield* download(KJV);

      const report = yield* db.relinkBibleRefs(['GTI']);
      const relinked = yield* storedLinks;

      for (const [refcode, link] of WRONG) expect(relinked(refcode)).not.toContain(link);
      for (const [refcode, link] of RIGHT) expect(relinked(refcode)).toContain(link);
      expect(report.waiting).toBe(0);
    }).pipe(Effect.provide(corpus())),
  );
});
