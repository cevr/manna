import type { Database } from 'bun:sqlite';
import { refsOf } from '@manna/core/find/bun';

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

/** The cited verses of each pioneer paragraph that cites `verse`. */
export const citingOf = (db: Database): ((verse: number) => readonly (readonly number[])[]) => {
  const paras = db.prepare<{ readonly para: number }, [number]>(
    'SELECT DISTINCT para FROM refs WHERE verse = ?',
  );
  const refs = refsOf(db);
  return (verse) => paras.all(verse).map((row) => refs(row.para));
};
