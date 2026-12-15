import { readCitations, type CitationPlace, type CitationReading } from '@manna/core/local-book';
import { Database } from 'bun:sqlite';
import { Effect, Option, Schema } from 'effect';

/** The corpus could not be read as the measurement needs it. */
export class CorpusError extends Schema.TaggedError<CorpusError>()('CorpusError', {
  message: Schema.String,
}) {}

/** One paragraph as the measurement reads it. */
export interface Paragraph {
  readonly ref: string;
  readonly puborder: number;
  readonly text: string;
  readonly nodes: string;
}

const Rows = Schema.Array(
  Schema.Struct({
    ref_code: Schema.String,
    puborder: Schema.Finite,
    content_text: Schema.String,
    nodes_json: Schema.String,
  }),
);
const decodeRows = Schema.decodeUnknownSync(Rows);

const paragraphsOf = (
  database: Database,
  sql: string,
  ...params: readonly (string | number)[]
): readonly Paragraph[] =>
  decodeRows(database.query(sql).all(...params)).map((row) => ({
    ref: row.ref_code,
    puborder: row.puborder,
    text: row.content_text,
    nodes: row.nodes_json,
  }));

const COLUMNS = 'ref_code, puborder, content_text, nodes_json';

/** A database file opened read-only and immutable, so no byte of it or its side files moves. */
export const withCorpus = <A, E>(
  filename: string,
  use: (database: Database) => Effect.Effect<A, E>,
): Effect.Effect<A, E | CorpusError> =>
  Effect.acquireUseRelease(
    Effect.try({
      try: () =>
        new Database(`file:${filename.split('/').map(encodeURIComponent).join('/')}?immutable=1`, {
          readonly: true,
        }),
      catch: (cause) => CorpusError.make({ message: `cannot open ${filename}: ${String(cause)}` }),
    }),
    use,
    (database) => Effect.sync(() => database.close()),
  );

/** A book's paragraphs that carry a platform Scripture link, in reading order. */
export const linkedParagraphs = (database: Database, book: number): readonly Paragraph[] =>
  paragraphsOf(
    database,
    `select ${COLUMNS} from paragraphs where book_id = ? and nodes_json like '%ScriptureRef%' order by puborder`,
    book,
  );

/** Every paragraph of a book, in reading order. */
export const allParagraphs = (database: Database, book: number): readonly Paragraph[] =>
  paragraphsOf(
    database,
    `select ${COLUMNS} from paragraphs where book_id = ? order by puborder`,
    book,
  );

/** One paragraph by its book and ref code. */
export const paragraphAt = (
  database: Database,
  book: number,
  ref: string,
): Option.Option<Paragraph> =>
  Option.fromUndefinedOr(
    paragraphsOf(
      database,
      `select ${COLUMNS} from paragraphs where book_id = ? and ref_code = ?`,
      book,
      ref,
    )[0],
  );

/** How many paragraphs before one the reader reads first, for the chapter they cite last. */
export const CONTEXT = 5;

/** A paragraph read as the local-book tool reads a book: the paragraphs before it first, so
 *  a relative citation starts from the chapter they cited last. */
export const readInContext = (
  database: Database,
  book: number,
  paragraph: Paragraph,
  textOf: (at: Paragraph) => string,
): CitationReading => {
  const before = paragraphsOf(
    database,
    `select ${COLUMNS} from paragraphs where book_id = ? and puborder < ? order by puborder desc limit ?`,
    book,
    paragraph.puborder,
    CONTEXT,
  ).toReversed();
  let place: Option.Option<CitationPlace> = Option.none();
  for (const earlier of before) place = readCitations(textOf(earlier), place).place;
  return readCitations(textOf(paragraph), place);
};

/** Whether the KJV in a bible.db holds a verse. */
export const kjvHas = (database: Database, book: number, chapter: number, verse: number): boolean =>
  database
    .query(
      "select 1 from verses where version_code = 'KJV' and book = ? and chapter = ? and verse = ?",
    )
    .all(book, chapter, verse).length > 0;
