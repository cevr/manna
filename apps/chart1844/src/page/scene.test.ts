import { describe, expect, test } from 'bun:test';
import { Array as Arr } from 'effect';

import { layout } from './layout.ts';
import { entries } from './records.ts';
import {
  angleOf,
  farthest,
  knotOf,
  project,
  RULE,
  strokes,
  TERMINAL,
  tickMarks,
  slideOf,
  slideRoomOf,
  tickWidth,
  type Stroke,
} from './scene.ts';

describe('the drawing', () => {
  test.each([
    ['scroll', 390, 1],
    ['scroll', 1440, 1],
    ['scroll', 1440, 6],
    ['plumb', 390, 1],
    ['plumb', 1440, 1],
  ] as const)(
    'in the %s view at %d wide (zoom %d) nothing is drawn past 1844',
    (view, width, zoom) => {
      const placed = layout(entries, { view, width, height: 900, zoom });
      const drawn = strokes(placed);
      expect(farthest(drawn)).toBeLessThanOrEqual(placed.rule + RULE.width / 2);
      expect(drawn.some((stroke) => stroke.ink === 'rule')).toBe(true);
    },
  );

  test.each([
    ['scroll', 390, 1],
    ['scroll', 1440, 1],
    ['scroll', 1440, 6],
    ['scroll', 1440, 40],
    ['plumb', 390, 1],
    ['plumb', 1440, 1],
    ['plumb', 390, 8],
  ] as const)(
    'in the %s view at %d wide (zoom %d) no year on the ruler touches another or the rule',
    (view, width, zoom) => {
      const placed = layout(entries, { view, width, height: 900, zoom });
      const marks = tickMarks(placed);
      const spans = marks.map((tick) => ({
        label: tick.label,
        a0: placed.along(tick.t),
        a1: placed.along(tick.t) + tickWidth(placed, tick.label),
      }));
      const touching = spans.flatMap((span, index) =>
        Arr.match(Arr.drop(spans, index + 1), {
          onEmpty: () => Arr.empty<string>(),
          onNonEmpty: ([next]) =>
            [`${span.label}/${next.label}`].filter(() => span.a1 + 6 > next.a0),
        }),
      );
      const onTheRule = spans.filter((span) => span.a1 > placed.rule - 6).map((span) => span.label);
      expect({ touching, onTheRule }).toEqual({ touching: [], onTheRule: [] });
    },
  );

  test("Miller's 1843 lines stop short of the rule; Snow's land on it", () => {
    const placed = layout(entries, { view: 'scroll', width: 1440, height: 900, zoom: 40 });
    const drawn = strokes(placed);
    const reach = (id: string) =>
      Math.max(
        ...drawn
          .filter((each) => each.owner === id && !/-(from|to)$/.test(each.key))
          .map((stroke) => stroke.a1 + stroke.width / 2),
      );
    expect(reach('2300-miller')).toBeLessThan(placed.rule - 10);
    expect(reach('2300-snow')).toBeCloseTo(placed.rule, 6);
  });

  test.each(['scroll', 'plumb'] as const)(
    'in the %s view every reckoning to 1843 or 1844 gathers at one knot on the rule as the camera nears it; the rest keep their rows',
    (view) => {
      const placed = layout(entries, { view, width: 1440, height: 900 });
      const knot = knotOf(placed);
      const endsOf = (gather: number) => {
        const drawn = strokes(placed, 0, 1, gather);
        return placed.lines.flatMap((line) =>
          line.members.map((member) => {
            const last = drawn
              .filter((each) => each.owner === member.id && !/-(from|to)$/.test(each.key))
              .at(-1);
            return {
              id: member.id,
              s1: member.s1,
              across: member.across,
              c: last?.c1 ?? Number.NaN,
            };
          }),
        );
      };
      const terminal = placed.along(TERMINAL);
      const far = endsOf(0);
      expect(far.every((end) => Math.abs(end.c - end.across) < 1e-6)).toBe(true);
      const near = endsOf(1);
      const gathered = near.filter((end) => end.s1 >= terminal);
      expect(gathered.length).toBeGreaterThan(8);
      expect(
        gathered.filter((end) => Math.abs(end.c - knot.c) > 1e-6).map((end) => end.id),
      ).toEqual([]);
      const kept = near.filter((end) => end.s1 < terminal);
      expect(kept.map((end) => end.id)).toContain('2520-edson');
      expect(
        kept.filter((end) => Math.abs(end.c - end.across) > 1e-6).map((end) => end.id),
      ).toEqual([]);
    },
  );

  test('the turn begins as the scroll and ends as the plumb lines, the axis transposed', () => {
    const point = { a: 300, c: 120 };
    const flat = project(point, angleOf({ from: 'scroll', to: 'plumb', progress: 0 }), 800, 600);
    expect(flat.x).toBeCloseTo(300, 6);
    expect(flat.y).toBeCloseTo(120, 6);
    const turned = project(point, angleOf({ from: 'scroll', to: 'plumb', progress: 1 }), 800, 600);
    expect(turned.x).toBeCloseTo(120, 6);
    expect(turned.y).toBeCloseTo(300, 6);
  });
});

/** Whether a stroke's line passes through `box`, grown by half the stroke's width and a pixel. */
const crosses = (stroke: Stroke, box: { a0: number; a1: number; c0: number; c1: number }) => {
  const pad = stroke.width / 2 + 1;
  return Array.from({ length: 25 }, (_, index) => index / 24).some((u) => {
    const a = stroke.a0 + (stroke.a1 - stroke.a0) * u;
    const c = stroke.c0 + (stroke.c1 - stroke.c0) * u;
    return a > box.a0 - pad && a < box.a1 + pad && c > box.c0 - pad && c < box.c1 + pad;
  });
};

describe('the curves to the knot', () => {
  const stages = [
    { view: 'scroll', width: 1440, height: 848 },
    { view: 'scroll', width: 835, height: 848 },
    { view: 'plumb', width: 1440, height: 466 },
    { view: 'scroll', width: 390, height: 792 },
    { view: 'plumb', width: 390, height: 428 },
    { view: 'plumb', width: 390, height: 792 },
  ] as const;
  const cases = stages.flatMap((stage) =>
    [0.6, 1, 1.5, 2, 3, 5, 8, 12, 40]
      .filter((zoom) => zoom >= 1 || stage.width > 640)
      .map((zoom) => ({ ...stage, zoom })),
  );

  test.each(cases)('cross no label: $view at $width by $height, zoom $zoom', (stage) => {
    const placed = layout(entries, stage);
    const labels = [
      ...placed.lines.flatMap((line) => [
        { id: line.family, box: line.labelBox },
        ...line.members.map((member) => ({ id: member.id, box: member.chip })),
      ]),
      ...placed.bands.map((band) => ({ id: band.id, box: band.labelBox })),
    ];
    const slid = [0, 0.2, 0.4, 0.6, 0.8, 0.95, 1].flatMap((at) =>
      placed.lines.flatMap((line) => {
        const by = slideOf(placed, line, placed.rule * at);
        const moved = (box: typeof line.labelBox) => ({ ...box, a0: box.a0 + by, a1: box.a1 + by });
        return [
          { id: `${line.family} slid`, box: moved(line.labelBox) },
          ...line.members.map((member) => ({ id: `${member.id} slid`, box: moved(member.chip) })),
        ];
      }),
    );
    const crossed = strokes(placed)
      .filter((stroke) => stroke.key.includes('-bend-'))
      .flatMap((stroke) =>
        [...labels, ...slid]
          .filter(({ box }) => crosses(stroke, box))
          .map(({ id }) => `${stroke.owner} x ${id}`),
      );
    expect([...new Set(crossed)]).toEqual([]);
  });

  test.each(stages)(
    'two reckonings on one row stand apart, each named over its own start: $view at $width',
    (stage) => {
      const placed = layout(entries, stage);
      const lanes = [...new Set(placed.lines.map((line) => line.lane))];
      const ambiguous = lanes.flatMap((lane) => {
        const sorted = placed.lines
          .filter((line) => line.lane === lane)
          .toSorted((x, y) => x.box.a0 - y.box.a0);
        return Arr.zip(sorted, sorted.slice(1)).flatMap(([before, line]) => {
          const end = Math.max(
            before.box.a1,
            before.labelBox.a1,
            ...before.members.map((m) => m.chip.a1),
          );
          const start = Math.min(line.box.a0, line.labelBox.a0);
          const apart = start - end >= placed.font * 2;
          const ownStart =
            line.labelBox.a0 >= line.box.a0 - 1e-6 || line.box.a0 <= line.labelBox.a1 + placed.font;
          return [`${before.family} | ${line.family}`].filter(() => !(apart && ownStart));
        });
      });
      expect(ambiguous).toEqual([]);
    },
  );

  test.each(stages)(
    'a name slid as far as it goes meets no other name on its row: $view at $width',
    (stage) => {
      const placed = layout(entries, stage);
      const met = placed.lines.flatMap((line) => {
        const by = slideRoomOf(placed, line);
        const a0 = line.labelBox.a0 + by;
        const a1 = line.labelBox.a1 + by;
        return placed.lines
          .filter((other) => other !== line && other.lane === line.lane)
          .filter((other) => {
            const b0 = Math.min(
              other.labelBox.a0,
              ...other.members.map((member) => member.chip.a0),
            );
            const b1 = Math.max(
              other.labelBox.a1,
              ...other.members.map((member) => member.chip.a1),
            );
            return a0 < b1 && b0 < a1;
          })
          .map((other) => `${line.family} on ${other.family}`);
      });
      expect(met).toEqual([]);
    },
  );
});
