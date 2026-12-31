import { Effect, Schema } from 'effect';

import { questionsOf } from '../content/questions.ts';
import { RecordBlock, recordFile } from '../content/record.ts';
import type { ReadChapter } from '../content/schema.ts';
import { passagesOf, slugOf } from './blocks.ts';
import { readContent } from './read-content.ts';
import { type Content, compileSite } from './site.ts';
import { decodeJsonl } from './source.ts';

/** The chapters of the old books the unit tests read: some with questions that have their places, one whose questions have none, and those whose titles name a note. */
export const CHAPTERS = [
  { book: 'cis', n: 1 },
  { book: 'gc', n: 3 },
  { book: 'pk', n: 37 },
  { book: 'pk', n: 39 },
  { book: 'sdp', n: 5 },
  { book: 'sdp', n: 3 },
  { book: 'ssp', n: 16 },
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
const chapterFiles: ReadonlyArray<string> = [
  ...[...CHAPTERS, ...QUOTED].map(({ book, n }) => recordFile.chapter(book, n)),
  questionsOf.chapter('gc', 3),
];

/** The committed content as it is, for the laws to hold: of the questions written by chapters, those on one. */
export const content = readContent((file) => chapterFiles.includes(file));

export const textOf = (file: string) => content.get(file) ?? '';

/** The folder of a written lesson, and its record in the garden, by the lesson's number. */
const LESSON = /^(?:garden\/)?lessons\/(\d{3})/;

/**
 * The content with one file's words changed and one written lesson in it, the file's own or lesson 33,
 * the rest only planned: what a change is refused with costs the same however many lessons are written.
 */
export const contentWith = (file: string, change: (text: string) => string): Content => {
  const [, kept = '033'] = LESSON.exec(file) ?? [];
  return new Map(
    [...content, [file, change(textOf(file))] as const].filter(
      ([each]) => (LESSON.exec(each)?.[1] ?? kept) === kept,
    ),
  );
};

/** What the compiler says of the content with one file's words changed: the message it refuses with, or none. */
export const refusalOf = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileSite(contentWith(file, change)).pipe(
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

const cellsOf = (record: Exclude<RecordBlock, { readonly _tag: 'Heading' }>) => {
  if (record._tag === 'Table') return record.rows.flat();
  return [record.runs];
};

/**
 * The Study law on one chapter: what of its study breaks it. Every question has a passage, whose
 * blocks are the chapter's own and follow one another; every answer's words are there, as the
 * chapter's record is stored in `from`, and are marked in a block of that passage. A block marked for
 * a question outside its passage, or with none of its answer's words, is a fault.
 */
export const studyFaults = (from: Content, { book, n, text, passages }: ReadChapter) => {
  const file = recordFile.chapter(book.id, n);
  const [, ...lines] = (from.get(file) ?? '').split('\n');
  const stored = new Map(
    Effect.runSync(decodeJsonl(file, lines.join('\n'), RecordBlock)).flatMap(({ record }) => {
      if (record._tag === 'Heading') return [];
      const cells = cellsOf(record);
      return [
        [slugOf(record.ref), cells.map((runs) => runs.map((run) => run.text).join('')).join('\n')],
      ] as const;
    }),
  );
  const ids = text.map((block) => ('ref' in block && 'id' in block && block.id) || '');
  const lettersOf = (words: string) => words.replace(/[^\p{L}\d]/gu, '');
  const marks = text.flatMap((block, at) => {
    const runs = passagesOf(block).flat();
    return [...new Set(runs.flatMap((run) => run.answers ?? []))].map((id) => ({
      id,
      block: ids[at] ?? '',
      lit: lettersOf(
        runs
          .filter((run) => run.answers?.includes(id) === true)
          .map((run) => `${run.before ?? ''}${run.text}${run.after ?? ''}`)
          .join(''),
      ),
    }));
  });
  const strays = marks
    .filter(
      ({ id, block, lit }) =>
        !passages.some(
          ({ blocks, asks }) =>
            blocks.includes(block) &&
            asks.some(
              (ask) => ask.id === id && ask.words.some((each) => lit.includes(lettersOf(each))),
            ),
        ),
    )
    .map(
      ({ id, block, lit }) =>
        `${book.id} ${String(n)} ${id}: marked where its answer is not, at ${block}: ${lit}`,
    );
  const faults = passages.flatMap(({ blocks, asks }) => {
    const first = ids.indexOf(blocks[0] ?? '-');
    const isWhole =
      first >= 0 && blocks.every((id, at) => stored.has(id) && ids[first + at] === id);
    const says = blocks.map((id) => stored.get(id) ?? '');
    return [
      ...[`no passage at ${blocks.join(', ')}`].filter(() => !isWhole || asks.length === 0),
      ...asks.flatMap(({ id, words }) =>
        words
          .filter(
            (each) =>
              !says.some((said) => said.includes(each)) ||
              !marks.some((mark) => mark.id === id && mark.lit.includes(lettersOf(each))),
          )
          .map((each) => `${book.id} ${String(n)} ${id}: ${each}`),
      ),
    ];
  });
  return [...faults, ...strays];
};
