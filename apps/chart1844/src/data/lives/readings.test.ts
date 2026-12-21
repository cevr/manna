import { describe, expect, test } from 'bun:test';

import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { readingProblems } from './check.ts';
import { lives, steps } from './index.ts';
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
    ).toHaveLength(1);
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
