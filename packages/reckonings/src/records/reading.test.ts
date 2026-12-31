import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { elementsOf, entryById, reckoningsOf } from './whole.ts';

describe('the comparison of reckoners', () => {
  test('a period with several reckoners lists each with its start and end', () => {
    const entry = Option.getOrThrow(entryById('2520-miller'));
    const rows = reckoningsOf(entry).map((row) => `${row.who}: ${row.from} to ${row.to}`);
    expect(rows).toEqual([
      'William Miller: 677 B.C. to 1843',
      'Samuel S. Snow: 677 B.C. to 1844',
      'Hiram Edson: 723 B.C. to 1798',
    ]);
  });

  test('a reckoner of the same period opens the same comparison', () => {
    const from = (id: string) =>
      reckoningsOf(Option.getOrThrow(entryById(id))).map((row) => row.id);
    expect(from('2300-snow')).toEqual(from('2300-miller'));
    expect(from('2300-miller')).toEqual(['2300-miller', '2300-snow']);
  });

  test("a period's box reaches the chart elements that stand for it, which are not drawn apart", () => {
    const of = (id: string) => elementsOf(Option.getOrThrow(entryById(id))).map((each) => each.id);
    expect(of('2520-snow')).toContain('seven-times');
    expect(of('1335-snow')).toContain('daniel-twelve');
    expect(of('rome-666')).toContain('league-158');
    expect(of('1260')).toEqual(expect.arrayContaining(['little-horn-papal', 'sea-beast']));
  });

  test('a period one reckoner counted, and a chart element, have no comparison', () => {
    expect(reckoningsOf(Option.getOrThrow(entryById('1260')))).toHaveLength(1);
    expect(reckoningsOf(Option.getOrThrow(entryById('goat')))).toEqual([]);
  });
});
