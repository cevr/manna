import { describe, expect, test } from 'bun:test';

import { Option } from 'effect';

import { drawnApart, entries, entryById, twinOf } from './records.ts';
import { frameFor, openingOf, zoomFor } from './camera.ts';
import { CREATION, END } from '@manna/reckonings/time';
import { layout, openingRoom, OPENING_CARD, rectsOf, type Box, type Rect } from './layout.ts';

/** One of two values: the first when `on`, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

const clashes = (rects: ReadonlyArray<Rect>) =>
  rects.flatMap((a, i) =>
    rects
      .slice(i + 1)
      .filter((b) => b.owner !== a.owner && overlaps(a, b))
      .map((b) => `${a.owner} ${a.kind} x ${b.owner} ${b.kind}`),
  );

const sizes = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

describe.each(['scroll', 'plumb'] as const)('the %s view', (view) => {
  test.each(sizes)('no line or label overlaps another at $width wide', (size) => {
    const placed = layout(entries, { view, ...size });
    expect(clashes(rectsOf(placed))).toEqual([]);
  });

  test.each(sizes)('every drawn record has its place at $width wide', (size) => {
    const placed = layout(entries, { view, ...size });
    const drawn = entries.filter((entry) => entry.span._tag === 'Some');
    const families = new Set(placed.lines.map((line) => line.family));
    expect(
      drawn
        .filter((entry) => !families.has(entry.family) && drawnApart(entry))
        .map((entry) => entry.id)
        .toSorted(),
    ).toEqual(placed.bands.map((band) => band.id).toSorted());
    const twins = drawn.flatMap((entry) => Option.toArray(twinOf(entry)));
    expect(twins.filter((family) => !families.has(family))).toEqual([]);
  });

  test.each(sizes)(
    'every band is named whole, between creation and the rule, at $width wide',
    (size) => {
      const placed = layout(entries, { view, ...size });
      const long = (box: Box) => choose(view === 'scroll', box.a1 - box.a0, box.c1 - box.c0);
      const cut = placed.bands
        .filter(
          (band) =>
            band.labelRows.join(' ') !== band.label ||
            long(band.labelBox) <
              Math.max(...band.labelRows.map((row) => row.length)) * placed.font * 0.6 ||
            (view === 'scroll' && band.labelBox.a0 < placed.start - 1e-6) ||
            band.labelBox.a1 > placed.rule + 1e-6,
        )
        .map((band) => band.id);
      expect(cut).toEqual([]);
    },
  );

  test.each(sizes)('no name runs past the 1844 rule at $width wide', (size) => {
    const placed = layout(entries, { view, ...size });
    const past = placed.lines
      .filter((line) => line.labelBox.a1 > placed.rule + 1e-6)
      .map((line) => line.family);
    expect(past).toEqual([]);
  });

  test.each(sizes)('every line sits inside the stage at $width wide', (size) => {
    const placed = layout(entries, { view, ...size });
    const held = rectsOf(placed).filter((rect) => view === 'scroll' || rect.kind !== 'label');
    for (const rect of held) {
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.w).toBeLessThanOrEqual(size.width);
    }
  });
});

test.each([844, 740, 664])(
  'the plumb lines on a phone %i px tall, the whole span on the screen, set every name where it can be seen, none on another',
  (tall) => {
    const size = { width: 390, height: tall - 51 - 48 };
    const port = { ...size, top: 0, right: 0, bottom: 0 };
    const base = layout(entries, { view: 'plumb', ...size });
    const zoom = zoomFor(base, frameFor(base.scale, CREATION, END, 0), port);
    const placed = layout(entries, { view: 'plumb', ...size, zoom, room: size.height });
    const named = [...placed.lines, ...placed.bands];
    expect(named.filter((each) => each.labelBox.a0 < 0).map((each) => each.id)).toEqual([]);
    expect(clashes(rectsOf(placed).filter((rect) => rect.kind === 'label'))).toEqual([]);
  },
);

test('the plumb lines spread across a wide stage and stay inside it', () => {
  const placed = layout(entries, { view: 'plumb', width: 1440, height: 900 });
  expect(placed.across).toBeGreaterThan(1440 * 0.6);
  expect(placed.across).toBeLessThanOrEqual(1440);
});

test("the seven times are drawn and named by Snow's count, Edson's 1798 a tick on the line", () => {
  const placed = layout(entries, { view: 'scroll', width: 1440, height: 900 });
  const seven = placed.lines.find((line) => line.family === '2520');
  const end = Option.getOrThrow(Option.flatMap(entryById('2520-edson'), (entry) => entry.span)).end;
  expect(seven?.ticks.some((at) => Math.abs(at - placed.along(end)) < 1e-6)).toBe(true);
  expect(seven?.label).toContain('677 B.C. to 1844');
  expect(seven?.label).not.toContain('723');
  expect(seven?.s0).toBeCloseTo(
    placed.along(
      Option.getOrThrow(Option.flatMap(entryById('2520-snow'), (entry) => entry.span)).start,
    ),
    6,
  );
});

/** The stage under the site's head and the masthead at the five sizes the page is held to. */
const STAGES = [
  { width: 1440, height: 900 - 52 - 52 },
  { width: 1280, height: 720 - 52 - 52 },
  { width: 1024, height: 768 - 52 - 52 },
  { width: 768, height: 1024 - 52 - 52 },
  { width: 390, height: 844 - 51 - 48 },
] as const;

/** The view every width opens on (Across) holds every name on its first screen too; the Down view holds every line and band, its upright names reached by a pan. */
describe.each(['scroll', 'plumb'] as const)('the opening in the %s view', (view) => {
  test.each(STAGES)(
    'every line and band (in Across every name too) stands on the stage at once, none on another, at $width by $height',
    (stage) => {
      const placed = openingOf(entries, view, stage.width, stage.height);
      const room = openingRoom(view, stage.width, stage.height);
      expect(placed.across).toBeLessThanOrEqual(room);
      expect(clashes(rectsOf(placed))).toEqual([]);
      const length = { scroll: stage.width, plumb: stage.height - OPENING_CARD }[view];
      const outside = rectsOf(placed)
        .filter((rect) => view === 'scroll' || rect.kind !== 'label')
        .filter((rect) => {
          const { along, across } = extent(view, rect);
          return along.from < 0 || along.to > length || across.from < 0 || across.to > room;
        });
      expect(outside.map((rect) => `${rect.owner} ${rect.kind}`)).toEqual([]);
      const drawn = entries.filter((entry) => entry.span._tag === 'Some');
      const named = new Set([
        ...placed.bands.map((band) => band.id),
        ...placed.lines.map((line) => line.family),
      ]);
      expect(
        drawn
          .filter((entry) => drawnApart(entry) && !named.has(entry.family))
          .map((entry) => entry.id),
      ).toEqual([]);
      expect(
        drawn
          .flatMap((entry) => Option.toArray(twinOf(entry)))
          .filter((family) => !named.has(family)),
      ).toEqual([]);
    },
  );
});

/** A rect's reach along the axis and across it. */
const extent = (view: 'scroll' | 'plumb', rect: Rect) => {
  const x = { from: rect.x, to: rect.x + rect.w };
  const y = { from: rect.y, to: rect.y + rect.h };
  if (view === 'scroll') return { along: x, across: y };
  return { along: y, across: x };
};
