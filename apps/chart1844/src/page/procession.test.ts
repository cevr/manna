import { describe, expect, test } from 'bun:test';

import { questions, toCome } from '../data/index.ts';
import { procession, questionsAt } from './procession.ts';

const ids = procession.flatMap((phase) => phase.rows.flatMap((row) => row.ids));

describe('the procession of the events to come', () => {
  test('every event stands once, in five phases, the reading order kept but where no order is stated', () => {
    expect(ids.toSorted()).toEqual(toCome.map((event) => event.id).toSorted());
    expect(procession.map((phase) => phase.name)).toEqual([
      'Before probation closes',
      'The time of trouble and the plagues',
      'The advent',
      'The thousand years',
      'The end of sin and the earth made new',
    ]);
    const orderOf = (id: string) => toCome.find((event) => event.id === id)?.order ?? 0;
    const rows = procession.flatMap((phase) => phase.rows);
    const lasts = rows.map((row) => Math.max(...row.ids.map(orderOf)));
    expect(lasts).toEqual(lasts.toSorted((a, b) => a - b));
  });

  test('two events with no order stated between them stand side by side', () => {
    const unordered = toCome.flatMap((event) =>
      event.bearings
        .filter((bearing) => bearing.relation === 'order not stated')
        .map((bearing) => [event.id, bearing.event] as const),
    );
    expect(unordered.length).toBeGreaterThan(0);
    const rows = procession.flatMap((phase) => phase.rows);
    for (const [a, b] of unordered) {
      const row = rows.find((each) => each.ids.includes(a));
      expect(row?.ids).toContain(b);
      expect(row?.unordered).toBe(true);
    }
    for (const row of rows.filter((each) => each.ids.length === 1))
      expect(row.unordered).toBe(false);
  });

  test('the questions are asked from the plagues and the advent, and each is asked somewhere', () => {
    expect(questionsAt('seven-last-plagues')).toEqual(['plagues-length']);
    expect(questionsAt('second-advent').toSorted()).toEqual([
      'day-reckoned',
      'tabernacles-antitype',
    ]);
    const asked = toCome.flatMap((event) => questionsAt(event.id));
    expect(asked.toSorted()).toEqual(questions.map((question) => question.id).toSorted());
  });

  test('past the rule nothing is measured: no phase or event names a year, a date or a length', () => {
    const named = [...procession.map((phase) => phase.name), ...toCome.map((event) => event.title)];
    for (const name of named) expect(name).not.toMatch(/\d|B\.C\.|A\.D\./);
    for (const event of toCome) {
      expect(Object.keys(event)).not.toContain('span');
      expect(Object.keys(event)).not.toContain('year');
    }
  });
});
