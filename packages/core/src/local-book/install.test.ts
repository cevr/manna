import { test as plainTest } from 'bun:test';

import { BunCrypto, BunServices } from '@effect/platform-bun';
import * as SqliteBun from '@effect/sql-sqlite-bun/SqliteClient';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Layer, Option, Path, Result, Schema, Stream } from 'effect';
import * as SqlClient from 'effect/sql/SqlClient';

import { planEgwSync, reportEgwSync } from '../corpus-supply/egw-sync.js';
import { Node } from '../egw/ast.js';
import { EGWApiClient } from '../egw/client.js';
import type { Book as EGWBook } from '../egw/schemas.js';
import { EGWParagraphDatabase } from '../egw-db/book-database.js';
import { readLocalBook, type LocalBook, type LocalParagraph } from './format.js';
import platformRefs from './fixtures/platform-scripture-refs.json';
import { noBible } from '../bible/quoted.js';
import { addLocalBook, removeLocalBook } from './install.js';
import { planLocalBook } from './plan.js';

/** The id a book of this code is stored under. */
const localBookId = (code: string): number =>
  planLocalBook({ meta: { ...generatedBook(1).meta, code }, paragraphs: [] }, noBible).bookId;

const refTitles = (nodes: readonly Node[]): readonly string[] =>
  nodes.flatMap((node) => {
    if (node._tag === 'ScriptureRef') return [node.title];
    return [];
  });

const database = () =>
  Layer.fresh(
    EGWParagraphDatabase.layerCore.pipe(
      Layer.provideMerge(SqliteBun.layer({ filename: ':memory:' })),
      Layer.provideMerge(BunCrypto.layer),
    ),
  );

const test = it.scopedLive.layer(BunServices.layer);

const encodeDump = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
const decodeNodes = Schema.decodeUnknownSync(Schema.fromJsonString(Schema.Array(Node)));

/** The book, paragraph and link tables, every column, in key order. */
const dump = Effect.fn('dump')(function* () {
  const sql = yield* SqlClient.SqlClient;
  const books = yield* sql`SELECT * FROM books ORDER BY book_id`;
  const paragraphs = yield* sql`SELECT * FROM paragraphs ORDER BY book_id, ref_code`;
  const links = yield* sql`SELECT * FROM paragraph_bible_refs ORDER BY 1, 2, 3, 4, 5`;
  return encodeDump({ books, paragraphs, links });
});

/** A platform book as the sync leaves one: code PLAT, id 1286. */
const seedPlatformBook = Effect.fn('seedPlatformBook')(function* () {
  const sql = yield* SqlClient.SqlClient;
  yield* sql`INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at)
    VALUES (1286, 'PLAT', 'A Platform Book', 'Someone', 1, '2026-01-01T00:00:00.000Z')`;
  yield* sql`INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text,
      puborder, element_type, page_number, paragraph_number, is_chapter_heading, created_at, updated_at)
    VALUES (1286, '1286.5', '1286.5', 'PLAT 3.1', '[{"_tag":"Text","text":"Seventh day"}]', 'Seventh day',
      1, 'p', 3, 1, 0, '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z')`;
});

/** A seeded generator of small books, so each run tries the same cases. */
const random = (seed: number) => {
  let state = seed >>> 0;
  return (below: number): number => {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
    return state % below;
  };
};

const PHRASES = [
  'Search the scriptures.',
  'For God so loved the world. John 3:16.',
  'Verse 17 says more.',
  'Rev. 14:6-12; 22:14 close the book.',
  'In 1844 the time ended.',
  'Ps. 119:105, 130.',
];
const KINDS: readonly LocalParagraph['kind'][] = [
  'paragraph',
  'question',
  'answer',
  'note',
  'table',
  'heading',
];

const generatedBook = (seed: number): LocalBook => {
  const next = random(seed);
  let page = 1 + next(5);
  const paragraphs: LocalParagraph[] = [
    { page, kind: 'heading', level: 1, text: `Book ${String(seed)}` },
  ];
  for (let index = 0; index < 1 + next(12); index += 1) {
    page += next(2);
    const kind = KINDS[next(KINDS.length)] ?? 'paragraph';
    const text = [PHRASES[next(PHRASES.length)], PHRASES[next(PHRASES.length)]].join(' ');
    paragraphs.push({ page, kind, text });
  }
  return {
    meta: {
      code: `GEN${String(seed)}`,
      title: `Generated ${String(seed)}`,
      author: 'Generator',
      year: 1850 + next(50),
      publisher: 'Seeded Press',
      shelf: 'pioneer-library',
      source: { url: `https://example.org/${String(seed)}.pdf`, sha256: 'a'.repeat(64) },
    },
    paragraphs,
  };
};

const tractFolder = Effect.map(Path.Path, (path) =>
  path.join(import.meta.dir, 'fixtures', 'tract'),
);

const libraryBook: EGWBook = {
  book_id: 1286,
  code: 'PLAT',
  lang: 'en',
  type: 'book',
  title: 'A Platform Book',
  author: 'Someone',
  npages: 1,
  pub_year: '1899',
  folder_id: 1,
  cover: {},
  files: {},
  permission_required: 'public',
  sort: 1,
  is_audiobook: false,
  nelements: 1,
};

/** The library as the sync sees it: one book, PLAT. */
const library = Layer.succeed(
  EGWApiClient,
  EGWApiClient.of({
    getLanguages: Effect.succeed([]),
    getFoldersByLanguage: () => Effect.succeed([]),
    getBooksByFolder: () => Effect.succeed([]),
    getBooks: () => Stream.fromIterable([libraryBook]),
    getBook: () => Effect.succeed(libraryBook),
    getBookToc: () => Effect.succeed([]),
    getChapterContent: () => Effect.succeed([]),
    downloadBook: () => Effect.succeed(new ArrayBuffer(0)),
    search: () =>
      Effect.succeed({
        next: Option.getOrNull(Option.none<string>()),
        previous: Option.getOrNull(Option.none<string>()),
        total: 0,
        count: 0,
        results: [],
      }),
    getSuggestions: () => Effect.succeed([]),
    getBookCoverUrl: () => Effect.succeed('https://example.test/cover'),
    getMirrors: Effect.succeed([]),
  }),
);

describe('local books', () => {
  test('the weekly sync plans no install of a local book, even on refresh, and counts it local-only', () =>
    Effect.gen(function* () {
      yield* seedPlatformBook();
      const added = yield* addLocalBook(generatedBook(3), { dryRun: false });
      const before = yield* dump();
      const plan = yield* planEgwSync({ lang: 'en', refresh: true, recheckLimit: 100 });
      const report = yield* reportEgwSync(plan, []);
      expect(plan.pending.map((book) => book.id)).toEqual([1286]);
      expect(plan.pending.some((book) => book.id === added.bookId)).toBe(false);
      expect(report.localOnly).toBe(1);
      expect(yield* dump()).toBe(before);
    }).pipe(Effect.provide(Layer.merge(database(), library))));

  plainTest(
    'links a relative citation only from its own paragraph, and reports the rest unlinked',
    () => {
      const plan = planLocalBook(
        {
          meta: generatedBook(1).meta,
          paragraphs: [
            { page: 1, kind: 'answer', text: '“Of brass.” Dan. 2:39.' },
            {
              page: 1,
              kind: 'note',
              text: 'As in “all faint because of you.” Joshua 2:9. Verse 10.',
            },
            { page: 1, kind: 'note', text: 'And verse 11.' },
            { page: 1, kind: 'answer', text: '“Strong as iron.” Verse 40.' },
          ],
        },
        noBible,
      );
      expect(plan.rows.map((row) => refTitles(row.nodes))).toEqual([
        ['Daniel 2:39'],
        ['Joshua 2:9'],
        [],
        [],
      ]);
      expect(
        plan.unlinked.map((entry) => [entry.printed, Option.getOrElse(entry.candidate, () => '')]),
      ).toEqual([
        ['Verse 10', 'Joshua 2:10'],
        ['verse 11', ''],
        ['Verse 40', ''],
      ]);
    },
  );

  plainTest('links the citations in each row of a table, a line break between rows', () => {
    const plan = planLocalBook(
      {
        meta: generatedBook(1).meta,
        paragraphs: [
          {
            page: 1,
            kind: 'table',
            text: 'Kingdoms\nBabylon: Dan. 2:38\nRome: Dan. 2:40; Luke 2:1',
          },
        ],
      },
      noBible,
    );
    const [row] = plan.rows;
    expect(refTitles(row?.nodes ?? [])).toEqual(['Daniel 2:38', 'Daniel 2:40', 'Luke 2:1']);
    expect(row?.content_text).toBe('Kingdoms Babylon: Dan. 2:38 Rome: Dan. 2:40; Luke 2:1');
    expect([plan.citations, plan.ownLinks]).toEqual([3, 3]);
  });

  plainTest("reads a paragraph's relative citations from its place when it names one", () => {
    const paragraphs: readonly LocalParagraph[] = [
      { page: 1, kind: 'answer', text: '"Bread from heaven." Ex. 16:4. Compare Gen. 2:3.' },
      { page: 1, kind: 'answer', text: '"They found none." Verse 27.', place: 'Exodus 16' },
      { page: 1, kind: 'answer', text: '"He rested." Verse 2.' },
    ];
    const plan = planLocalBook({ meta: generatedBook(1).meta, paragraphs }, noBible);
    const titles = plan.rows.map((row) => refTitles(row.nodes));
    expect(titles).toEqual([['Exodus 16:4', 'Genesis 2:3'], ['Exodus 16:27'], []]);
    expect(plan.unlinked.map((entry) => entry.printed)).toEqual(['Verse 2']);
  });

  plainTest(
    'reads a relative citation named in placed from its place, after a citation of another chapter',
    () => {
      const paragraphs: readonly LocalParagraph[] = [
        {
          page: 1,
          kind: 'answer',
          text: 'The 1260 years. Rev. 13:5. Thus verse 35 brings us to 1798; see verse 3.',
          placed: [{ printed: 'verse 35', place: 'Daniel 11' }],
        },
      ];
      const plan = planLocalBook({ meta: generatedBook(1).meta, paragraphs }, noBible);
      const titles = plan.rows.map((row) => refTitles(row.nodes));
      expect(titles).toEqual([['Revelation 13:5', 'Daniel 11:35', 'Daniel 11:3']]);
      expect(plan.unread).toEqual([]);
    },
  );

  test('add then remove leaves the tables as they were; adding twice equals adding once', () =>
    Effect.gen(function* () {
      yield* seedPlatformBook();
      for (let seed = 1; seed <= 40; seed += 1) {
        const book = generatedBook(seed);
        const before = yield* dump();
        const first = yield* addLocalBook(book, { dryRun: false });
        const once = yield* dump();
        const second = yield* addLocalBook(book, { dryRun: false });
        expect([first.outcome, second.outcome]).toEqual(['added', 'unchanged']);
        expect(yield* dump()).toBe(once);
        expect(first.links).toBe(first.ownLinks);
        yield* removeLocalBook(book.meta.code);
        expect(yield* dump()).toBe(before);
      }
    }).pipe(Effect.provide(database())));

  test('refuses a code or id another book holds, and removes only a local book', () =>
    Effect.gen(function* () {
      yield* seedPlatformBook();
      const book = generatedBook(7);
      const before = yield* dump();
      const clash = { ...book, meta: { ...book.meta, code: 'plat' } };
      const refused = yield* Effect.result(addLocalBook(clash, { dryRun: false }));
      const removed = yield* Effect.result(removeLocalBook('PLAT'));
      const missing = yield* Effect.result(removeLocalBook('NONE'));
      expect([refused, removed, missing].map((result) => Result.isFailure(result))).toEqual([
        true,
        true,
        true,
      ]);
      expect(yield* dump()).toBe(before);
    }).pipe(Effect.provide(database())));

  test('a changed folder replaces that book only', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      const kept = generatedBook(11);
      const changing = generatedBook(12);
      yield* addLocalBook(kept, { dryRun: false });
      yield* addLocalBook(changing, { dryRun: false });
      const keptRows = () =>
        sql`SELECT * FROM paragraphs WHERE book_id = ${localBookId('GEN11')} ORDER BY ref_code`;
      const keptBefore = yield* keptRows();
      const changed = {
        ...changing,
        paragraphs: [
          ...changing.paragraphs,
          { page: 99, kind: 'note' as const, text: 'Added later. Gen. 1:1.' },
        ],
      };
      const replaced = yield* addLocalBook(changed, { dryRun: false });
      expect(replaced.outcome).toBe('replaced');
      expect(yield* keptRows()).toEqual(keptBefore);
      const last = yield* sql<{ refcode_short: string; content_text: string }>`
        SELECT refcode_short, content_text FROM paragraphs WHERE book_id = ${localBookId('GEN12')}
        ORDER BY puborder DESC LIMIT 1`;
      expect(last).toEqual([
        { refcode_short: 'GEN12 99.1', content_text: 'Added later. Gen. 1:1.' },
      ]);
    }).pipe(Effect.provide(database())));

  test("links each ScriptureRef to its first verse's paragraph in the KJV book, as platform nodes do", () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      yield* sql`INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at)
        VALUES (1965, 'KJV', 'King James Version', 'King James Ist', 1, '2026-01-01T00:00:00.000Z')`;
      yield* sql`INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text,
          puborder, element_type, page_number, paragraph_number, is_chapter_heading, created_at, updated_at)
        VALUES (1965, '1965.4', '1965.4', 'KJV — Genesis 1:1', '[]', 'In the beginning', 4, 'p', 1, 1, 0,
          '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z')`;
      const added = yield* addLocalBook(
        {
          meta: generatedBook(3).meta,
          paragraphs: [
            { page: 1, kind: 'answer', text: '“In the beginning.” Gen. 1:1. Compare John 1:1.' },
          ],
        },
        { dryRun: false },
      );
      const [row] = yield* sql<{
        nodes_json: string;
      }>`SELECT nodes_json FROM paragraphs WHERE book_id = ${added.bookId}`;
      const links = [
        ...(row?.nodes_json ?? '').matchAll(/"title":"([^"]+)","dataLink":"([^"]*)"/g),
      ].map((found) => [found[1], found[2]]);
      expect(links).toEqual([
        ['Genesis 1:1', '1965.4'],
        ['John 1:1', ''],
      ]);
    }).pipe(Effect.provide(database())));

  test('removing the last local book leaves no local_books table', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      const tables = sql<{ name: string }>`SELECT name FROM sqlite_master ORDER BY name`;
      const before = yield* tables;
      yield* addLocalBook(generatedBook(21), { dryRun: false });
      yield* addLocalBook(generatedBook(22), { dryRun: false });
      yield* removeLocalBook('GEN21');
      expect((yield* tables).map((row) => row.name)).toContain('local_books');
      yield* removeLocalBook('GEN22');
      expect(yield* tables).toEqual(before);
    }).pipe(Effect.provide(database())));

  test('a Roman chapter is stored in Arabic and counted by the dry run, a relative verse reads the chapter its quote is from, and an unanchored one is reported unlinked', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      for (const [order, ref, text] of [
        [
          1,
          'KJV — Genesis 1:9',
          '9 And God said, Let the waters under the heaven be gathered together',
        ],
        [2, 'KJV — Genesis 5:9', '9 And Enos lived ninety years, and begat Cainan:'],
      ] as const)
        yield* sql`INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text,
            puborder, element_type, page_number, paragraph_number, is_chapter_heading, created_at, updated_at)
          VALUES (1965, ${`1965.${String(order)}`}, ${`1965.${String(order)}`}, ${ref}, '[]', ${text}, ${order}, 'p', 1, 1, 0,
            '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z')`;
      const book: LocalBook = {
        meta: generatedBook(23).meta,
        paragraphs: [
          {
            page: 1,
            kind: 'paragraph',
            text: 'The sanctuary (Dan. viii. 13, 14; ix. 24) is cleansed.',
          },
          {
            page: 1,
            kind: 'paragraph',
            text: 'Gen. 1:1. “And Enos lived ninety years, and begat Cainan.” v. 9.',
          },
          { page: 2, kind: 'paragraph', text: 'As before, verse 3.' },
          { page: 2, kind: 'paragraph', text: 'Read Ps. xxiii. and rest.' },
        ],
      };
      const dry = yield* addLocalBook(book, { dryRun: true });
      expect(dry.converted).toBe(2);
      expect(dry.unlinked.map((entry) => entry.printed)).toEqual(['verse 3']);
      yield* addLocalBook(book, { dryRun: false });
      const rows = yield* sql<{ content_text: string; nodes_json: string }>`
        SELECT content_text, nodes_json FROM paragraphs WHERE book_id = ${dry.bookId} ORDER BY puborder`;
      expect(rows[0]?.content_text).toBe('The sanctuary (Daniel 8:13, 14; 9:24) is cleansed.');
      expect(rows.map((row) => refTitles(decodeNodes(row.nodes_json)))).toEqual([
        ['Daniel 8:13'],
        ['Genesis 1:1', 'Genesis 5:9'],
        [],
        ['Psalms 23:1'],
      ]);
      expect(rows[3]?.content_text).toBe('Read Psalm 23 and rest.');
    }).pipe(Effect.provide(database())));

  test('a dry run and a refused remove create no table', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      const tables = sql<{ name: string }>`SELECT name FROM sqlite_master ORDER BY name`;
      const before = yield* tables;
      const dry = yield* addLocalBook(generatedBook(7), { dryRun: true });
      expect(dry.outcome).toBe('dry-run');
      expect(Result.isFailure(yield* Effect.result(removeLocalBook('NOPE9')))).toBe(true);
      expect(yield* tables).toEqual(before);
    }).pipe(Effect.provide(database())));

  test('the report names each unread citation with its paragraph, dry run and add alike, and relink reads a whole chapter as counted', () =>
    Effect.gen(function* () {
      const book: LocalBook = {
        meta: generatedBook(9).meta,
        paragraphs: [
          { page: 1, kind: 'paragraph', text: 'Read Ps. 23 and Song of Sol. 2:4.' },
          { page: 1, kind: 'paragraph', text: 'The word speaks Unicornword 22:2 here.' },
        ],
      };
      const unread = [{ refCode: `${book.meta.code} 1.2`, printed: 'Unicornword 22:2' }];
      const dry = yield* addLocalBook(book, { dryRun: true });
      expect(dry.unread).toEqual(unread);
      const added = yield* addLocalBook(book, { dryRun: false });
      expect(added.unread).toEqual(unread);
      expect([added.citations, added.ownLinks, added.links]).toEqual([2, 2, 2]);
    }).pipe(Effect.provide(database())));

  test('a range into another chapter counts the one verse relink writes for it', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      const book: LocalBook = {
        meta: generatedBook(11).meta,
        paragraphs: [
          { page: 1, kind: 'paragraph', text: 'Read Dan. 11:40-12:3, and Gen. 1:31-2:1.' },
          { page: 1, kind: 'paragraph', text: 'See Dan. 11:40-12:3, 5.' },
        ],
      };
      const added = yield* addLocalBook(book, { dryRun: false });
      const rows = yield* sql<{ readonly c: number; readonly v: number }>`
        SELECT bible_chapter AS c, bible_verse AS v FROM paragraph_bible_refs
        WHERE para_book_id = ${added.bookId} ORDER BY para_ref_code, bible_book, c, v`;
      expect(rows.map((row) => `${String(row.c)}:${String(row.v)}`)).toEqual([
        '1:31',
        '11:40',
        '11:5',
        '11:40',
      ]);
      expect([added.citations, added.ownLinks, added.links]).toEqual([3, 4, 4]);
    }).pipe(Effect.provide(database())));

  test('a ScriptureRef of every book of the Bible gets the node a platform book has for the same verse', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      yield* sql`INSERT INTO books (book_id, book_code, book_title, book_author, paragraph_count, created_at)
        VALUES (1965, 'KJV', 'King James Version', 'King James Ist', ${platformRefs.length}, '2026-01-01T00:00:00.000Z')`;
      for (const [index, ref] of platformRefs.entries()) {
        yield* sql`INSERT INTO paragraphs (book_id, ref_code, para_id, refcode_short, nodes_json, content_text,
            puborder, element_type, page_number, paragraph_number, is_chapter_heading, created_at, updated_at)
          VALUES (1965, ${ref.dataLink}, ${ref.dataLink}, ${ref.kjv}, '[]', '', ${index}, 'p', 1, ${index}, 0,
            '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z')`;
      }
      const added = yield* addLocalBook(
        {
          meta: generatedBook(5).meta,
          paragraphs: platformRefs.map((ref) => ({
            page: 1,
            kind: 'paragraph' as const,
            text: `See ${ref.printed}.`,
          })),
        },
        { dryRun: false },
      );
      const rows = yield* sql<{ nodes_json: string }>`
        SELECT nodes_json FROM paragraphs WHERE book_id = ${added.bookId} ORDER BY puborder`;
      const nodes = rows.flatMap((row) =>
        decodeNodes(row.nodes_json).filter((node) => node._tag === 'ScriptureRef'),
      );
      expect(nodes).toEqual(
        platformRefs.map((ref) => ({
          _tag: 'ScriptureRef',
          title: ref.title,
          dataLink: ref.dataLink,
          children: [{ _tag: 'Text', text: ref.printed }],
        })),
      );
    }).pipe(Effect.provide(database())));

  test('a tract with no questions is added in the platform shape and found by search and verse', () =>
    Effect.gen(function* () {
      const sql = yield* SqlClient.SqlClient;
      const db = yield* EGWParagraphDatabase;
      const tract = yield* readLocalBook(yield* tractFolder);
      const dry = yield* addLocalBook(tract, { dryRun: true });
      expect(dry.outcome).toBe('dry-run');
      expect(yield* sql`SELECT * FROM books`).toEqual([]);
      const added = yield* addLocalBook(tract, { dryRun: false });
      expect([added.paragraphs, added.citations, added.links, added.ownLinks]).toEqual([
        7, 5, 8, 8,
      ]);
      const rows = yield* sql<{
        ref_code: string;
        refcode_short: string;
        element_type: string;
        page_number: number;
      }>`SELECT ref_code, refcode_short, element_type, page_number
          FROM paragraphs WHERE book_id = ${added.bookId} ORDER BY puborder`;
      const id = String(localBookId('TRACT1'));
      expect(rows.map((row) => [row.ref_code, row.refcode_short, row.element_type])).toEqual([
        [`${id}.1`, 'TRACT1 1', 'h1'],
        [`${id}.2`, 'TRACT1 1.1', 'p'],
        [`${id}.3`, 'TRACT1 1.2', 'p'],
        [`${id}.4`, 'TRACT1 2', 'h2'],
        [`${id}.5`, 'TRACT1 2.1', 'table'],
        [`${id}.6`, 'TRACT1 2.2', 'p'],
        [`${id}.7`, 'TRACT1 3.1', 'p'],
      ]);
      const verses = yield* sql<{ v: string }>`
        SELECT bible_book || '.' || bible_chapter || '.' || bible_verse AS v FROM paragraph_bible_refs
        WHERE para_book_id = ${added.bookId} ORDER BY para_ref_code, bible_book, bible_chapter, bible_verse`;
      expect(verses.map((row) => row.v)).toEqual([
        '1.2.2',
        '1.2.3',
        '2.20.8',
        '2.20.11',
        '42.4.16',
        '58.4.9',
        '58.4.10',
        '58.4.11',
      ]);
      const hits = yield* db.searchParagraphs('sanctified', { limit: 5 });
      expect(hits.map((hit) => hit.bookCode)).toEqual(['TRACT1']);
      const commentary = yield* db.getParagraphsByBibleRef(58, 4, 10);
      expect(commentary.length).toBe(1);
    }).pipe(Effect.provide(database())));
});
