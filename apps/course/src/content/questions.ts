/**
 * What a book's questions are written as, under `content/<book>-questions/`. A folder with a
 * `book.json` is a book that asks questions, and nothing else says so.
 *
 * - `book.json`: whose the questions are, and for a guide still being written its chapters by class.
 * - `*.jsonl`: the questions, a numbered item a line. A guide written by chapters has a file for
 *   each, `003.jsonl`.
 */
import { Schema } from 'effect';

import { BookId } from './schema.ts';

const Text = Schema.NonEmptyString;
const Chapters = Schema.Array(Schema.Int);

/** What decides how many questions a chapter has: the classes of the plan. */
export const CLASSES = ['core', 'supporting', 'background'] as const;
export type Class = (typeof CLASSES)[number];

/** The chapters a guide is to have questions on, each under its class, and those that are written whole. */
const Scope = Schema.Struct({
  core: Chapters,
  supporting: Chapters,
  background: Chapters,
  written: Chapters,
});

/** What a learner's sheet of the book says in words of its own: the line it opens with, where `{chapter}` is its number, the name of its questions, and whose they are. */
const Sheet = Schema.Struct({ opening: Text, questions: Text, whose: Text });

/**
 * `printed` questions are the author's own, with no answers. `written` ones are ours, each with the
 * words of the book that answer it; without a `scope` they are on every chapter of the book.
 */
export const Declaration = Schema.Struct({
  book: BookId,
  asked: Schema.Literals(['printed', 'written']),
  scope: Schema.optionalKey(Scope),
  sheet: Schema.optionalKey(Sheet),
});
export type Declaration = typeof Declaration.Type;

/** An item the author printed. */
export const PrintedItem = Schema.Struct({
  chapter: Text,
  title: Schema.optionalKey(Text),
  section: Schema.optionalKey(Text),
  n: Schema.Int,
  text: Text,
  refcode: Schema.NullOr(Text),
  page: Schema.Int,
  doubtful: Schema.optionalKey(Schema.Boolean),
  also: Schema.optionalKey(Schema.Union([Text, Schema.Array(Text)])),
  note: Schema.optionalKey(Text),
});

/** A question of ours. */
const WrittenPart = Schema.Struct({
  question: Text,
  /** The answer in our own words. */
  reply: Schema.optionalKey(Text),
  /** The paragraphs that answer it, by the corpus's own references, `; ` between two. */
  refcode: Text,
  /** The words of those paragraphs that answer it, just as they stand there. */
  answer: Schema.NonEmptyArray(Text),
  /** The places of the Bible those paragraphs give for it, as they print them. */
  verses: Schema.optionalKey(Schema.NonEmptyArray(Text)),
});

/** An item of ours: a question and those that go on from it. */
export const WrittenItem = Schema.Struct({
  chapter: Schema.Int,
  chapter_title: Schema.optionalKey(Text),
  n: Schema.Int,
  kind: Schema.optionalKey(Schema.Literals(['question', 'table'])),
  text: Schema.optionalKey(Text),
  parts: Schema.NonEmptyArray(WrittenPart),
});
export type WrittenItem = typeof WrittenItem.Type;

/** A file of one chapter's questions. */
export const CHAPTER_FILE = /^(\w+)-questions\/(\d{3})\.jsonl$/;

/** Where a book's questions are, under `content/`. */
export const questionsOf = {
  folder: (book: BookId) => `${book}-questions/`,
  declaration: (book: BookId) => `${book}-questions/book.json`,
  chapter: (book: BookId, n: number) => `${book}-questions/${String(n).padStart(3, '0')}.jsonl`,
} as const;
