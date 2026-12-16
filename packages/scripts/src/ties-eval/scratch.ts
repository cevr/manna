import { Database } from 'bun:sqlite';

import { verseKey } from './cocite.ts';
import { CANDIDATE_AUTHORS, ruling } from './pioneer-books.ts';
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
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

interface BookRow {
  readonly id: number;
  readonly author: string;
  readonly code: string;
  readonly title: string;
  readonly type: string;
  readonly subtype: string;
  readonly section: string;
}

/** Copies every paragraph that cites a verse, in a book the pioneer-line ruling keeps, out of an
 *  egw-paragraphs.db into `target`: its text under a stemmed word index, and the verses it cites.
 *  Every candidate book's ruling and counts go into `books`, kept or not. */
export const buildPioneer = (source: Database, target: Database) => {
  const marks = CANDIDATE_AUTHORS.map(() => '?').join(', ');
  const books = source
    .query<BookRow, string[]>(
      `SELECT book_id AS id, book_author AS author, book_code AS code, book_title AS title,
         coalesce(book_type, '') AS type, coalesce(book_subtype, '') AS subtype,
         coalesce(section, '') AS section
       FROM books WHERE book_author IN (${marks})`,
    )
    .all(...CANDIDATE_AUTHORS);
  const refs = source
    .query<RefRow, string[]>(
      `SELECT p.rowid AS id, p.book_id AS bookId, r.bible_book AS book, r.bible_chapter AS chapter,
         r.bible_verse AS verse
       FROM paragraph_bible_refs r
       JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
       JOIN books b ON b.book_id = p.book_id
       WHERE b.book_author IN (${marks}) AND r.bible_verse IS NOT NULL`,
    )
    .all(...CANDIDATE_AUTHORS);
  const kept = new Set(
    books.filter((book) => ruling(book).verdict === 'kept').map((book) => book.id),
  );
  const keptRefs = refs.filter((ref) => kept.has(ref.bookId));
  target.run('CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  target.run('CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL)');
  target.run(
    'CREATE TABLE books (code TEXT, title TEXT, author TEXT, verdict TEXT, reason TEXT, detail TEXT, paragraphs INTEGER, refs INTEGER)',
  );
  target.run(
    `CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='${TOKENIZER}')`,
  );
  const text = source.prepare<{ readonly text: string }, [number]>(
    'SELECT content_text AS text FROM paragraphs WHERE rowid = ?',
  );
  const insertPara = target.prepare('INSERT INTO paras (id, text) VALUES (?, ?)');
  const insertRef = target.prepare('INSERT INTO refs (para, verse) VALUES (?, ?)');
  const insertBook = target.prepare('INSERT INTO books VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  const ids = [...new Set(keptRefs.map((ref) => ref.id))];
  const paragraphsOf = new Map<number, Set<number>>();
  const refsOf = new Map<number, number>();
  for (const ref of refs) {
    paragraphsOf.set(ref.bookId, (paragraphsOf.get(ref.bookId) ?? new Set()).add(ref.id));
    refsOf.set(ref.bookId, (refsOf.get(ref.bookId) ?? 0) + 1);
  }
  target.transaction(() => {
    for (const id of ids) insertPara.run(id, text.get(id)?.text ?? '');
    for (const ref of keptRefs) insertRef.run(ref.id, verseKey(ref.book, ref.chapter, ref.verse));
    for (const book of books) {
      const rule = ruling(book);
      insertBook.run(
        book.code,
        book.title,
        book.author,
        rule.verdict,
        rule.reason,
        rule.detail ?? '',
        paragraphsOf.get(book.id)?.size ?? 0,
        refsOf.get(book.id) ?? 0,
      );
    }
  })();
  target.run('CREATE INDEX refs_para ON refs (para)');
  target.run('CREATE INDEX refs_verse ON refs (verse)');
  target.run("INSERT INTO paras_fts (paras_fts) VALUES ('rebuild')");
  return { paragraphs: ids.length, refs: keptRefs.length, books: kept.size };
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
    if (books[0]?.verdict === 'doubtful') {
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
