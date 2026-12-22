import { describe, expect, test } from 'bun:test';

import { Option } from 'effect';

import { toCome } from '../data/index.ts';
import { openingOrder } from '../data/to-come/order.ts';
import { boxName, midSentence } from '../records/braid-names.ts';
import { braidOf, ROOT, type Braid, type Link } from '../records/braid.ts';
import type { BoxAt } from '../records/drawn-types.ts';
import type { ToComeEvent } from '../schema.ts';

const askedNone = (): ReadonlyArray<string> => [];
const drawnOf = (events: ReadonlyArray<ToComeEvent>) => braidOf(events, askedNone);
const drawing = drawnOf(toCome);
const order = openingOrder(toCome);
const [SEALING, CLOSE, ADVENT, PERSONATES] = [
  'sealing',
  'close-of-probation',
  'second-advent',
  'satan-personates-christ',
] as const;

const placed = (id: string, on: Braid = drawing) =>
  Option.getOrThrow(Option.fromUndefinedOr(on.events.find((event) => event.id === id)));
const nameIn = (id: string) => midSentence(placed(id).name);
const isBetween = (link: Link) => link.from !== ROOT && link.from !== link.to;
const groupOf = (id: string, on: Braid = drawing) =>
  on.groups.find((group) => group.ids.includes(id));

/** The data with the bearing between two events, on whichever of the two it stands, taken out. */
const without = (a: string, b: string) =>
  toCome.map((event) => ({
    ...event,
    bearings: event.bearings.filter(
      (bearing) => ![`${a} ${b}`, `${b} ${a}`].includes(`${event.id} ${bearing.event}`),
    ),
  }));

/** The list in an order of its own for each seed. */
const shuffled = <A>(list: ReadonlyArray<A>, seed: number): ReadonlyArray<A> =>
  list
    .map((each, at) => ({ each, key: Math.sin((at + 1) * 12.9898 + seed * 78.233) * 43758.5453 }))
    .map(({ each, key }) => ({ each, key: key - Math.floor(key) }))
    .toSorted((a, b) => a.key - b.key)
    .map(({ each }) => each);

const overlap = (a: BoxAt, b: BoxAt) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** The level stretches of a strand's run, each as a box a pixel high. */
const levels = ({ x0, y0, x1, y1, bend: [from, to] }: Link): ReadonlyArray<BoxAt> => [
  { x: x0, y: y0, w: from - x0, h: 1 },
  { x: to, y: y1, w: x1 - to, h: 1 },
];

describe('the braid of the events to come', () => {
  test('draws every event once, read in the order the data gives', () => {
    expect(drawing.events.map((event) => event.id)).toEqual(
      toCome.toSorted((a, b) => a.order - b.order).map((event) => event.id),
    );
  });

  test('leads a strand from one event to another only where a bearing has the first open first', () => {
    const between = drawing.links.filter(isBetween);
    expect(between.length).toBeGreaterThan(toCome.length);
    expect(
      between
        .filter((link) => !order.opensFirst(link.from, link.to))
        .map((link) => `${link.from} -> ${link.to}`),
    ).toEqual([]);
  });

  test('stands two events with no stated order in one frame that says so, or in a note that names them', () => {
    const open = toCome.flatMap((a) =>
      toCome
        .filter((b) => a.order < b.order)
        .filter((b) => !order.opensFirst(a.id, b.id) && !order.opensFirst(b.id, a.id))
        .map((b) => [a.id, b.id] as const),
    );
    expect(open.length).toBeGreaterThan(0);
    const unsaid = open.filter(([a, b]) => {
      const framed = drawing.groups.some((group) => group.ids.includes(a) && group.ids.includes(b));
      const noted = placed(a).note.includes(nameIn(b)) || placed(b).note.includes(nameIn(a));
      return !framed && !noted;
    });
    expect(unsaid).toEqual([]);
    expect(groupOf(SEALING)?.words).toStartWith('Side by side, in no one stated order.');
    expect(groupOf('satan-bound')?.words).toBe('At the same time.');
  });

  test('says over a group each order stated in it that no strand of it shows', () => {
    expect(groupOf('king-of-the-north')?.words).toContain(
      'Before the king of the north plants his palace: the sealing.',
    );
    const told = drawnOf(without(SEALING, 'king-of-the-north'));
    expect(groupOf(SEALING, told)?.words).not.toContain(
      'Before the king of the north plants his palace: the sealing',
    );
  });

  test('draws a bearing read two ways with no order, and runs the event on over the knot', () => {
    const knot = drawing.knots.find((each) => each.event === CLOSE);
    const { box, over, differs } = placed(SEALING);
    expect(over).toBe(true);
    expect(differs[0]).toBe(nameIn(CLOSE));
    expect(placed(CLOSE).differs).toContain(nameIn(SEALING));
    expect(box.x).toBeLessThan(knot?.x ?? 0);
    expect(box.x + box.w).toBeGreaterThan((knot?.x ?? 0) + placed(CLOSE).box.w / 2);
    expect(drawing.links.filter((link) => link.from === SEALING && link.to === CLOSE)).toEqual([]);
    expect(placed(SEALING).to).toBeGreaterThanOrEqual(placed(CLOSE).row);
    expect(drawing.events.filter((event) => event.over).map((event) => event.id)).toEqual(
      drawing.events
        .filter((event) => event.id !== CLOSE && order.differ(event.id, CLOSE))
        .map((event) => event.id),
    );
  });

  test('sits each event on every strand its lines name, and on no other', () => {
    const linesOf = (event: ToComeEvent) => event.lines.map((each) => each.line).toSorted();
    const atKnot = (id: string) =>
      drawing.knots.filter((knot) => knot.event === id || order.together(id, knot.event));
    for (const event of toCome) {
      const led = new Set(
        drawing.links.filter((link) => link.to === event.id).map((link) => link.line),
      );
      const knots = atKnot(event.id);
      for (const knot of knots) expect(knot.joins).toEqual(expect.arrayContaining(linesOf(event)));
      if (knots.length === 0) expect([...led].toSorted()).toEqual(linesOf(event));
      expect(placed(event.id).lines.toSorted()).toEqual(linesOf(event));
    }
  });

  test('ties two knots, the close of probation and the advent, and passes the first with Satan’s strand', () => {
    expect(drawing.knots.map((knot) => knot.event)).toEqual([CLOSE, ADVENT]);
    expect(drawing.knots.map((knot) => knot.joins)).toEqual([
      ['heaven', 'church', 'world'],
      ['heaven', 'church', 'world', 'satan'],
    ]);
    expect(placed(PERSONATES).passes).toBe(true);
    expect(placed(PERSONATES).note).toContain(nameIn(CLOSE));
    expect(drawing.links.filter((link) => link.from === PERSONATES).map((link) => link.to)).toEqual(
      [ADVENT, ADVENT],
    );
  });

  test('is the same drawing whatever order the events are given in', () => {
    for (const seed of [1, 2, 3, 4, 5, 6])
      expect(
        drawnOf(
          shuffled(toCome, seed).map((event) => ({ ...event, lines: shuffled(event.lines, seed) })),
        ),
      ).toEqual(drawing);
  });

  test('is another drawing with one bearing out of the data', () => {
    const settled = drawnOf(without(SEALING, CLOSE));
    expect(placed(SEALING, settled).over).toBe(false);
    expect(placed(SEALING, settled).differs).not.toContain(nameIn(CLOSE));
    const unplaced = drawnOf(without('fire-destroys-wicked', 'earth-made-new'));
    expect(unplaced).not.toEqual(drawing);
  });

  test('lays no box on another, and leads no strand behind a box of an event not on it', () => {
    const boxes = drawing.events.map((event) => event.box);
    const laid = drawing.events.flatMap((a, at) =>
      drawing.events
        .slice(at + 1)
        .filter((b) => overlap(a.box, b.box))
        .map((b) => `${a.id} ${b.id}`),
    );
    expect(laid).toEqual([]);
    expect(boxes.every((box) => box.x > 0 && box.x + box.w < drawing.width)).toBe(true);
    const behind = drawing.links.flatMap((link) =>
      drawing.events
        .filter((event) => event.id !== link.to && event.id !== link.from)
        .filter((event) => levels(link).some((level) => overlap(level, event.box)))
        .map((event) => `${link.line} ${link.from} -> ${link.to} behind ${event.id}`),
    );
    expect(behind).toEqual([]);
  });

  test('gives each event a row of its own down a phone, in the order they are read', () => {
    const rows = drawing.events.filter((event) => event.lane !== 'side').map((event) => event.row);
    expect(rows).toEqual([...new Set(rows)].toSorted((a, b) => a - b));
    expect(
      drawing.events.filter((event) => event.lane === 'side').map((event) => event.id),
    ).toEqual([SEALING]);
  });

  test('calls each event by its title where the box has no shorter name for it', () => {
    expect(boxName({ id: 'nothing', title: 'A title' })).toBe('A title');
    expect(new Set(drawing.events.map((event) => event.name)).size).toBe(toCome.length);
  });
});
