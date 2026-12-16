import { Database } from 'bun:sqlite';
import { Option } from 'effect';

import {
  apparatusSpans,
  type BookParagraph,
  type CorpusParagraph,
  type LeftOut,
  listCoverage,
  pioneerLine,
  type PioneerBook,
  readBook,
  shownYear,
} from '@manna/core/pioneer-line';

import { verseKey } from './cocite.ts';
import { anyOf, contentWords } from './words.ts';

/** The tokenizer every scratch word index uses: Porter stemming over unicode61. */
export const TOKENIZER = 'porter unicode61 remove_diacritics 1';

/** A database file opened read-only and immutable, so no journal or lock file is written. */
export const openReadOnly = (file: string): Database =>
  new Database(`file://${encodeURI(file)}?immutable=1`, { readonly: true });

interface VerseRow {
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
  readonly text: string;
}

/** Copies the KJV out of a bible.db into `target`, keyed by `verseKey`, with a stemmed word
 *  index over its text. */
export const buildVerses = (source: Database, target: Database): number => {
  const rows = source
    .query<VerseRow, []>(
      "SELECT book, chapter, verse, text FROM verses WHERE version_code = 'KJV' ORDER BY book, chapter, verse",
    )
    .all();
  target.run('CREATE TABLE verses (key INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  target.run(
    `CREATE VIRTUAL TABLE verses_fts USING fts5(text, content=verses, content_rowid=key, tokenize='${TOKENIZER}')`,
  );
  const insert = target.prepare('INSERT INTO verses (key, text) VALUES (?, ?)');
  target.transaction(() => {
    for (const row of rows) insert.run(verseKey(row.book, row.chapter, row.verse), row.text);
  })();
  target.run("INSERT INTO verses_fts (verses_fts) VALUES ('rebuild')");
  return rows.length;
};

interface RefRow {
  readonly id: number;
  readonly bookId: number;
  readonly order: number;
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

interface BookRow {
  readonly id: number;
  readonly code: string;
  readonly title: string;
  readonly author: string;
}

/** Copies every paragraph that cites a verse and that the pioneer line keeps (`@manna/core/pioneer-line`:
 *  its book ruled kept, the paragraph not dated after its author's death, not a page another kept
 *  book holds, not in a later printing's apparatus) out of an egw-paragraphs.db into `target`: its text under a stemmed word index, and
 *  the verses it cites. Every corpus book's ruling and counts go into `books`, kept or not. */
export const buildPioneer = (
  source: Database,
  target: Database,
  list: readonly PioneerBook[] = pioneerLine().books,
) => {
  const rowOf = new Map(list.map((book) => [book.id, book]));
  const books = source
    .query<BookRow, []>(
      'SELECT book_id AS id, book_code AS code, book_title AS title, book_author AS author FROM books',
    )
    .all();
  const keptIds = books
    .filter((book) => rowOf.get(book.id)?.ruling === 'kept')
    .map((book) => book.id);
  const refs = source
    .query<RefRow, []>(
      `SELECT p.rowid AS id, p.book_id AS bookId, p.puborder AS "order", r.bible_book AS book, r.bible_chapter AS chapter, r.bible_verse AS verse
       FROM paragraph_bible_refs r
       JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
       WHERE r.bible_verse IS NOT NULL`,
    )
    .all();
  const kept = new Set(keptIds);
  const onLine = refs.filter((ref) => kept.has(ref.bookId));
  const citing = new Map<number, Set<number>>();
  for (const ref of onLine)
    citing.set(ref.bookId, (citing.get(ref.bookId) ?? new Set()).add(ref.order));
  const paragraphsWithText = bookParagraphs(source);
  const keptTextOf = new Map<string, string>();
  const leftOf = new Map<string, LeftOut>();
  const readCiting = (row: PioneerBook, orders: ReadonlySet<number>) => {
    const read = readBook(row, paragraphsWithText(row.id));
    for (const order of orders) {
      Option.map(Option.fromUndefinedOr(read.kept.get(order)), (text) =>
        keptTextOf.set(`${row.id}:${order}`, text),
      );
      Option.map(Option.fromUndefinedOr(read.left.get(order)), (why) =>
        leftOf.set(`${row.id}:${order}`, why),
      );
    }
  };
  for (const [id, orders] of citing)
    Option.map(Option.fromUndefinedOr(rowOf.get(id)), (row) => readCiting(row, orders));
  const place = (ref: RefRow) => `${ref.bookId}:${ref.order}`;
  const keptRefs = onLine.filter((ref) => keptTextOf.has(place(ref)));
  const leftCiting = new Map(
    onLine.flatMap((ref) =>
      Option.toArray(
        Option.map(Option.fromUndefinedOr(leftOf.get(place(ref))), (why) => [ref.id, why] as const),
      ),
    ),
  );
  const leftOut: Partial<Record<LeftOut, number>> = {};
  for (const why of leftCiting.values()) leftOut[why] = (leftOut[why] ?? 0) + 1;
  target.run('CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  target.run('CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL)');
  target.run(
    'CREATE TABLE books (code TEXT, title TEXT, author TEXT, verdict TEXT, reason TEXT, detail TEXT, paragraphs INTEGER, refs INTEGER)',
  );
  target.run(
    `CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='${TOKENIZER}')`,
  );
  const insertPara = target.prepare('INSERT INTO paras (id, text) VALUES (?, ?)');
  const insertRef = target.prepare('INSERT INTO refs (para, verse) VALUES (?, ?)');
  const insertBook = target.prepare('INSERT INTO books VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  const textOf = new Map(
    keptRefs.map((ref) => [ref.id, keptTextOf.get(place(ref)) ?? ''] as const),
  );
  const ids = [...textOf.keys()];
  const paragraphsOf = new Map<number, Set<number>>();
  const refsOf = new Map<number, number>();
  for (const ref of refs) {
    paragraphsOf.set(ref.bookId, (paragraphsOf.get(ref.bookId) ?? new Set()).add(ref.id));
    refsOf.set(ref.bookId, (refsOf.get(ref.bookId) ?? 0) + 1);
  }
  target.transaction(() => {
    for (const id of ids) insertPara.run(id, textOf.get(id) ?? '');
    for (const ref of keptRefs) insertRef.run(ref.id, verseKey(ref.book, ref.chapter, ref.verse));
    for (const book of books) {
      const row = rowOf.get(book.id);
      insertBook.run(
        book.code,
        book.title,
        book.author,
        row?.ruling ?? 'unlisted',
        row?.rule ?? 'no row in the pioneer list',
        Option.getOrElse(
          Option.flatMap(Option.fromUndefinedOr(row), (book) => shownYear(book, '')),
          () => '',
        ),
        paragraphsOf.get(book.id)?.size ?? 0,
        refsOf.get(book.id) ?? 0,
      );
    }
  })();
  target.run('CREATE INDEX refs_para ON refs (para)');
  target.run('CREATE INDEX refs_verse ON refs (verse)');
  target.run("INSERT INTO paras_fts (paras_fts) VALUES ('rebuild')");
  return {
    paragraphs: ids.length,
    refs: keptRefs.length,
    books: kept.size,
    leftOut,
  };
};

/** Each paragraph of one corpus book as the line reads it: its ref code, the ref it is cited by,
 *  its place, its printed page and its text. */
const bookParagraphs = (source: Database) => {
  const query = source.prepare<BookParagraph, [number]>(
    `SELECT ref_code AS code, coalesce(refcode_short, ref_code) AS ref, puborder AS "order",
       coalesce(page_number, 0) AS page, coalesce(content_text, '') AS text
     FROM paragraphs WHERE book_id = ?`,
  );
  return (book: number) => query.all(book);
};

/** Each paragraph of one corpus book: its ref code and its place in the book. */
const paragraphsOfBook = (source: Database) => {
  const query = source.prepare<CorpusParagraph, [number]>(
    'SELECT ref_code AS code, puborder AS "order" FROM paragraphs WHERE book_id = ?',
  );
  return (book: number) => query.all(book);
};

/** What is wrong between the pioneer list and an egw-paragraphs.db: the books with no row, the
 *  rows whose book the corpus lacks, and the apparatus ref codes a book's paragraphs lack; none
 *  when every book has its row and every apparatus range its ends. */
export const listMismatch = (
  source: Database,
  list: readonly PioneerBook[] = pioneerLine().books,
): Option.Option<string> => {
  const { unlisted, gone } = listCoverage(
    list,
    source
      .query<BookRow, []>(
        'SELECT book_id AS id, book_code AS code, book_title AS title, book_author AS author FROM books',
      )
      .all(),
  );
  const named = (books: readonly { readonly id: number; readonly code: string }[]) =>
    books.map((book) => `${book.id} ${book.code}`).join(', ') || 'none';
  const paragraphsIn = paragraphsOfBook(source);
  const unresolved = list
    .filter((book) => (book.apparatus ?? []).length > 0)
    .flatMap((book) =>
      apparatusSpans(book, paragraphsIn(book.id)).missing.map(
        (code) => `${book.id} ${book.code} ${code}`,
      ),
    );
  const parts = [
    `no row for ${named(unlisted)}`,
    `rows for books it lacks: ${named(gone)}`,
    `apparatus ref codes the corpus lacks: ${unresolved.join(', ')}`,
  ].filter((_, index) => index < 2 || unresolved.length > 0);
  return Option.liftPredicate(
    `the pioneer list does not match the corpus: ${parts.join('; ')}`,
    () => unlisted.length > 0 || gone.length > 0 || unresolved.length > 0,
  );
};

interface RuledRow {
  readonly code: string;
  readonly title: string;
  readonly verdict: string;
  readonly detail: string;
  readonly reason: string;
  readonly paragraphs: number;
  readonly refs: number;
}

/** The ruling the pioneer index was built under, as lines: each reason with its books, and per
 *  book the paragraphs that cite a verse and the citations (`code paragraphs/citations`). */
export const rulingLines = (db: Database): readonly string[] => {
  const rows = db
    .query<RuledRow, []>(
      'SELECT code, title, verdict, reason, detail, paragraphs, refs FROM books ORDER BY verdict, reason, code',
    )
    .all();
  const groups = new Map<string, RuledRow[]>();
  for (const row of rows) {
    const key = `${row.verdict}: ${row.reason}`;
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  return [...groups].flatMap(([key, books]) => {
    const paragraphs = books.reduce((sum, book) => sum + book.paragraphs, 0);
    const refs = books.reduce((sum, book) => sum + book.refs, 0);
    const head = `  ${key} (${books.length} books, ${paragraphs} paragraphs, ${refs} citations)`;
    if (books[0]?.verdict === 'doubtful-out') {
      return [
        head,
        ...books.map((book) =>
          [`    ${book.code} ${book.paragraphs}/${book.refs}: ${book.title}`, book.detail]
            .filter(Boolean)
            .join('; '),
        ),
      ];
    }
    return [
      head,
      `    ${books.map((book) => `${book.code} ${book.paragraphs}/${book.refs}`).join('; ')}`,
    ];
  });
};

/** Every verse's key and text, in canonical order. */
export const versesOf = (db: Database): ReadonlyMap<number, string> =>
  new Map(
    db
      .query<{ readonly key: number; readonly text: string }, []>(
        'SELECT key, text FROM verses ORDER BY key',
      )
      .all()
      .map((row) => [row.key, row.text]),
  );

/** BM25 over the stemmed verse index for any of the query's content words, best first. */
export const looseVerses =
  (db: Database) =>
  (query: string, limit: number): readonly number[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    return db
      .query<{ readonly key: number }, [string, number]>(
        'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? ORDER BY bm25(verses_fts) LIMIT ?',
      )
      .all(match, limit)
      .map((row) => row.key);
  };

/** BM25 over the stemmed pioneer paragraphs for any of the query's content words, best first. */
export const looseParagraphs =
  (db: Database) =>
  (query: string, limit: number): readonly string[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    return db
      .query<{ readonly id: number }, [string, number]>(
        'SELECT rowid AS id FROM paras_fts WHERE paras_fts MATCH ? ORDER BY bm25(paras_fts) LIMIT ?',
      )
      .all(match, limit)
      .map((row) => String(row.id));
  };

/** The verses one pioneer paragraph cites. */
export const refsOf = (db: Database): ((paragraph: string) => readonly number[]) => {
  const statement = db.prepare<{ readonly verse: number }, [number]>(
    'SELECT verse FROM refs WHERE para = ? ORDER BY verse',
  );
  return (paragraph) => statement.all(Number(paragraph)).map((row) => row.verse);
};

/** The cited verses of each pioneer paragraph that cites `verse`. */
export const citingOf = (db: Database): ((verse: number) => readonly (readonly number[])[]) => {
  const paras = db.prepare<{ readonly para: number }, [number]>(
    'SELECT DISTINCT para FROM refs WHERE verse = ?',
  );
  const refs = refsOf(db);
  return (verse) => paras.all(verse).map((row) => refs(String(row.para)));
};
