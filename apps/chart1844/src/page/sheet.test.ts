import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { chartElements } from '../data/charts/index.ts';
import { entryById } from './records.ts';
import {
  between,
  fit,
  freePoint,
  hitAt,
  placesOf,
  sheetRects,
  shareOut,
  tableOf,
  tapOrder,
  toScreen,
  toTable,
} from './sheet.ts';

describe('the sheets on the table', () => {
  test('both sheets lie side by side, one unit high, the 1843 first', () => {
    const rects = sheetRects('both');
    const first = Option.getOrThrow(rects['1843']);
    const second = Option.getOrThrow(rects['1850']);
    expect(second.x).toBeGreaterThan(first.x + first.w);
    expect([first.h, second.h]).toEqual([1, 1]);
    expect(tableOf('both').w).toBeCloseTo(second.x + second.w, 9);
  });

  test('every placed element lies on its sheet, on every layout of the table', () => {
    const outside = (['1843', '1850', 'both'] as const).flatMap((sheets) =>
      chartElements.flatMap((element) =>
        placesOf(element, sheets)
          .filter(({ chart, rect }) => {
            const sheet = Option.getOrThrow(sheetRects(sheets)[chart]);
            return (
              rect.x < sheet.x - 1e-9 ||
              rect.y < sheet.y - 1e-9 ||
              rect.x + rect.w > sheet.x + sheet.w + 1e-9 ||
              rect.y + rect.h > sheet.y + sheet.h + 1e-9
            );
          })
          .map(({ chart }) => `${sheets} ${element.id} on ${chart}`),
      ),
    );
    expect(outside).toEqual([]);
  });

  test('an element on one chart is placed only when its sheet is laid out', () => {
    const on1850 = chartElements.filter((element) => element.charts.join() === '1850');
    expect(on1850.length).toBeGreaterThan(0);
    for (const element of on1850) {
      expect(placesOf(element, '1843')).toEqual([]);
      expect([...new Set(placesOf(element, 'both').map(({ chart }) => chart))]).toEqual(['1850']);
    }
  });

  test('a fitted camera shows the rectangle whole, and the screen and the table map back', () => {
    const rect = { x: 0.2, y: 0.3, w: 0.1, h: 0.05 };
    const camera = fit(rect, 1440, 900, 40);
    const corner = toScreen(camera, 1440, 900, rect.x, rect.y);
    const far = toScreen(camera, 1440, 900, rect.x + rect.w, rect.y + rect.h);
    expect(Math.min(corner.x, corner.y)).toBeGreaterThanOrEqual(40 - 1e-6);
    expect(far.x).toBeLessThanOrEqual(1400 + 1e-6);
    expect(far.y).toBeLessThanOrEqual(860 + 1e-6);
    const back = toTable(camera, 1440, 900, corner.x, corner.y);
    expect(back.x).toBeCloseTo(rect.x, 9);
    expect(back.y).toBeCloseTo(rect.y, 9);
  });

  test('a flight starts and ends on its cameras and never overshoots the scale', () => {
    const a = { x: 0, y: 0, s: 800 };
    const b = { x: 0.5, y: 0.4, s: 6000 };
    const start = between(a, b, 0);
    expect([start.x, start.y, start.s / a.s]).toEqual([
      expect.closeTo(0, 9),
      expect.closeTo(0, 9),
      expect.closeTo(1, 9),
    ]);
    const end = between(a, b, 1);
    expect(end.x).toBeCloseTo(b.x, 9);
    expect(end.y).toBeCloseTo(b.y, 9);
    expect(end.s).toBeCloseTo(b.s, 6);
    for (const k of [0.1, 0.5, 0.9]) {
      const mid = between(a, b, k);
      expect(mid.s).toBeGreaterThan(a.s);
      expect(mid.s).toBeLessThan(b.s);
    }
  });

  test('a tap goes to the smallest box under it, and every box has a point that is its own', () => {
    const lost = (['1843', '1850', 'both'] as const).flatMap((sheets) => {
      const boxes = shareOut(
        chartElements.flatMap((element) =>
          placesOf(element, sheets).map(({ chart, rect }) => ({
            id: `${element.id} on ${chart}`,
            rect,
          })),
        ),
      );
      return boxes.flatMap((box) =>
        Option.match(freePoint(box.rect, boxes), {
          onNone: () => [`${sheets}: ${box.id}`],
          onSome: (point) =>
            Option.match(hitAt(boxes, point.x, point.y), {
              onNone: () => [`${sheets}: ${box.id} hit nothing`],
              onSome: (hit) =>
                [`${sheets}: ${box.id} hit ${hit.id}`].filter(() => hit.id !== box.id),
            }),
        }),
      );
    });
    expect(lost).toEqual([]);
  });

  test('of two boxes under a point, the smaller takes the tap', () => {
    const big = { id: 'big', rect: { x: 0, y: 0, w: 10, h: 10 } };
    const small = { id: 'small', rect: { x: 4, y: 4, w: 2, h: 1 } };
    for (const boxes of [
      [big, small],
      [small, big],
    ])
      expect(Option.map(hitAt(boxes, 5, 4.5), (hit) => hit.id)).toEqual(Option.some('small'));
    expect(Option.map(hitAt([big, small], 1, 1), (hit) => hit.id)).toEqual(Option.some('big'));
  });

  test.each(['1843', '1850', 'both'] as const)(
    'every point inside a box on %s opens a record: a grid of points, each tap hits a box with its record',
    (sheets) => {
      const boxes = tapOrder(
        shareOut(
          chartElements.flatMap((element) =>
            placesOf(element, sheets).map(({ rect }) => ({ id: element.id, rect })),
          ),
        ),
      );
      const recorded = new Set(
        boxes.filter(({ id }) => Option.isSome(entryById(id))).map(({ id }) => id),
      );
      const table = tableOf(sheets);
      const steps = Array.from({ length: 241 }, (_, index) => index / 240);
      const lost = steps.flatMap((u) =>
        steps.flatMap((v) => {
          const x = table.x + table.w * u;
          const y = table.y + table.h * v;
          const inside = boxes.some(
            ({ rect }) =>
              x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h,
          );
          if (!inside) return [];
          const opens = Option.exists(hitAt(boxes, x, y), (hit) => recorded.has(hit.id));
          return [`${x.toFixed(3)},${y.toFixed(3)}`].filter(() => !opens);
        }),
      );
      expect(lost).toEqual([]);
    },
  );
});
