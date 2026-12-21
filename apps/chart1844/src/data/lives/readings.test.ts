import { describe, expect, test } from 'bun:test';

import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { readingProblems } from './check.ts';
import { birth, israel, lives, reigns, rowsApart, steps } from './index.ts';
import type { Reading } from './schema.ts';

const reading = (overrides: Partial<Reading>): Reading => ({
  figure: 'the year B.C. of the league',
  axis: 158,
  reads: 161,
  by: 'Uriah Smith',
  note: 'Smith gives 161.',
  quotes: [
    {
      work: 'dar',
      ref: 'DAR 153.4',
      by: 'Uriah Smith',
      text: 'by the famous Jewish League B. C. 161.',
    },
  ],
  scriptures: [],
  ...overrides,
});

describe('a reading gives a figure its own quotes or verses print, by a reader whose words they are', () => {
  test('a figure printed in its quote, by its author, is no problem', () => {
    expect(readingProblems('league', reading({}))).toEqual([]);
  });

  test('a figure no quote prints is a problem', () => {
    expect(readingProblems('league', reading({ reads: 162 }))).toEqual([
      'league: the year B.C. of the league reads 162, printed in none of its quotes or verses',
    ]);
  });

  test('a figure only a longer number begins with is not printed', () => {
    expect(readingProblems('league', reading({ reads: 16 }))).toHaveLength(1);
  });

  test('a figure printed in words is printed', () => {
    expect(
      readingProblems(
        'eber',
        reading({
          reads: 434,
          by: 'Genesis 11:17, read plainly',
          quotes: [],
          scriptures: [{ ref: 'Genesis 11:17', text: 'four hundred and thirty-four years' }],
        }),
      ),
    ).toEqual([]);
    expect(
      readingProblems(
        'eber',
        reading({
          reads: 430,
          by: 'Genesis 11:17, read plainly',
          quotes: [],
          scriptures: [{ ref: 'Genesis 11:17', text: 'four hundred and thirty-four years' }],
        }),
      ),
    ).toHaveLength(1);
  });

  test('a reader who wrote none of its quotes is a problem', () => {
    expect(readingProblems('league', reading({ by: 'William Miller' }))).toEqual([
      'league: the year B.C. of the league reads 161, printed in none of its quotes or verses',
      'league: William Miller reads the year B.C. of the league, but no quote or verse of the reading is theirs',
    ]);
  });

  test('a verse read plainly must be one of its verses', () => {
    expect(
      readingProblems(
        'shem',
        reading({
          reads: 500,
          by: 'Genesis 5:32, read plainly',
          quotes: [],
          scriptures: [{ ref: 'Genesis 5:33', text: 'And Noah was five hundred years old' }],
        }),
      ),
    ).toHaveLength(2);
  });

  test("a figure only another's words print is not its reader's (R8)", () => {
    expect(
      readingProblems(
        'abraham',
        reading({
          figure: "Terah's age at the birth of Abram",
          axis: 130,
          reads: 60,
          by: 'Genesis 11:26, read plainly',
          quotes: [
            { work: 'asc', ref: 'ASC 51.1', by: 'Sylvester Bliss', text: 'sixty years subsequent' },
          ],
          scriptures: [{ ref: 'Genesis 11:26', text: 'And Terah lived seventy years' }],
        }),
      ),
    ).toEqual([
      "abraham: Terah's age at the birth of Abram reads 60, printed in none of its quotes or verses",
    ]);
  });

  test('a figure the axis already has is no other reading (R9)', () => {
    expect(
      readingProblems(
        'eber',
        reading({
          figure: "Eber's years after the birth of Peleg",
          axis: 430,
          reads: 430,
          by: 'Genesis 11:17, read plainly',
          quotes: [],
          scriptures: [{ ref: 'Genesis 11:17', text: 'four hundred and thirty years' }],
        }),
      ),
    ).toEqual(["eber: Eber's years after the birth of Peleg reads 430, the axis's own figure"]);
  });

  test('every reading of the line from Joshua to Christ', () => {
    const problems = [
      ...[...reigns, ...israel, birth].flatMap((record) =>
        record.readings.flatMap((each) => readingProblems(record.id, each)),
      ),
      ...rowsApart.flatMap((apart) =>
        apart.readings.flatMap((each) => readingProblems(apart.row, each)),
      ),
    ];
    expect(problems).toEqual([]);
  });

  test('every reading of the lives, the rows of the table, the events and the landmarks', () => {
    const problems = [
      ...lives.flatMap((life) => life.readings.flatMap((each) => readingProblems(life.id, each))),
      ...steps.flatMap((step) => step.readings.flatMap((each) => readingProblems(step.id, each))),
      ...events.flatMap((event) =>
        event.readings.flatMap((each) => readingProblems(event.id, each)),
      ),
      ...landmarks.flatMap((landmark) =>
        (landmark.readings ?? []).flatMap((each) => readingProblems(landmark.id, each)),
      ),
    ];
    expect(problems).toEqual([]);
  });
});
