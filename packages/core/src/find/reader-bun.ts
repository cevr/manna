import type { Database } from 'bun:sqlite';
import { Option } from 'effect';
import {
  FIND_WIDTH,
  keyVerse,
  nearest,
  verseKey,
  type FindReader,
  type IndexedParagraph,
} from './rank.js';
import { anyOf, contentWords } from './words.js';

/** BM25 over the stemmed verse index for any of the query's content words, best first; only
 *  the book's verses when one is asked. */
export const looseVerses =
  (db: Database) =>
  (
    query: string,
    limit: number,
    book: Option.Option<number> = Option.none(),
  ): readonly number[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    if (Option.isSome(book)) {
      return db
        .query<{ readonly key: number }, [string, number, number, number]>(
          'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? AND rowid BETWEEN ? AND ? ORDER BY bm25(verses_fts) LIMIT ?',
        )
        .all(match, verseKey(book.value, 0, 0), verseKey(book.value, 999, 999), limit)
        .map((row) => row.key);
    }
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
  (query: string, limit: number): readonly number[] => {
    const match = anyOf(contentWords(query));
    if (match === '') return [];
    return db
      .query<{ readonly id: number }, [string, number]>(
        'SELECT rowid AS id FROM paras_fts WHERE paras_fts MATCH ? ORDER BY bm25(paras_fts) LIMIT ?',
      )
      .all(match, limit)
      .map((row) => row.id);
  };

/** The verses one pioneer paragraph cites. */
export const refsOf = (db: Database): ((paragraph: number) => readonly number[]) => {
  const statement = db.prepare<{ readonly verse: number }, [number]>(
    'SELECT verse FROM refs WHERE para = ? ORDER BY verse',
  );
  return (paragraph) => statement.all(paragraph).map((row) => row.verse);
};

/** Each verse a paragraph quotes and names nowhere, with where in its text the quoted words start. */
export const quotedOf = (db: Database): ((paragraph: number) => ReadonlyMap<number, number>) => {
  const statement = db.prepare<{ readonly verse: number; readonly at: number }, [number]>(
    "SELECT verse, at FROM refs WHERE para = ? AND kind = 'quoted' ORDER BY verse",
  );
  return (paragraph) => new Map(statement.all(paragraph).map((row) => [row.verse, row.at]));
};

/** Who wrote a paragraph by the index's `writer`, which is empty where its book's author did. */
export const writerIn = (writer: string): Option.Option<string> =>
  Option.liftPredicate(writer, (name) => name !== '');

/** A pioneer paragraph as the index holds it: its ref, its book, and its `writerIn`. */
interface ParagraphRow {
  readonly ref: string;
  readonly book: number;
  readonly writer: string;
}

/** One pioneer paragraph by its id. */
export const paragraphOf = (db: Database) => {
  const statement = db.prepare<ParagraphRow, [number]>(
    'SELECT ref, book, writer FROM paras WHERE id = ?',
  );
  return (id: number): Option.Option<IndexedParagraph> =>
    Option.map(Option.fromNullishOr(statement.get(id)), ({ writer, ...row }) => ({
      ...row,
      writer: writerIn(writer),
    }));
};

/** Every printing of a paragraph's text, the earliest first, itself among them. */
export const printingsOf = (db: Database): ((paragraph: number) => readonly number[]) => {
  const statement = db.prepare<{ readonly id: number }, [number]>(
    'SELECT id FROM paras WHERE witness = (SELECT witness FROM paras WHERE id = ?) ORDER BY place',
  );
  return (paragraph) => statement.all(paragraph).map((row) => row.id);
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

/** The search's reader over an opened verse index and pioneer index. */
export const readerOf = (verses: Database, pioneer: Database): FindReader => {
  const keys = [...versesOf(verses).keys()];
  const texts = versesOf(verses);
  const blob = verses
    .query<{ readonly width: number; readonly data: Uint8Array }, []>(
      'SELECT width, data FROM vectors',
    )
    .get();
  const matrix = new Int8Array(blob?.data.slice().buffer ?? new ArrayBuffer(0));
  const width = blob?.width ?? FIND_WIDTH;
  const rows = new Map<number, { from: number; to: number }>();
  keys.forEach((key, row) => {
    const [book] = keyVerse(key);
    const range = rows.get(book) ?? { from: row, to: row };
    range.to = row + 1;
    rows.set(book, range);
  });
  const loose = looseVerses(verses);
  const matches = verses.prepare<{ readonly key: number }, [string, number]>(
    'SELECT rowid AS key FROM verses_fts WHERE verses_fts MATCH ? AND rowid = ?',
  );
  return {
    loose,
    nearest: (vector, limit, book) => {
      const range = Option.match(book, {
        onNone: () => ({ from: 0, to: keys.length }),
        onSome: (want) => rows.get(want) ?? { from: 0, to: 0 },
      });
      return nearest({ matrix, dims: width, query: vector, k: limit, ...range }).map(
        (row) => keys[row] ?? 0,
      );
    },
    paragraphs: looseParagraphs(pioneer),
    refsOf: refsOf(pioneer),
    quotedOf: quotedOf(pioneer),
    printingsOf: printingsOf(pioneer),
    matches: (word, key) => matches.all(anyOf([word]), key).length > 0,
    verseText: (key) => texts.get(key) ?? '',
    paragraph: paragraphOf(pioneer),
  };
};
