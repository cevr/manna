import { Effect, Schema } from 'effect';

import { recordFile } from '../content/record.ts';
import { readContent } from './read-content.ts';
import { compileSite } from './site.ts';

/** The chapters of the old books the unit tests read: the one with questions, and those whose titles name a note. */
export const CHAPTERS = [
  { book: 'cis', n: 1 },
  { book: 'pk', n: 37 },
  { book: 'pk', n: 39 },
  { book: 'sdp', n: 5 },
] as const;
/** The chapters the notes quote, which their quotations are held to. */
const QUOTED = [
  { book: 'sdp', n: 2 },
  { book: 'sdp', n: 3 },
  { book: 'sdp', n: 4 },
  { book: 'ssp', n: 15 },
  { book: 'ssp', n: 17 },
  { book: 'ssp', n: 19 },
  { book: 'pp', n: 10 },
  { book: 'pk', n: 43 },
  { book: 'gc', n: 21 },
  { book: 'dar', n: 2 },
  { book: 'dar', n: 26 },
  { book: 'dar', n: 28 },
] as const;
const chapterFiles = [...CHAPTERS, ...QUOTED].map(({ book, n }) => recordFile.chapter(book, n));

/** The committed content as it is, for the laws to hold. */
export const content = readContent((file) => chapterFiles.includes(file));

export const textOf = (file: string) => content.get(file) ?? '';

/** What the compiler says of the content with one file's words changed: the message it refuses with, or none. */
export const refusalOf = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileSite(new Map([...content, [file, change(textOf(file))]])).pipe(
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );

/** The number of the first line of `file` that holds `words`. */
export const lineOf = (file: string, words: string) =>
  textOf(file)
    .split('\n')
    .findIndex((line) => line.includes(words)) + 1;

/** A hand-edited JSON file's text, written and read. */
export const jsonOf = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));
export const recordOf = Schema.decodeSync(
  Schema.fromJsonString(Schema.Record(Schema.String, Schema.Unknown)),
);
