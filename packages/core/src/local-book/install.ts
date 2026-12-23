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
import { type Bible, noBible } from '../bible/quoted.js';
import { Node } from '../egw/ast.js';
import { readerFor } from '../egw/commentary-links.js';
import { EGWParagraphDatabase } from '../egw-db/book-database.js';
import { KJV_BOOK_ID, kjvQuotations, kjvRefcode } from '../egw-db/kjv-text.js';
import { LocalBook } from './format.js';
import { type LocalBookPlan, planLocalBook } from './plan.js';

const encodeNodes = Schema.encodeSync(Schema.fromJsonString(Schema.Array(Node)));
const encodeBook = Schema.encodeSync(Schema.fromJsonString(LocalBook));

export class LocalBookRefusedError extends Schema.TaggedError<LocalBookRefusedError>()(
  'LocalBookRefusedError',
  {
    code: Schema.String,
    message: Schema.String,
  },
) {}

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
  /** The citations whose added verses wait for the KJV (`LinkReader.waiting`): 0 when the
   *  database holds it. */
  readonly waiting: number;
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
  { links, waiting }: Pick<LocalBookAddReport, 'links' | 'waiting'>,
): LocalBookAddReport => ({
  code: plan.code,
  bookId: plan.bookId,
  outcome,
  paragraphs: plan.rows.length,
  citations: plan.citations,
  converted: plan.converted,
  ownLinks: plan.ownLinks,
  links,
  waiting,
  unread: plan.unread,
  unlinked: plan.unlinked,
  digest,
});

/** The database's KJV (`kjvQuotations`), none also when it has no paragraphs table. */
const kjvVerses = Effect.fn('LocalBook.kjvVerses')(function* (sql: SqlClient.SqlClient) {
  if (yield* hasTable(sql, 'paragraphs')) return yield* kjvQuotations(sql);
  return Option.none<Bible>();
});

const checked = Effect.fn('LocalBook.checked')(function* (book: LocalBook) {
  const sql = yield* SqlClient.SqlClient;
  const kjv = yield* kjvVerses(sql);
  const plan = planLocalBook(
    book,
    Option.getOrElse(kjv, () => noBible),
  );
  const reader = readerFor(plan.code, kjv);
  reader.read(plan.rows);
  const digest = yield* digestOf(book);
  const before = yield* refuseCollision(sql, plan.code, plan.bookId);
  return { plan, digest, before, waiting: reader.waiting() };
});

/** `addLocalBook`'s dry run: checks and plans `book` against the database
 *  by reads alone, so a read-only client over it, or an empty one where no
 *  database exists yet, is enough; a code or id another book holds is
 *  refused. */
export const checkLocalBook = Effect.fn('LocalBook.check')(function* (book: LocalBook) {
  const { plan, digest, waiting } = yield* checked(book);
  return reportOf(plan, digest, 'dry-run', { links: 0, waiting });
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
  const { plan, digest, before, waiting } = yield* checked(book);
  const report = (outcome: LocalBookAddReport['outcome'], links: number) =>
    reportOf(plan, digest, outcome, { links, waiting });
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
interface LocalBookRemoveReport {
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
