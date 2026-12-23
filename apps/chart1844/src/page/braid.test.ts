import { describe, expect, test } from 'bun:test';

import { Option } from 'effect';

import { toCome } from '../data/index.ts';
import { openingOrder, relationsOf } from '../data/to-come/order.ts';
import { boxName, midSentence } from '../records/braid-names.ts';
import { braidOf, ROOT, type Braid, type Link } from '../records/braid.ts';
import type { BoxAt } from '../records/drawn-types.ts';
import type { Relation, ToComeEvent } from '../schema.ts';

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

/** The data with every bearing that has `inner` relate to `outer` set to another relation. */
const reset = (
  inner: string,
  outer: string,
  relation: Relation,
  events: ReadonlyArray<ToComeEvent> = toCome,
): ReadonlyArray<ToComeEvent> =>
  events.map((event) => ({
    ...event,
    bearings: event.bearings.map((bearing) => {
      if (event.id !== inner || bearing.event !== outer) return bearing;
      return { ...bearing, relation };
    }),
  }));

const shortName = (id: string) => nameIn(id).split(':')[0] ?? '';

/** The sentences of the frame an event stands in. */
const sentencesOver = (id: string, on: Braid = drawing) =>
  (groupOf(id, on)?.words ?? '').split('. ').map((each) => each.replace(/\.$/, ''));

/** Whether a sentence over the frame has the one event within the other. */
const saidWithin = (inner: string, outer: string, on: Braid = drawing) =>
  sentencesOver(inner, on).some((sentence) => {
    const [head = '', names = ''] = sentence.split(': ');
    return (
      [
        `Within ${shortName(outer)}`,
        `Within ${shortName(outer)}, though the pioneers differ`,
      ].includes(head) && names.split('; ').includes(shortName(inner))
    );
  });

const WITHIN = [
  ['sealing', 'investigative-judgment'],
  ['loud-cry', 'investigative-judgment'],
  ['seven-last-plagues', 'time-of-trouble'],
  ['sixth-plague', 'seven-last-plagues'],
  ['special-resurrection', 'voice-of-god'],
  ['first-resurrection', ADVENT],
  ['earth-desolate', ADVENT],
  ['jacobs-trouble', 'seven-last-plagues'],
  ['millennial-judgment', 'earth-desolate'],
] as const;

/** The data with one bearing more on `inner`: that it lies within `outer`. */
const adding = (inner: string, outer: string) =>
  toCome.map((event) => {
    const extra = event.bearings
      .slice(0, 1)
      .map((bearing) => ({ ...bearing, relation: 'during' as const, event: outer }));
    return { ...event, bearings: [...event.bearings, ...extra.filter(() => event.id === inner)] };
  });

/**
 * Whether the bearings put one event within another, read here from the data alone: by a "during" no
 * other bearing on the pair differs from, by a chain of them, or because it opens after the holder and
 * comes before, or is at the same time as, what lies within it.
 */
const readerOf = (events: ReadonlyArray<ToComeEvent>) => {
  const stated = openingOrder(events);
  const holdersOf = (id: string): ReadonlyArray<string> =>
    (events.find((event) => event.id === id)?.bearings ?? [])
      .filter((bearing) => relationsOf(bearing).includes('during'))
      .filter((bearing) => !stated.differ(id, bearing.event))
      .flatMap((bearing) => [bearing.event, ...holdersOf(bearing.event)]);
  const holders = new Map(events.map(({ id }) => [id, holdersOf(id)]));
  const heldBy = (id: string) => holders.get(id) ?? [];
  const isWithin = (inner: string, outer: string) =>
    heldBy(inner).includes(outer) ||
    (stated.opensFirst(outer, inner) &&
      events.some(
        ({ id }) =>
          heldBy(id).includes(outer) &&
          (stated.opensFirst(inner, id) || stated.together(inner, id)),
      ));
  return { isWithin, together: stated.together };
};

/** What a drawing claims and the bearings do not: each event beside a bar, or beside a box run on past its name, that is not within it and does not hold it. */
const falseClaims = (events: ReadonlyArray<ToComeEvent>) => {
  const on = drawnOf(events);
  const { isWithin, together } = readerOf(events);
  return on.events.flatMap((bar) => {
    const allows = (id: string) => isWithin(id, bar.id) || (!bar.holds && together(id, bar.id));
    const others = on.events.filter(
      (other) => other.id !== bar.id && !allows(other.id) && !isWithin(bar.id, other.id),
    );
    const across = others.filter(
      ({ box }) =>
        (bar.holds || bar.box.w > bar.head) &&
        box.x < bar.box.x + bar.box.w &&
        bar.box.x < box.x + box.w,
    );
    const down = others.filter(({ row }) =>
      bar.runs.some((run) => row >= run.row && row <= run.to),
    );
    return [
      ...across.map(({ id }) => `across: ${id} beside ${bar.id}`),
      ...down.map(({ id }) => `down: ${id} beside ${bar.id}`),
    ];
  });
};

const DISPUTED = [
  ['voice-of-god', 'sixth-plague'],
  ['fire-destroys-wicked', 'great-white-throne'],
  ['michael-stands-up', 'king-of-the-north'],
] as const;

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

  test('leads a strand from one event to another only where the bearings have the first before it', () => {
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
      const noted = [a, b].some((id) =>
        [nameIn(a), nameIn(b), 'No order to the others is stated.'].some((name) =>
          placed(id).note.includes(name),
        ),
      );
      return !framed && !noted;
    });
    expect(unsaid).toEqual([]);
    expect(groupOf(SEALING)?.words).toStartWith('Side by side, in no one stated order.');
    expect(groupOf('holy-city-descends')?.words).toBe('At the same time.');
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

  test('leads no strand to an event from one that holds it, runs the holder on beside it, and says so', () => {
    const during = toCome.flatMap((event) =>
      event.bearings
        .filter((bearing) => relationsOf(bearing).includes('during'))
        .map((bearing) => [event.id, bearing.event] as const),
    );
    expect(during).toEqual(expect.arrayContaining(WITHIN.map(([a, b]) => [a, b])));
    const wrong = during.flatMap(([inner, outer]) => {
      const [held, holder] = [placed(inner), placed(outer)];
      const across =
        held.box.x >= holder.box.x && held.box.x + held.box.w <= holder.box.x + holder.box.w;
      const down = holder.runs.some((run) => held.row >= run.row && held.row <= run.to);
      const inside = holder.holds && across && down;
      const disputed = order.differ(inner, outer);
      const linked = drawing.links.some((link) => link.from === outer && link.to === inner);
      return [
        ...['a strand'].filter(() => linked),
        ...['outside'].filter(() => !disputed && !inside),
        ...['a bar'].filter(() => disputed && (across || down)),
        ...['not in red'].filter(() => disputed && !held.differs.includes(nameIn(outer))),
        ...['unsaid'].filter(() => !saidWithin(inner, outer)),
      ].map((each) => `${inner} within ${outer}: ${each}`);
    });
    expect(wrong).toEqual([]);
    expect(during.filter(([a, b]) => order.differ(a, b))).toEqual([
      ['special-resurrection', 'sixth-plague'],
    ]);
  });

  test('lays no bar beside an event the bearings do not put within its holder, across or down', () => {
    expect(falseClaims(toCome)).toEqual([]);
    expect(drawing.events.filter((event) => event.holds).map((event) => event.id)).toEqual([
      'investigative-judgment',
      'time-of-trouble',
      'seven-last-plagues',
      'voice-of-god',
      ADVENT,
      'earth-desolate',
    ]);
  });

  test.each(DISPUTED)(
    'gives %s no place under a bar of %s where only one side of a difference has it within',
    (inner, outer) => {
      const events = adding(inner, outer);
      const told = drawnOf(events);
      expect(openingOrder(events).differ(inner, outer)).toBe(true);
      expect(falseClaims(events)).toEqual([]);
      expect([placed(outer, told).holds, placed(outer, told).runs]).toEqual([false, []]);
      expect(placed(inner, told).differs).toContain(nameIn(outer));
      expect(saidWithin(inner, outer, told)).toBe(true);
    },
  );

  test('gives a holder no bar, only its words, where the bar could not run clear of an event after it', () => {
    const [king, judgment] = ['king-of-the-north', 'investigative-judgment'] as const;
    const events = reset(king, judgment, 'after');
    const told = drawnOf(events);
    expect(falseClaims(events)).toEqual([]);
    expect([placed(judgment, told).holds, placed(judgment, told).runs]).toEqual([false, []]);
    expect(saidWithin(SEALING, judgment, told)).toBe(true);
    expect(saidWithin(king, judgment, told)).toBe(false);
  });

  test('runs a holder on only as far as the events within it reach, the judgment to the knot', () => {
    const { isWithin } = readerOf(toCome);
    const endOf = (id: string) => placed(id).box.x + placed(id).box.w;
    const judgment = 'investigative-judgment';
    for (const holder of drawing.events.filter((event) => event.holds && event.id !== judgment)) {
      const held = drawing.events.filter((event) => isWithin(event.id, holder.id));
      expect(endOf(holder.id)).toBe(Math.max(...held.map((event) => endOf(event.id))));
    }
    expect(endOf(judgment)).toBe(placed(CLOSE).box.x);
    expect(placed(judgment).runs.at(-1)?.to).toBe(placed(CLOSE).row - 1);
  });

  test.each(WITHIN)(
    'draws %s after %s with a strand, and no longer within it, once a bearing says so',
    (inner, outer) => {
      const turned = drawnOf(reset(inner, outer, 'after'));
      expect(saidWithin(inner, outer, turned)).toBe(false);
      const shared = placed(inner).lines.some((line) => placed(outer).lines.includes(line));
      const led = (on: Braid) => {
        const next = (id: string): ReadonlyArray<string> =>
          on.links
            .filter((link) => isBetween(link) && link.from === id)
            .flatMap((link) => [link.to, ...next(link.to)]);
        return next(outer).includes(inner);
      };
      if (shared) expect([led(drawing), led(turned)]).toEqual([false, true]);
    },
  );

  test.each([...new Set(WITHIN.map(([, outer]) => outer))])(
    'runs %s on beside nothing once no bearing has an event within it',
    (outer) => {
      const turned = drawnOf(
        WITHIN.filter(([, holder]) => holder === outer).reduce<ReadonlyArray<ToComeEvent>>(
          (events, [inner]) => reset(inner, outer, 'after', events),
          reset('sunday-law', outer, 'after', reset('king-of-the-north', outer, 'after')),
        ),
      );
      expect([placed(outer).holds, placed(outer, turned).holds]).toEqual([true, false]);
      expect(placed(outer, turned).box.w).toBeLessThan(placed(outer).box.w);
    },
  );

  test('turns a span into a strand to the holder where a bearing sets the event before it', () => {
    const turned = drawnOf(reset('special-resurrection', 'voice-of-god', 'before'));
    expect(placed('voice-of-god').holds).toBe(true);
    expect(placed('voice-of-god', turned).holds).toBe(false);
    const led = (on: Braid) =>
      on.links.some((link) => link.from === 'special-resurrection' && link.to === 'voice-of-god');
    expect([led(drawing), led(turned)]).toEqual([false, true]);
  });

  test('says over a group what its bearings set at the same time', () => {
    const pairs = toCome.flatMap((event) =>
      event.bearings
        .filter(({ event: other }) => order.together(event.id, other))
        .map((bearing) => [event.id, bearing.event] as const),
    );
    const unsaid = pairs.filter(([a, b]) => {
      if (groupOf(a)?.words === 'At the same time.' && groupOf(a) === groupOf(b)) return false;
      const over = sentencesOver(a).some(
        (sentence) =>
          sentence.startsWith('At the same time as ') &&
          sentence.includes(shortName(a)) &&
          sentence.includes(shortName(b)),
      );
      return !over && !placed(a).note.includes(nameIn(b)) && !placed(b).note.includes(nameIn(a));
    });
    expect(unsaid).toEqual([]);
    expect(groupOf('sunday-law')?.words).toContain(
      'At the same time as the Sunday law and the mark: the sealing; the shaking; the latter rain and the loud cry.',
    );
  });

  test('says in the note of an event that passes a knot what it is after, before and unordered to, and no more', () => {
    expect(placed(PERSONATES).note).toBe(
      'After the image to the beast; the Sunday law and the mark; the sealing. Before the second coming of Christ. At the same time as the death decree. No order is stated to the close of probation. No order to the others is stated.',
    );
    const fire = drawnOf(reset('fire-destroys-wicked', 'great-white-throne', 'before'));
    expect(placed('fire-destroys-wicked', fire).note).toContain(
      `Before ${nameIn('great-white-throne')}; `,
    );
  });

  test('joins an event the pioneers place both ways against a knot to it by a thread, and runs it no farther', () => {
    const { box, head, differs } = placed(SEALING);
    const close = placed(CLOSE).box;
    expect(differs[0]).toBe(nameIn(CLOSE));
    expect(placed(CLOSE).differs).toContain(nameIn(SEALING));
    expect(box.w).toBe(head);
    expect(drawing.links.filter((link) => link.from === SEALING && link.to === CLOSE)).toEqual([]);
    const joined = drawing.events.filter(({ id }) => id !== CLOSE && order.differ(id, CLOSE));
    expect(drawing.threads.map(({ from, to }) => [from, to]).toSorted()).toEqual(
      joined.map(({ id }) => [id, CLOSE]).toSorted(),
    );
    for (const { from, x0, x1, y1 } of drawing.threads) {
      expect(x0).toBe(placed(from).box.x + placed(from).box.w);
      expect(x0).toBeLessThan(close.x);
      expect([x1 > close.x, x1 < close.x + close.w, y1]).toEqual([true, true, close.y]);
    }
    expect(groupOf(SEALING)?.words).toContain(
      'At the same time as the close of probation, though the pioneers differ: the sealing; the latter rain and the loud cry.',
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
    expect(settled.threads.map(({ from }) => from)).toEqual(['loud-cry']);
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
    const rows = drawing.events.map((event) => event.row);
    expect(rows).toEqual([...new Set(rows)].toSorted((a, b) => a - b));
  });

  test('calls each event by its title where the box has no shorter name for it', () => {
    expect(boxName({ id: 'nothing', title: 'A title' })).toBe('A title');
    expect(new Set(drawing.events.map((event) => event.name)).size).toBe(toCome.length);
  });
});
