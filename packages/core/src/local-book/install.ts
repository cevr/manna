/**
 * A local book (`./format.ts`) written into the paragraph database in the
 * shape the platform's books have, and taken out again.
 *
 * Rows follow a book the current sync installs (BRHC99): a `books` row; one
 * `paragraphs` row per paragraph whose `ref_code` and `para_id` are
 * `<book id>.<puborder>` and whose `refcode_short` is `<CODE> <page>.<n>`,
 * n counting the page's body paragraphs from 1 (a heading is `<CODE> <page>`);
 * Scripture as `ScriptureRef` nodes (`./citations.ts`); and the
 * `paragraph_bible_refs` rows `relinkBibleRefs` reads from those nodes.
 *
 * Every local book has a row in `local_books`, a table only this module
 * writes: that row is what marks the book's rows as added here, and `remove`
 * takes out only a book that has one. The table is additive; no reader or
 * sync of the other tables knows it. A local book's id is drawn from a range
 * far above the library's (`LOCAL_BOOK_ID_BASE`), so the weekly sync, which
 * installs only the ids the library lists, never reaches it.
 */

import { DateTime, Effect, Option, Schema } from 'effect';
import { Digest } from 'effect/crypto';
import * as SqlClient from 'effect/sql/SqlClient';

import { BIBLE_BOOKS } from '../bible/canon.js';
import { Node, nodesToText } from '../egw/ast.js';
import { EGWParagraphDatabase } from '../egw-db/book-database.js';
import { bibleOf, noBible, placeOf, readCitations, readTable, type Bible } from './citations.js';
import { LocalBook, type LocalParagraph } from './format.js';

const encodeNodes = Schema.encodeSync(Schema.fromJsonString(Schema.Array(Node)));
const encodeBook = Schema.encodeSync(Schema.fromJsonString(LocalBook));

/** The first id of the local range: the library's ids run below 20,000. */
export const LOCAL_BOOK_ID_BASE = 900_000_000;
const LOCAL_BOOK_ID_SPAN = 90_000_000;

/** A local book's id, from its code alone (upper-cased), so the same book has
 *  the same id and ref codes in every database it is added to. */
export const localBookId = (code: string): number => {
  let hash = 0x811c9dc5;
  for (const char of code.toUpperCase()) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return LOCAL_BOOK_ID_BASE + (hash % LOCAL_BOOK_ID_SPAN);
};

export class LocalBookRefusedError extends Schema.TaggedError<LocalBookRefusedError>()(
  'LocalBookRefusedError',
  {
    code: Schema.String,
    message: Schema.String,
  },
) {}

/** One paragraph row as the installer writes it. */
export interface LocalParagraphRow {
  readonly ref_code: string;
  readonly refcode_short: string;
  readonly nodes: readonly Node[];
  readonly content_text: string;
  readonly puborder: number;
  readonly element_type: string;
  readonly element_subtype: Option.Option<string>;
  readonly page_number: number;
  readonly paragraph_number: Option.Option<number>;
  readonly is_chapter_heading: number;
  readonly kind: LocalParagraph['kind'];
}

/** What a book becomes in the database: its rows, and what the citation
 *  reader found in them. `ownLinks` counts each paragraph's verses once, as
 *  the citations name them; relink's count of the written rows is held to
 *  it. */
export interface LocalBookPlan {
  readonly bookId: number;
  readonly code: string;
  readonly rows: readonly LocalParagraphRow[];
  readonly citations: number;
  /** The citations whose Roman chapter the link prints in Arabic ("Dan. viii. 14" as
   *  "Daniel 8:14"). */
  readonly converted: number;
  readonly ownLinks: number;
  readonly unread: readonly { readonly refCode: string; readonly printed: string }[];
  /** The relative citations left unlinked because nothing anchors them, each with its
   *  paragraph and the verse an explicit citation before it suggests: not guessed, and not
   *  unread. */
  readonly unlinked: readonly {
    readonly refCode: string;
    readonly printed: string;
    readonly candidate: Option.Option<string>;
  }[];
}

interface Element {
  readonly type: string;
  readonly subtype: Option.Option<string>;
}

const elementOf = (paragraph: LocalParagraph): Element => {
  if (paragraph.kind === 'heading')
    return { type: `h${String(paragraph.level ?? 2)}`, subtype: Option.none() };
  if (paragraph.kind === 'table') return { type: 'table', subtype: Option.some('table1') };
  return { type: 'p', subtype: Option.some('standard-indented') };
};

/** The rows `book` becomes, pure: the same book plans the same rows. */
export const planLocalBook = (book: LocalBook, bible: Bible = noBible): LocalBookPlan => {
  const code = book.meta.code;
  const bookId = localBookId(code);
  const perPage = new Map<number, number>();
  const unread: { refCode: string; printed: string }[] = [];
  const unlinked: LocalBookPlan['unlinked'][number][] = [];
  let citations = 0;
  let converted = 0;
  let ownLinks = 0;
  const rows = book.paragraphs.map((paragraph, index): LocalParagraphRow => {
    const puborder = index + 1;
    const refCode = `${String(bookId)}.${String(puborder)}`;
    const element = elementOf(paragraph);
    const heading = paragraph.kind === 'heading';
    let number: Option.Option<number> = Option.none();
    let short = `${code} ${String(paragraph.page)}`;
    if (!heading) {
      const next = (perPage.get(paragraph.page) ?? 0) + 1;
      perPage.set(paragraph.page, next);
      number = Option.some(next);
      short = `${short}.${String(next)}`;
    }
    let reading = readTable(paragraph.text, bible);
    if (paragraph.kind !== 'table') {
      const start = Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf);
      const placed = (paragraph.placed ?? []).flatMap((entry) =>
        Option.toArray(
          Option.map(placeOf(entry.place), (at) => ({ printed: entry.printed, place: at })),
        ),
      );
      reading = readCitations(paragraph.text, start, placed, bible);
    }
    const nodes = reading.nodes;
    const read = reading.citations;
    citations += read.length;
    converted += read.filter((citation) => citation.converted).length;
    ownLinks += new Set(
      read.flatMap((citation) => [
        ...citation.verses.map(
          (at) => `${String(citation.book)}.${String(at.chapter)}.${String(at.verse)}`,
        ),
        ...citation.chapters.map((chapter) => `${String(citation.book)}.${String(chapter)}.`),
      ]),
    ).size;
    for (const printed of reading.unread) unread.push({ refCode: short, printed });
    for (const entry of reading.unlinked)
      unlinked.push({ refCode: short, printed: entry.printed, candidate: entry.candidate });
    return {
      ref_code: refCode,
      refcode_short: short,
      nodes,
      content_text: nodesToText(nodes),
      puborder,
      element_type: element.type,
      element_subtype: element.subtype,
      page_number: paragraph.page,
      paragraph_number: number,
      is_chapter_heading: Number(heading),
      kind: paragraph.kind,
    };
  });
  return { bookId, code, rows, citations, converted, ownLinks, unread, unlinked };
};

const ensureLocalBooksTable = (sql: SqlClient.SqlClient) =>
  sql.unsafe(`
    CREATE TABLE IF NOT EXISTS local_books (
      book_id INTEGER PRIMARY KEY,
      book_code TEXT NOT NULL UNIQUE,
      digest TEXT NOT NULL,
      year INTEGER NOT NULL,
      publisher TEXT NOT NULL,
      source_url TEXT NOT NULL,
      source_sha256 TEXT NOT NULL,
      added_at TEXT NOT NULL
    )
  `);

/** Whether the database has table `name`: a read never creates one, so a
 *  dry run, a refusal and a list leave the file as they found it. */
const hasTable = Effect.fn('LocalBook.hasTable')(function* (
  sql: SqlClient.SqlClient,
  name: string,
) {
  const found = yield* sql<{ readonly name: string }>`
    SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${name}`;
  return found.length > 0;
});

/** The book's digest: SHA-256 over its format JSON, so a changed folder is
 *  told from the same one. */
const digestOf = Effect.fn('LocalBook.digest')(function* (book: LocalBook) {
  const crypto = yield* Digest.Digest;
  const bytes = new TextEncoder().encode(encodeBook(book));
  const digest = yield* crypto.digest(Digest.sha256, bytes);
  return `sha256:${[...digest].map((byte) => byte.toString(16).padStart(2, '0')).join('')}`;
}, Effect.orDie);

interface LocalBookRow {
  readonly book_id: number;
  readonly book_code: string;
  readonly digest: string;
}

/** What `addLocalBook` did. `links` is relink's count over the written
 *  rows (none on a dry run or an unchanged book). */
export interface LocalBookAddReport {
  readonly code: string;
  readonly bookId: number;
  readonly outcome: 'added' | 'replaced' | 'unchanged' | 'dry-run';
  readonly paragraphs: number;
  readonly citations: number;
  /** The citations whose Roman chapter the link prints in Arabic ("Dan. viii. 14" as
   *  "Daniel 8:14"). */
  readonly converted: number;
  readonly ownLinks: number;
  readonly links: number;
  readonly unread: LocalBookPlan['unread'];
  readonly unlinked: LocalBookPlan['unlinked'];
  readonly digest: string;
}

/** Refuses a book whose code or id a book not added here already holds. */
const refuseCollision = Effect.fn('LocalBook.refuseCollision')(function* (
  sql: SqlClient.SqlClient,
  code: string,
  bookId: number,
) {
  let local: readonly LocalBookRow[] = [];
  if (yield* hasTable(sql, 'local_books'))
    local = yield* sql<LocalBookRow>`SELECT book_id, book_code, digest FROM local_books`;
  const localIds = new Set(local.map((row) => row.book_id));
  let holders: readonly { readonly book_id: number; readonly book_code: string }[] = [];
  if (yield* hasTable(sql, 'books'))
    holders = yield* sql<{ readonly book_id: number; readonly book_code: string }>`
      SELECT book_id, book_code FROM books
      WHERE book_id = ${bookId} OR lower(book_code) = lower(${code})
    `;
  const foreign = holders.filter((row) => !localIds.has(row.book_id) || row.book_id !== bookId);
  if (foreign.length > 0) {
    const names = foreign.map((row) => `${row.book_code} (id ${String(row.book_id)})`).join(', ');
    return yield* LocalBookRefusedError.make({
      code,
      message: `${code} collides with ${names}: a local book never shares a code or an id with another book`,
    });
  }
  return Option.fromUndefinedOr(local.find((row) => row.book_id === bookId));
});

/** The platform's book of the King James Version, whose paragraphs are its
 *  verses ("KJV — Exodus 19:3"): a ScriptureRef's dataLink names one. */
const KJV_BOOK_ID = 1965;

/** Each canon book's name as the KJV book's paragraphs print it: no spaces
 *  and the Psalms in the singular ("KJV — 1Samuel 3:4", "KJV — SongofSolomon
 *  2:1", "KJV — Psalm 23:1"), while a ScriptureRef's title keeps the canon's. */
const KJV_NAMES: ReadonlyMap<string, string> = new Map(
  BIBLE_BOOKS.map((book) => [
    book.name,
    book.name.replaceAll(' ', '').replace(/^Psalms$/, 'Psalm'),
  ]),
);

/** The KJV paragraph's short refcode for a ScriptureRef title ("1 Samuel 3:4"
 *  is "KJV — 1Samuel 3:4"). */
const kjvRefcode = (title: string): string => {
  const at = title.lastIndexOf(' ');
  const name = title.slice(0, at);
  return `KJV — ${KJV_NAMES.get(name) ?? name}${title.slice(at)}`;
};

/** Nodes whose ScriptureRefs link to their first verse's paragraph in the
 *  KJV book, as the platform's own nodes do ("1965.4132"); empty when the
 *  database holds no such verse. */
const withDataLinks = (
  nodes: readonly Node[],
  verses: ReadonlyMap<string, string>,
): readonly Node[] =>
  nodes.map((node) => {
    if (node._tag !== 'ScriptureRef') return node;
    return { ...node, dataLink: verses.get(kjvRefcode(node.title)) ?? '' };
  });

const writeRows = Effect.fn('LocalBook.writeRows')(function* (
  sql: SqlClient.SqlClient,
  book: LocalBook,
  plan: LocalBookPlan,
  now: string,
) {
  const meta = book.meta;
  const kjv = yield* sql<{ readonly refcode_short: string; readonly para_id: string }>`
    SELECT refcode_short, para_id FROM paragraphs WHERE book_id = ${KJV_BOOK_ID}
  `;
  const verses = new Map(kjv.map((row) => [row.refcode_short, row.para_id]));
  yield* sql`
    INSERT INTO books (
      book_id, book_code, book_title, book_author, paragraph_count, created_at,
      book_type, book_subtype, folder_id, section
    ) VALUES (
      ${plan.bookId}, ${meta.code}, ${meta.title}, ${meta.author}, ${plan.rows.length}, ${now},
      'book', NULL, NULL, ${meta.shelf}
    )
  `;
  for (const row of plan.rows) {
    yield* sql`
      INSERT INTO paragraphs (
        book_id, ref_code, para_id, refcode_short, refcode_long, nodes_json, content_text,
        puborder, element_type, element_subtype, page_number, paragraph_number,
        is_chapter_heading, created_at, updated_at
      ) VALUES (
        ${plan.bookId}, ${row.ref_code}, ${row.ref_code}, ${row.refcode_short}, NULL,
        ${encodeNodes(withDataLinks(row.nodes, verses))}, ${row.content_text}, ${row.puborder}, ${row.element_type},
        ${Option.getOrNull(row.element_subtype)}, ${row.page_number}, ${Option.getOrNull(row.paragraph_number)},
        ${row.is_chapter_heading}, ${now}, ${now}
      )
    `;
  }
});

const deleteRows = (sql: SqlClient.SqlClient, bookId: number) =>
  Effect.all(
    [
      sql`DELETE FROM paragraph_bible_refs WHERE para_book_id = ${bookId}`,
      sql`DELETE FROM paragraphs WHERE book_id = ${bookId}`,
      sql`DELETE FROM books WHERE book_id = ${bookId}`,
    ],
    { concurrency: 1 },
  );

const reportOf = (
  plan: LocalBookPlan,
  digest: string,
  outcome: LocalBookAddReport['outcome'],
  links: number,
): LocalBookAddReport => ({
  code: plan.code,
  bookId: plan.bookId,
  outcome,
  paragraphs: plan.rows.length,
  citations: plan.citations,
  converted: plan.converted,
  ownLinks: plan.ownLinks,
  links,
  unread: plan.unread,
  unlinked: plan.unlinked,
  digest,
});

/** The database's KJV, read from its KJV book's paragraphs ("KJV — 1Samuel 3:4"), as the
 *  reader asks it which verses a text quotes; none when it has no paragraphs table. */
const kjvVerses = Effect.fn('LocalBook.kjvVerses')(function* (sql: SqlClient.SqlClient) {
  let rows: readonly { readonly refcode_short: string; readonly content_text: string }[] = [];
  if (yield* hasTable(sql, 'paragraphs'))
    rows = yield* sql<{ readonly refcode_short: string; readonly content_text: string }>`
      SELECT refcode_short, content_text FROM paragraphs WHERE book_id = ${KJV_BOOK_ID}
    `;
  const books = new Map(
    BIBLE_BOOKS.map((book) => [kjvRefcode(`${book.name} 1:1`).slice(6, -4), book.number]),
  );
  return bibleOf(
    rows.flatMap((row) => {
      const found = /^KJV — (.+) (\d+):(\d+)$/.exec(row.refcode_short);
      return Option.toArray(
        Option.map(Option.fromUndefinedOr(books.get(found?.[1] ?? '')), (book) => ({
          book,
          chapter: Number(found?.[2]),
          verse: Number(found?.[3]),
          text: row.content_text,
        })),
      );
    }),
  );
});

const checked = Effect.fn('LocalBook.checked')(function* (book: LocalBook) {
  const sql = yield* SqlClient.SqlClient;
  const plan = planLocalBook(book, yield* kjvVerses(sql));
  const digest = yield* digestOf(book);
  const before = yield* refuseCollision(sql, plan.code, plan.bookId);
  return { plan, digest, before };
});

/** `addLocalBook`'s dry run: checks and plans `book` against the database
 *  by reads alone, so a read-only client over it, or an empty one where no
 *  database exists yet, is enough; a code or id another book holds is
 *  refused. */
export const checkLocalBook = Effect.fn('LocalBook.check')(function* (book: LocalBook) {
  const { plan, digest } = yield* checked(book);
  return reportOf(plan, digest, 'dry-run', 0);
});

/** Adds `book`, or replaces the rows of the same book added before when its
 *  folder changed; the same folder again changes nothing. A code or id
 *  another book holds is refused. `dryRun` checks and plans, writing
 *  nothing. */
export const addLocalBook = Effect.fn('LocalBook.add')(function* (
  book: LocalBook,
  options: { readonly dryRun: boolean },
) {
  if (options.dryRun) return yield* checkLocalBook(book);
  const sql = yield* SqlClient.SqlClient;
  const database = yield* EGWParagraphDatabase;
  const { plan, digest, before } = yield* checked(book);
  const report = (outcome: LocalBookAddReport['outcome'], links: number) =>
    reportOf(plan, digest, outcome, links);
  if (Option.exists(before, (row) => row.digest === digest)) return report('unchanged', 0);
  const now = DateTime.formatIso(yield* DateTime.now);
  const meta = book.meta;
  const links = yield* sql.withTransaction(
    Effect.gen(function* () {
      yield* ensureLocalBooksTable(sql);
      yield* deleteRows(sql, plan.bookId);
      yield* sql`DELETE FROM local_books WHERE book_id = ${plan.bookId}`;
      yield* writeRows(sql, book, plan, now);
      yield* sql`
        INSERT INTO local_books (
          book_id, book_code, digest, year, publisher, source_url, source_sha256, added_at
        ) VALUES (
          ${plan.bookId}, ${meta.code}, ${digest}, ${meta.year}, ${meta.publisher},
          ${meta.source.url}, ${meta.source.sha256}, ${now}
        )
      `;
      const seen = yield* database.getBookById(plan.bookId);
      if (Option.isNone(seen))
        return yield* LocalBookRefusedError.make({
          code: meta.code,
          message:
            'the paragraph database service reads another file than the SQL client writes: nothing was added',
        });
      const relinked = yield* database.relinkBibleRefs([meta.code]);
      return relinked.links;
    }),
  );
  return report(Option.match(before, { onNone: () => 'added', onSome: () => 'replaced' }), links);
});

/** What `removeLocalBook` took out. */
export interface LocalBookRemoveReport {
  readonly code: string;
  readonly bookId: number;
  readonly paragraphs: number;
  readonly links: number;
}

/** Refuses a database without the paragraph corpus's `books` and
 *  `paragraphs` tables, named `name` in the refusal; reads alone. */
export const requireParagraphDatabase = Effect.fn('LocalBook.requireParagraphDatabase')(function* (
  name: string,
) {
  const sql = yield* SqlClient.SqlClient;
  const tables = yield* Effect.forEach(['books', 'paragraphs'], (table) => hasTable(sql, table));
  if (tables.every(Boolean)) return;
  return yield* LocalBookRefusedError.make({
    code: '',
    message: `${name} is not a paragraph database: it has no books and paragraphs tables`,
  });
});

/** The local book `removeLocalBook` would take out, by reads alone; a book
 *  the library supplied, or a code no book holds, is refused. */
export const checkRemoval = Effect.fn('LocalBook.checkRemoval')(function* (code: string) {
  const sql = yield* SqlClient.SqlClient;
  let local: readonly LocalBookRow[] = [];
  if (yield* hasTable(sql, 'local_books'))
    local = yield* sql<LocalBookRow>`
      SELECT book_id, book_code, digest FROM local_books WHERE lower(book_code) = lower(${code})
    `;
  const known = Option.fromUndefinedOr(local[0]);
  if (Option.isSome(known)) return known.value;
  const platform = yield* sql<{ readonly book_id: number }>`
    SELECT book_id FROM books WHERE lower(book_code) = lower(${code})
  `;
  let message = `no local book has the code ${code}`;
  if (platform.length > 0)
    message = `${code} was not added locally: only a book \`manna egw add\` added can be removed`;
  return yield* LocalBookRefusedError.make({ code, message });
});

/** Removes a book added here, every row of it; a book the library supplied,
 *  or a code no book holds, is refused. */
export const removeLocalBook = Effect.fn('LocalBook.remove')(function* (code: string) {
  const sql = yield* SqlClient.SqlClient;
  const found = yield* checkRemoval(code);
  return yield* sql.withTransaction(
    Effect.gen(function* () {
      const counts = yield* sql<{ readonly paragraphs: number; readonly links: number }>`
        SELECT
          (SELECT count(*) FROM paragraphs WHERE book_id = ${found.book_id}) AS paragraphs,
          (SELECT count(*) FROM paragraph_bible_refs WHERE para_book_id = ${found.book_id}) AS links
      `;
      yield* deleteRows(sql, found.book_id);
      yield* sql`DELETE FROM local_books WHERE book_id = ${found.book_id}`;
      const left = yield* sql<{
        readonly books: number;
      }>`SELECT count(*) AS books FROM local_books`;
      if ((left[0]?.books ?? 0) === 0) yield* sql`DROP TABLE local_books`;
      const removed: LocalBookRemoveReport = {
        code: found.book_code,
        bookId: found.book_id,
        paragraphs: counts[0]?.paragraphs ?? 0,
        links: counts[0]?.links ?? 0,
      };
      return removed;
    }),
  );
});

/** The local books a database holds, with what `local_books` records. */
export const listLocalBooks = Effect.fn('LocalBook.list')(function* () {
  const sql = yield* SqlClient.SqlClient;
  if (!(yield* hasTable(sql, 'local_books'))) return [];
  return yield* sql<{
    readonly book_id: number;
    readonly book_code: string;
    readonly digest: string;
    readonly year: number;
    readonly publisher: string;
    readonly source_url: string;
    readonly source_sha256: string;
    readonly added_at: string;
  }>`SELECT * FROM local_books ORDER BY book_code`;
});
