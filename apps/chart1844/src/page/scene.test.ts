import { describe, expect, test } from 'bun:test';
import { Array as Arr, Option } from 'effect';

import { layout } from './layout.ts';
import { entries } from './records.ts';
import { angleOf, farthest, project, RULE, strokes } from './scene.ts';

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

  test("Miller's 1843 lines stop short of the rule; Snow's land on it", () => {
    const placed = layout(entries, { view: 'scroll', width: 1440, height: 900, zoom: 40 });
    const drawn = strokes(placed);
    const reach = (id: string) =>
      Option.match(
        Arr.findFirst(drawn, (each) => each.key === id),
        {
          onNone: () => 0,
          onSome: (stroke) => stroke.a1 + stroke.width / 2,
        },
      );
    expect(reach('2300-miller')).toBeLessThan(placed.rule - 10);
    expect(reach('2300-snow')).toBeCloseTo(placed.rule, 6);
  });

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
