import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { chartElements } from '../data/charts/index.ts';
import { periods, questions, toCome } from '../data/index.ts';
import { quotesFrom } from './body.ts';
import { entries, entryById } from './whole.ts';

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

  test('every event to come is a record with no span and no year, read with who taught it', () => {
    for (const event of toCome) {
      const entry = Option.getOrThrow(entryById(event.id));
      expect(entry.kind).toBe('event');
      expect(Option.isNone(entry.span)).toBe(true);
      expect(entry.from).toBe('');
      expect(entry.line).toBe(event.depth.line);
      expect(entry.bearings).toEqual(event.bearings);
      for (const quote of event.quotes) expect(entry.who).toContain(quote.by);
    }
  });

  test('every paragraph a record cites has the words quoted from it, but one cited for its printing alone', () => {
    const wordless = entries.flatMap((entry) =>
      entry.cited
        .filter((cited) => quotesFrom(entry, cited).length === 0)
        .filter((cited) => !Option.exists(entry.printed, (printed) => printed.ref === cited.ref))
        .map((cited) => `${entry.id}: ${cited.ref}`),
    );
    expect(wordless).toEqual([]);
  });

  test('every question is a record carrying its findings as the data states them', () => {
    for (const question of questions) {
      const entry = Option.getOrThrow(entryById(question.id));
      expect(entry.kind).toBe('question');
      expect(entry.title).toBe(question.question);
      expect(entry.findings).toEqual(question.findings);
      expect(Option.isNone(entry.span)).toBe(true);
    }
  });
});
