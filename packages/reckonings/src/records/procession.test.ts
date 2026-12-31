import { describe, expect, test } from 'bun:test';

import { Schema } from 'effect';

import { questions, toCome } from '../data/index.ts';
import { openingOrder } from '../data/to-come/order.ts';
import { boxName, KNOTS, STRANDS } from './braid-names.ts';
import { filesOf } from './bodies.ts';
import { MAP } from './land.ts';
import { PlacesFile } from './body.ts';
import { differencesOf, questionsAt, relationSaid, writerSaid } from './procession.ts';

const { differ } = openingOrder(toCome);
const titleOf = (id: string) => toCome.find((event) => event.id === id)?.title ?? id;

describe('the procession of the events to come', () => {
  test('a bearing whose words can be read two ways is shown with both relations, and every other with its one', () => {
    const bearings = toCome.flatMap((event) => event.bearings);
    const twice = bearings.filter((bearing) => bearing.alsoRead);
    expect(twice.map(relationSaid)).toEqual(['at the same time, or before']);
    expect(
      bearings.filter((bearing) => !bearing.alsoRead && relationSaid(bearing) !== bearing.relation),
    ).toEqual([]);
  });

  test('a bearing is told as by its writer alone, but for a work, a signature or another’s words he speaks of', () => {
    const told = toCome.flatMap((event) =>
      event.bearings
        .filter((bearing) => writerSaid(bearing) !== bearing.by)
        .map((bearing) => `${event.id}, ${bearing.event}: ${writerSaid(bearing)}`),
    );
    expect(told).toEqual([
      'sealing, close-of-probation: J. H. Waggoner, in The Atonement',
      'sealing, close-of-probation: Ellen G. White, in Early Writings',
      'sealing, close-of-probation: James White, in the Review, signed “J. W.”',
      'sealing, investigative-judgment: Uriah Smith, on the words of Ellen G. White',
      'sealing, loud-cry: James White, in the Review',
      'sealing, loud-cry: The General Conference Committee, signed “John Byington, James White, for J. N. Loughborough, Geo. W. Amadon”',
      'satan-personates-christ, close-of-probation: Ellen G. White, in The Great Controversy',
      'death-decree, seven-last-plagues: Ellen G. White, in Early Writings',
    ]);
  });

  test('the sealing and the close of probation, which one writer gives two ways, each open on the difference', () => {
    expect(differ('sealing', 'close-of-probation')).toBe(true);
    for (const [id, other] of [
      ['sealing', 'close-of-probation'],
      ['close-of-probation', 'sealing'],
    ] as const) {
      const shown = differencesOf(id).filter((each) => each.title === titleOf(other));
      expect(shown).toHaveLength(1);
      const both = shown[0]?.says.filter(({ note }) => note.includes('both ways'));
      expect(both?.map((telling) => telling.by)).toEqual(['Ellen G. White', 'J. H. Waggoner']);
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

  test('past the rule nothing is measured: no strand, knot or event names a year, a date or a length', () => {
    const named: ReadonlyArray<string> = [
      ...[...STRANDS, ...KNOTS].map((each) => each.name),
      ...toCome.flatMap((event) => [event.title, boxName(event)]),
    ];
    for (const name of named) expect(name).not.toMatch(/\d|B\.C\.|A\.D\./);
    for (const event of toCome) {
      expect(Object.keys(event)).not.toContain('span');
      expect(Object.keys(event)).not.toContain('year');
    }
  });

  test('the small map holds every event with a place, each named point within its window', () => {
    const map = Schema.decodeSync(PlacesFile)(filesOf('').get('places') ?? '');
    const named = toCome.filter((event) => Object.hasOwn(event, 'places'));
    expect(map.events.map((event) => event.id)).toEqual(named.map((event) => event.id));
    expect(map.events.map((event) => event.says)).toEqual(
      named.map((event) => (event.places ?? []).map(({ by, note }) => ({ by, note }))),
    );
    const points = map.events.flatMap((event) => event.points);
    expect(points.length).toBeGreaterThan(0);
    expect(points.filter(({ x, y }) => x < 0 || y < 0 || x > MAP.width || y > MAP.height)).toEqual(
      [],
    );
  });
});
