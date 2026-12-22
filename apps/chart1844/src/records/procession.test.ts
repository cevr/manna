import { describe, expect, test } from 'bun:test';

import { questions, toCome } from '../data/index.ts';
import { openingOrder } from '../data/to-come/order.ts';
import {
  differencesOf,
  drawnIn,
  notesOf,
  procession,
  questionsAt,
  relationSaid,
} from './procession.ts';

const ids = procession.flatMap((phase) => phase.rows.flatMap((row) => row.ids));
const rows = procession.flatMap((phase) => phase.rows);
const { differ, opensFirst } = openingOrder(toCome);
const titleOf = (id: string) => toCome.find((event) => event.id === id)?.title ?? id;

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
  });

  test("the procession keeps the data's order for every event: read row by row and lane by lane", () => {
    const byOrder = toCome.toSorted((a, b) => a.order - b.order).map((event) => event.id);
    expect(ids).toEqual(byOrder);
    const lanes = procession.flatMap((phase) => phase.rows.flatMap((row) => row.lanes.flat()));
    expect(lanes).toEqual(byOrder);
    expect(ids.indexOf('sealing')).toBeLessThan(ids.indexOf('satan-personates-christ'));
    expect(ids.indexOf('satan-personates-christ')).toBeLessThan(ids.indexOf('king-of-the-north'));
  });

  test('two events with no order stated between them stand side by side, or the row of the upper one says so', () => {
    const unordered = toCome.flatMap((event) =>
      event.bearings
        .filter((bearing) => bearing.relation === 'order not stated')
        .map((bearing) => [event.id, bearing.event] as const),
    );
    expect(unordered.length).toBeGreaterThan(0);
    const rows = procession.flatMap((phase) => phase.rows);
    for (const [a, b] of unordered) {
      const row = rows.find((each) => each.ids.includes(a));
      if (row && !row.ids.includes(b)) {
        expect(
          notesOf(row).filter(
            (note) =>
              note.startsWith(`${titleOf(a)}: no order is stated to`) && note.includes(titleOf(b)),
          ),
        ).toHaveLength(1);
        continue;
      }
      expect(row?.ids).toContain(b);
      expect(row?.unordered).toBe(true);
      const laneOf = (id: string) => row?.lanes.findIndex((lane) => lane.includes(id));
      expect(laneOf(a)).not.toBe(laneOf(b));
    }
    for (const row of rows.filter((each) => each.ids.length === 1))
      expect(row.unordered).toBe(false);
  });

  test('within a row one event stands above another only where a pioneer states it, or the row says they differ', () => {
    const problems = rows.flatMap((row) =>
      drawnIn(row)
        .filter(([a, b]) => !opensFirst(a, b))
        .filter(
          ([a, b]) =>
            !(
              differ(a, b) &&
              notesOf(row).some((note) => note.includes(titleOf(a)) && note.includes(titleOf(b)))
            ),
        )
        .map(([a, b]) => `${a} above ${b}`),
    );
    expect(problems).toEqual([]);
  });

  test('a row stands above another only where a pioneer states it, or for an event whose order the data says is not stated', () => {
    const notStated = new Set(
      toCome
        .filter((event) => event.bearings.some((each) => each.relation === 'order not stated'))
        .map((event) => event.id),
    );
    const problems = rows.flatMap((row, index) =>
      row.ids.flatMap((a) =>
        rows
          .slice(index + 1)
          .flatMap((below) => below.ids)
          .filter((b) => !opensFirst(a, b))
          .filter(
            (b) => !(notStated.has(a) && notesOf(row).some((note) => note.includes(titleOf(b)))),
          )
          .map((b) => `${a} above ${b}`),
      ),
    );
    expect(problems).toEqual([]);
  });

  test('a bearing whose words can be read two ways is shown with both relations, and every other with its one', () => {
    const bearings = toCome.flatMap((event) => event.bearings);
    const twice = bearings.filter((bearing) => bearing.alsoRead);
    expect(twice.map(relationSaid)).toEqual(['at the same time, or before']);
    expect(
      bearings.filter((bearing) => !bearing.alsoRead && relationSaid(bearing) !== bearing.relation),
    ).toEqual([]);
  });

  test('the sealing and the close of probation, which one writer gives two ways, are not drawn one above the other, and each opens on the difference', () => {
    expect(differ('sealing', 'close-of-probation')).toBe(true);
    const drawn = rows.flatMap((row) => drawnIn(row).map((pair) => pair.join(' ')));
    expect(drawn).not.toContain('sealing close-of-probation');
    expect(drawn).not.toContain('close-of-probation sealing');
    for (const [id, other] of [
      ['sealing', 'close-of-probation'],
      ['close-of-probation', 'sealing'],
    ] as const) {
      const shown = differencesOf(id).filter((each) => each.title === titleOf(other));
      expect(shown).toHaveLength(1);
      expect(shown[0]?.note).toContain('Ellen White has it both ways');
    }
  });

  test('the sealing stands beside the shaking and the latter rain, whose order to it the pioneers give differently', () => {
    expect(differ('sealing', 'shaking')).toBe(true);
    expect(differ('sealing', 'loud-cry')).toBe(true);
    const drawn = rows.flatMap(drawnIn).map((pair) => pair.join(' '));
    expect(drawn).toContain('shaking loud-cry');
    for (const other of ['shaking', 'loud-cry']) {
      expect(drawn).not.toContain(`sealing ${other}`);
      expect(drawn).not.toContain(`${other} sealing`);
    }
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
