import { describe, expect, test } from 'bun:test';

import { groundSvg } from './ground.ts';

const count = (svg: string, cls: string) => svg.split(`class="${cls}`).length - 1;

describe.each([
  { width: 390, height: 700 },
  { width: 1440, height: 848 },
])('the ground of an old engraved chart at $width', ({ width, height }) => {
  const svg = groundSvg(width, height);

  test('has foxing on the paper and rhumb lines from a compass rose with its north', () => {
    expect(count(svg, 'g-fox')).toBeGreaterThanOrEqual(5);
    expect(svg.match(/class="g-rhumb[ "]/g)?.length).toBe(16);
    expect(svg).toContain('class="g-rose"');
    expect(svg).toContain('>N</text>');
  });

  test('has a hatched neatline graduated along every edge', () => {
    expect(svg).toContain('id="ground-hatch"');
    expect(count(svg, 'g-band')).toBe(1);
    expect(count(svg, 'g-tick')).toBeGreaterThan((2 * (width + height)) / 8 - 16);
  });

  test('has a title cartouche and an engraved scale, set in the theme text colours', () => {
    expect(svg).toContain('class="g-cartouche"');
    expect(svg).toContain('A Chart of the Prophetic Periods</text>');
    expect(svg).toContain('Scale: a day for a year</text>');
  });

  test('stays inside the stage', () => {
    const numbers = [...svg.matchAll(/translate\((-?[\d.]+) (-?[\d.]+)\)/g)];
    for (const [, x, y] of numbers) {
      expect(Number(x)).toBeGreaterThanOrEqual(0);
      expect(Number(y)).toBeGreaterThanOrEqual(0);
      expect(Number(y)).toBeLessThan(height);
    }
  });
});
