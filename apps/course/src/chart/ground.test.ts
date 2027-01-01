import { describe, expect, test } from 'bun:test';

import { frameFor, openingOf, poseFor } from './camera.ts';
import {
  GAP,
  ornamentsFor,
  ornamentsSvg,
  paperSvg,
  wordsOf,
  type Box,
  type Ornaments,
} from './ground.ts';

const colours = { ink: '#241e16', later: '#635c4d', paper: '#efe6d2', paper2: '#e6dcc4' };
import { onStage, rectsOf } from './layout.ts';
import { entries } from './records.ts';
import { CREATION, END } from '@manna/reckonings/time';

const count = (svg: string, cls: string) => svg.split(`class="${cls}"`).length - 1;

const meets = (a: Box, b: Box, gap = 0) =>
  a.x0 < b.x1 + gap && a.x1 > b.x0 - gap && a.y0 < b.y1 + gap && a.y1 > b.y0 - gap;

/** Whether the segment from (x1, y1) to (x2, y2) passes through `box`. */
const crosses = (line: { x1: number; y1: number; x2: number; y2: number }, box: Box) => {
  let t0 = 0;
  let t1 = 1;
  const dx = line.x2 - line.x1;
  const dy = line.y2 - line.y1;
  for (const [p, q] of [
    [-dx, line.x1 - box.x0],
    [dx, box.x1 - line.x1],
    [-dy, line.y1 - box.y0],
    [dy, box.y1 - line.y1],
  ] as const) {
    if (p === 0) {
      if (q < 0) return false;
      continue;
    }
    const r = q / p;
    if (p < 0) t0 = Math.max(t0, r);
    else t1 = Math.min(t1, r);
    if (t0 > t1) return false;
  }
  return true;
};

/** Each ornament or rhumb line of `ornaments` that stands on a rect of `taken`, or on another ornament. */
const onDrawing = (ornaments: Ornaments, taken: ReadonlyArray<Box>) => [
  ...ornaments.placed.flatMap((ornament) =>
    taken.filter((box) => meets(ornament.box, box)).map(() => ornament.kind),
  ),
  ...ornaments.placed.flatMap((ornament, k) =>
    ornaments.placed
      .slice(k + 1)
      .filter((other) => meets(ornament.box, other.box))
      .map(() => ornament.kind),
  ),
  ...ornaments.rhumbs.flatMap((line) =>
    taken.filter((box) => crosses(line, box)).map(() => 'rhumb'),
  ),
];

describe.each([
  { width: 390, height: 700 },
  { width: 1440, height: 848 },
])('the paper of an old engraved chart at $width', ({ width, height }) => {
  const svg = paperSvg(width, height, colours);

  test('has foxing on the paper', () => {
    expect(count(svg, 'g-fox')).toBeGreaterThanOrEqual(5);
  });

  test('has a hatched neatline graduated along every edge', () => {
    expect(svg).toContain('id="ground-hatch"');
    expect(count(svg, 'g-band')).toBe(1);
    const ticks = /d="([^"]*)" class="g-tick"/.exec(svg)?.[1] ?? '';
    expect(ticks.split('M').length - 1).toBeGreaterThan((2 * (width + height)) / 8 - 16);
  });

  test('holds no ornament: those stand only where the drawing leaves room', () => {
    expect(svg).not.toContain('class="g-cartouche"');
    expect(svg).not.toContain('class="g-rose"');
    expect(svg).not.toContain('class="g-scale"');
  });
});

describe('the ornaments on an empty stage', () => {
  const width = 1440;
  const height = 848;
  const room = { x0: 14, y0: 14, x1: width - 14, y1: height - 14 };
  const ornaments = ornamentsFor(width, height, room, []);
  const svg = ornamentsSvg(ornaments, colours);
  const words = wordsOf(ornaments).map((word) => word.text);

  test('are a title cartouche and an engraved scale lower left, and a compass rose lower right with its north and its rhumb lines', () => {
    expect(ornaments.placed.map((each) => each.kind)).toEqual(['cartouche', 'scale', 'rose']);
    expect(words).toEqual([
      'A Chart of the Prophetic Periods',
      'as Miller and Snow reckoned them to 1843 and 1844',
      'Scale: a day for a year',
      'N',
    ]);
    expect(svg.match(/class="g-rhumb[ "]/g)?.length).toBeGreaterThanOrEqual(10);
    const [cartouche, scale, rose] = ornaments.placed.map((each) => each.box);
    expect(cartouche?.x0).toBeLessThan(40);
    expect(cartouche?.y1).toBeGreaterThan(height - 40);
    expect(scale?.y1).toBeLessThanOrEqual((cartouche?.y0 ?? 0) - GAP);
    expect(rose?.x1).toBeGreaterThan(width - 40);
  });

  test('draw in the colours they are given, since an image cannot read the page', () => {
    expect(svg).toContain(colours.ink);
    expect(svg).not.toContain('var(--');
  });

  test('stand inside the room', () => {
    for (const { box } of ornaments.placed) {
      expect(box.x0).toBeGreaterThanOrEqual(room.x0);
      expect(box.y0).toBeGreaterThanOrEqual(room.y0);
      expect(box.x1).toBeLessThanOrEqual(room.x1);
      expect(box.y1).toBeLessThanOrEqual(room.y1);
    }
  });
});

test('a stage with no free room has no ornaments', () => {
  const ornaments = ornamentsFor(390, 700, { x0: 14, y0: 14, x1: 376, y1: 686 }, [
    { x0: 0, y0: 0, x1: 390, y1: 700 },
  ]);
  expect(ornaments.placed).toEqual([]);
  expect(ornaments.rhumbs).toEqual([]);
});

describe.each([
  { width: 390, height: 796, view: 'scroll' },
  { width: 390, height: 796, view: 'plumb' },
  { width: 768, height: 972, view: 'scroll' },
  { width: 768, height: 972, view: 'plumb' },
  { width: 1440, height: 848, view: 'scroll' },
  { width: 1440, height: 848, view: 'plumb' },
] as const)('the ground yields to the drawing at $width, $view', ({ width, height, view }) => {
  const placed = openingOf(entries, view, width, height);
  const port = { width, height, top: 0, right: 0, bottom: 0 };
  const cam = poseFor(placed, frameFor(placed.scale, CREATION, END, 0), port);
  const taken = [...rectsOf(placed), onStage(view, placed.ruler, 'ruler', 'band')].map(
    (rect): Box => {
      const shift = { scroll: { x: cam.a, y: cam.c }, plumb: { x: cam.c, y: cam.a } }[view];
      const x = rect.x - shift.x;
      const y = rect.y - shift.y;
      return { x0: x, y0: y, x1: x + rect.w, y1: y + rect.h };
    },
  );
  const ornaments = ornamentsFor(
    width,
    height,
    { x0: 14, y0: 14, x1: width - 14, y1: height - 14 },
    taken,
  );

  test('no ornament or rhumb line stands on a line, band or word, or on another ornament', () => {
    expect(onDrawing(ornaments, taken)).toEqual([]);
  });
});
