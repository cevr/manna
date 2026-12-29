import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import type { BookId } from '../content/schema.ts';
import { askedBook, askedBooks } from './asked.ts';
import { content, textOf } from './fixtures.ts';
import { readSheets, titleCase } from './questions.ts';
import { linesOf, sectionNamed, sectionsOf, tableOf } from './source.ts';

const DANIEL = textOf('sdp-questions/questions.jsonl');
const NOTES = textOf('cis-questions/cis-teachers-notes.md');

/** A book's questions as they are committed, or as they would be with other words for its file of them. */
const sheetsOf = (book: BookId, words?: string) =>
  Effect.gen(function* () {
    const asked = Option.getOrThrow(askedBook(yield* askedBooks(content), book));
    const [file = ''] = asked.files;
    return yield* readSheets(new Map([...content, [file, words ?? textOf(file)]]), asked, () => '');
  });
const daniel = Effect.runSync(sheetsOf('sdp'));
const patmos = Effect.runSync(sheetsOf('ssp'));
const cross = Effect.runSync(sheetsOf('cis'));

/** The counts by chapter a Markdown table of the sources gives: its first column's label and its items. */
const counts = (file: string, title: RegExp, header: ReadonlyArray<string>, column: number) => {
  const { sections } = sectionsOf(linesOf(file, textOf(file)), [2]);
  return Effect.runSync(
    Effect.flatMap(sectionNamed(file, sections, title), (section) => tableOf(section, header)),
  )
    .filter((row) => /^[IVXL]+(?:\.|$)/.test(row.cells[0] ?? ''))
    .map((row) => [row.cells[0]?.replace(/\..*$/, '') ?? '', Number(row.cells[column])]);
};

describe('the questions', () => {
  test('on Daniel are the 642 the recovery counted, chapter by chapter', () => {
    const told = counts(
      'sdp-questions/README.md',
      /^Counts$/,
      ['Chapter', 'Items', 'Last printed number', 'Without a refcode'],
      1,
    );
    expect(told.length).toBe(18);
    expect<unknown>(daniel.map((sheet) => [sheet.label, sheet.questions.length])).toEqual(told);
    expect(daniel.reduce((sum, sheet) => sum + sheet.questions.length, 0)).toBe(642);
  });

  test('on Patmos are the 797 research 01 counted in the corpus, chapter by chapter', () => {
    const told = counts(
      'research/01-ssp-questions.md',
      /^3\. Counts by chapter$/,
      [
        'Chapter',
        'Body (SSP)',
        'Questions (SSP)',
        'Paras',
        'Items',
        'Questions',
        'Items per para',
        'Questions per item',
        'Words per question',
        'Items inside one para (aligned)',
        'Commands',
      ],
      4,
    );
    expect(told.length).toBe(24);
    expect<unknown>(patmos.map((sheet) => [sheet.label, sheet.questions.length])).toEqual(told);
    expect(patmos.reduce((sum, sheet) => sum + sheet.questions.length, 0)).toBe(797);
  });

  test('on the Cross are 824 with 215 exercises in 50 chapters, every part answered from the book', () => {
    const items = cross.flatMap((sheet) => [...sheet.questions, ...sheet.exercises]);
    expect(cross.length).toBe(50);
    expect(cross.reduce((sum, sheet) => sum + sheet.questions.length, 0)).toBe(824);
    expect(cross.reduce((sum, sheet) => sum + sheet.exercises.length, 0)).toBe(215);
    expect(
      items.filter((item) =>
        item.answers.some((answer) => !answer.ref.startsWith('CIS ') || answer.words.length === 0),
      ),
    ).toEqual([]);
  });

  test('carry a chapter’s notes for the teacher, and none where there are none', () => {
    expect(cross[0]?.teacher).toContain('Bethesda');
    expect(cross[1]?.teacher).toBe('');
    expect(cross.filter((sheet) => sheet.teacher !== '').length).toBe(
      NOTES.match(/^## Chapter /gm)?.length ?? 0,
    );
  });

  test('are refused by their line when one is lost or no longer reads', () => {
    const lines = DANIEL.split('\n');
    const refusal = (words: ReadonlyArray<string>) =>
      Effect.runSync(
        sheetsOf('sdp', words.join('\n')).pipe(
          Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
        ),
      );
    expect(refusal(lines.toSpliced(4, 1))).toBe(
      'content/sdp-questions/questions.jsonl:5: expected item 5 of chapter I, found 6',
    );
    expect(refusal(lines.toSpliced(4, 1, '{"chapter":"I"}'))).toStartWith(
      'content/sdp-questions/questions.jsonl:5: ',
    );
  });
});

describe('a title printed in capitals', () => {
  test.each([
    ['THE SEER OF PATMOS', 'The Seer of Patmos'],
    ['WHO IS WORTHY TO OPEN THE BOOK?', 'Who is Worthy to Open the Book?'],
    ['THE THREE ANGELS’ MESSAGES', 'The Three Angels’ Messages'],
  ])('%s', (printed, shown) => {
    expect(titleCase(printed)).toBe(shown);
  });
});
