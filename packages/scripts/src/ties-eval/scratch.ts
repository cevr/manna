import { Database } from 'bun:sqlite';

import { verseKey } from './cocite.ts';
import { anyOf, contentWords } from './words.ts';

/** The pioneer line as the co-citation legs read it, by the corpus's author names: a provisional
 *  filter (plan.md, Decisions), printed with every run that uses it. */
export const PIONEER_AUTHORS: readonly string[] = [
  'Ellen Gould White',
  'Ellen G. White Estate',
  'Uriah Smith',
  'Stephen Nelson Haskell',
  'S.N. Haskell, Wm. Ings, J.H. Durland',
  'John Nevins Andrews',
  'James Springer White',
  'Joseph Harvey Waggoner',
  'John Norton Loughborough',
  'Joseph Bates',
  'Alonzo Trevier Jones',
  'Ellet Joseph Waggoner',
  'William Warren Prescott',
  'William Miller',
  'Josiah Litch',
  'Sylvester Bliss',
  'Joshua V. Himes',
  'Signs of the Times [J.V. Himes]',
  'Charles Fitch',
  'Apollos Hale',
  'George Storrs',
  'Nathan(iel) N. Whiting',
  'Owen Russel Loomies Crosier (Crozier)',
];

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
  readonly book: number;
  readonly chapter: number;
  readonly verse: number;
}

/** Copies every pioneer-line paragraph that cites a verse out of an egw-paragraphs.db into
 *  `target`: its text under a stemmed word index, and the verses it cites. */
export const buildPioneer = (source: Database, target: Database, authors: readonly string[]) => {
  const marks = authors.map(() => '?').join(', ');
  const refs = source
    .query<RefRow, string[]>(
      `SELECT p.rowid AS id, r.bible_book AS book, r.bible_chapter AS chapter, r.bible_verse AS verse
       FROM paragraph_bible_refs r
       JOIN paragraphs p ON p.book_id = r.para_book_id AND p.ref_code = r.para_ref_code
       JOIN books b ON b.book_id = p.book_id
       WHERE b.book_author IN (${marks}) AND r.bible_verse IS NOT NULL`,
    )
    .all(...authors);
  target.run('CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  target.run('CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL)');
  target.run(
    `CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='${TOKENIZER}')`,
  );
  const text = source.prepare<{ readonly text: string }, [number]>(
    'SELECT content_text AS text FROM paragraphs WHERE rowid = ?',
  );
  const insertPara = target.prepare('INSERT INTO paras (id, text) VALUES (?, ?)');
  const insertRef = target.prepare('INSERT INTO refs (para, verse) VALUES (?, ?)');
  const ids = [...new Set(refs.map((ref) => ref.id))];
  target.transaction(() => {
    for (const id of ids) insertPara.run(id, text.get(id)?.text ?? '');
    for (const ref of refs) insertRef.run(ref.id, verseKey(ref.book, ref.chapter, ref.verse));
  })();
  target.run('CREATE INDEX refs_para ON refs (para)');
  target.run('CREATE INDEX refs_verse ON refs (verse)');
  target.run("INSERT INTO paras_fts (paras_fts) VALUES ('rebuild')");
  return { paragraphs: ids.length, refs: refs.length };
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
