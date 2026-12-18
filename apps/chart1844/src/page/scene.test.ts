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
  tickWidth,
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
