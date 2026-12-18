import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { chartElements } from '../data/charts/index.ts';
import { periods } from '../data/index.ts';
import { entries, entryById } from './records.ts';

describe('the records', () => {
  test('every element of the charts is a record, with its notes', () => {
    const missing = chartElements.filter((element) =>
      Option.match(entryById(element.id), {
        onNone: () => true,
        onSome: (entry) => entry.notes.length !== element.notes.length,
      }),
    );
    expect(missing.map((element) => element.id)).toEqual([]);
  });

  test('an element on neither chart says so, and whose dating it is', () => {
    const neither = entries.filter((entry) =>
      Option.exists(entry.element, (element) => element.charts.length === 0),
    );
    expect(neither.map((entry) => entry.id).toSorted()).toEqual(['seven-churches', 'seven-seals']);
    for (const entry of neither) expect(entry.who).toMatch(/^On neither chart\. Uriah Smith's dat/);
  });

  test("every reckoning of Snow's, and the one signed C. S., is drawn in Snow's hand", () => {
    const snows = periods.filter((period) => /Snow|C\. S\./.test(period.reckonedBy));
    expect(snows.length).toBeGreaterThan(5);
    const other = snows.filter(
      (period) => !Option.exists(entryById(period.id), (entry) => entry.hand === 'snow'),
    );
    expect(other.map((period) => period.id)).toEqual([]);
  });
});
