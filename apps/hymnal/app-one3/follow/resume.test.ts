import { expect, test } from 'bun:test';
import { Option } from 'effect';

import type { TimedLine, Timeline } from '~/follow/timeline';

import { lineToResume } from './resume';

const line = (start: number, until: number): TimedLine => ({
  start,
  until,
  played: true,
  even: false,
  syllables: [start],
  words: [0],
});

const timeline: Timeline = {
  tempo: { microsPerQuarter: 500_000, numerator: 4, denominator: 4 },
  lines: [line(12_000, 15_000), line(15_000, 18_000), line(24_000, 27_000)],
  first: 12_000,
  end: 27_000,
};

test('Resume follow goes to the first line during the introduction, the sung line while one is sung, the next in a rest between lines and the last once all are sung', () => {
  const at = (ms: number) => Option.getOrElse(lineToResume(timeline, ms), () => -1);
  expect([0, 11_999].map(at)).toEqual([0, 0]);
  expect([12_000, 16_000, 25_000].map(at)).toEqual([0, 1, 2]);
  expect([18_000, 23_999].map(at)).toEqual([2, 2]);
  expect([27_000, 60_000].map(at)).toEqual([2, 2]);
});
