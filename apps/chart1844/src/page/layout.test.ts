import { describe, expect, test } from 'bun:test';

import { Option } from 'effect';

import { entries, entryById } from './records.ts';
import { layout, openingRoom, OPENING_CARD, rectsOf, type Rect } from './layout.ts';
import { openingOf } from './camera.ts';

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
        .filter((entry) => !families.has(entry.family))
        .map((entry) => entry.id)
        .toSorted(),
    ).toEqual(placed.bands.map((band) => band.id).toSorted());
  });

  test.each(sizes)(
    'every band is named whole, between creation and the rule, at $width wide',
    (size) => {
      const placed = layout(entries, { view, ...size });
      const cut = placed.bands
        .filter(
          (band) =>
            band.labelBox.a1 - band.labelBox.a0 < band.label.length * placed.font * 0.6 ||
            band.labelBox.a0 < placed.start - 1e-6 ||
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
    for (const rect of rectsOf(placed)) {
      if (view === 'plumb') {
        expect(rect.x).toBeGreaterThanOrEqual(0);
        expect(rect.x + rect.w).toBeLessThanOrEqual(size.width);
      } else {
        expect(rect.x).toBeGreaterThanOrEqual(0);
        expect(rect.x + rect.w).toBeLessThanOrEqual(size.width);
      }
    }
  });
});

test('the plumb lines spread across a wide stage and stay inside it', () => {
  const placed = layout(entries, { view: 'plumb', width: 1440, height: 900 });
  expect(placed.across).toBeGreaterThan(1440 * 0.6);
  expect(placed.across).toBeLessThanOrEqual(1440);
});

test("Edson's reckoning stands on the one line of the seven times: a tick at 1798 and its years in the name", () => {
  const placed = layout(entries, { view: 'scroll', width: 1440, height: 900 });
  const seven = placed.lines.find((line) => line.family === '2520');
  const end = Option.getOrThrow(Option.flatMap(entryById('2520-edson'), (entry) => entry.span)).end;
  expect(seven?.ticks.some((at) => Math.abs(at - placed.along(end)) < 1e-6)).toBe(true);
  expect(seven?.label).toContain('723 / 677 B.C. to 1798 / 1843 / 1844');
});

/** The stage under the masthead at the four sizes the page is held to. */
const STAGES = [
  { width: 1440, height: 900 - 52 },
  { width: 1280, height: 720 - 52 },
  { width: 1024, height: 768 - 52 },
  { width: 390, height: 844 - 48 },
] as const;

describe.each(['scroll', 'plumb'] as const)('the opening in the %s view', (view) => {
  test.each(STAGES)(
    'every line, name and band stands on the stage at once, none on another, at $width by $height',
    (stage) => {
      const placed = openingOf(entries, view, stage.width, stage.height);
      const room = openingRoom(view, stage.width, stage.height);
      expect(placed.across).toBeLessThanOrEqual(room);
      expect(clashes(rectsOf(placed))).toEqual([]);
      const length = { scroll: stage.width, plumb: stage.height - OPENING_CARD }[view];
      const outside = rectsOf(placed).filter((rect) => {
        const { along, across } = extent(view, rect);
        return along.from < 0 || along.to > length || across.from < 0 || across.to > room;
      });
      expect(outside.map((rect) => `${rect.owner} ${rect.kind}`)).toEqual([]);
      const drawn = entries.filter((entry) => entry.span._tag === 'Some');
      const named = new Set([
        ...placed.bands.map((band) => band.id),
        ...placed.lines.map((line) => line.family),
      ]);
      expect(drawn.filter((entry) => !named.has(entry.family)).map((entry) => entry.id)).toEqual(
        [],
      );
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
