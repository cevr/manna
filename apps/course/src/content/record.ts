/**
 * What a chapter exported from the corpus is written as, under `content/books/`. The export writes
 * these and the build decodes them, so neither can drift from the other.
 *
 * - `index.jsonl`: a line for each book, with its edition and its chapters in order.
 * - `<book>/NNN.jsonl`: a chapter, its first line saying which, then a line for each block of it.
 * - `verses.jsonl`: a line for each chapter of the Bible that is cited, with the cited verses.
 */
import { Schema } from 'effect';

import { BookId, Run } from './schema.ts';

/** A place in a printed book: its page, and the paragraph of it where one is meant: `15.1`. */
const Place = Schema.String.check(Schema.isPattern(/^\d+(?:\.\d+)?$/));

const IndexedChapter = Schema.Struct({
  /** Its place in the book, from 1. */
  n: Schema.Int,
  /** The number the book prints, which one book begins again in its second part. */
  printed: Schema.Int,
  title: Schema.String,
  section: Schema.optionalKey(Schema.String),
  supplied: Schema.optionalKey(Schema.Literal(true)),
  /** The first and the last paragraph that has a reference. */
  first: Place,
  last: Place,
});
export type IndexedChapter = typeof IndexedChapter.Type;

export const IndexedBook = Schema.Struct({
  id: BookId,
  /** The corpus's own number for the edition. */
  corpus: Schema.Int,
  edition: Schema.String,
  chapters: Schema.Array(IndexedChapter),
});
export type IndexedBook = typeof IndexedBook.Type;

export const ChapterHead = Schema.Struct({ book: BookId, n: Schema.Int, title: Schema.String });

/** A block of a chapter as the corpus has it. `ref` is empty where the corpus gives none. */
export const RecordBlock = Schema.Union([
  Schema.TaggedStruct('Heading', { text: Schema.String }),
  Schema.TaggedStruct('Words', {
    ref: Schema.String,
    poem: Schema.optionalKey(Schema.Literal(true)),
    runs: Schema.Array(Run),
  }),
  Schema.TaggedStruct('Table', {
    ref: Schema.String,
    head: Schema.Array(Schema.String),
    rows: Schema.Array(Schema.Array(Schema.Array(Run))),
  }),
]);
export type RecordBlock = typeof RecordBlock.Type;

export const CitedChapter = Schema.Struct({
  /** `1-corinthians-13`, as a link names it. */
  id: Schema.String,
  name: Schema.String,
  /** Whether every verse of it is here, so that a link may name the whole chapter. */
  whole: Schema.Boolean,
  verses: Schema.Array(Schema.Struct({ n: Schema.Int, text: Schema.String })),
});
export type CitedChapter = typeof CitedChapter.Type;

/** Where the records are, under `content/`. */
export const recordFile = {
  index: 'books/index.jsonl',
  verses: 'books/verses.jsonl',
  chapter: (book: BookId, n: number) => `books/${book}/${String(n).padStart(3, '0')}.jsonl`,
} as const;

/**
 * A type and its antitype as a line of `garden/types/<note>.jsonl`. A verse is named as it is read,
 * `Jeremiah 51:7`; `said` is `the Bible` or the writer who calls it a type, `sources` are paragraphs
 * such as `SSP 304.2`, and `quote` is the sentence of one of them that says it.
 */
export const TypeRecord = Schema.Struct({
  type: Schema.String,
  antitype: Schema.String,
  typeVerses: Schema.Array(Schema.String),
  antitypeVerses: Schema.Array(Schema.String),
  said: Schema.String,
  sources: Schema.Array(Schema.String),
  quote: Schema.optionalKey(Schema.String),
});
