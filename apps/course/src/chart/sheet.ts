import { Array as Arr, Option } from 'effect';

import type { Box, ChartElement, ChartId } from '@manna/reckonings';

/** Which chart sheets the chart view lays on the table: one, or both side by side. */
export type Sheets = '1843' | '1850' | 'both';

/** A rectangle on the table, in sheet heights: every sheet is one unit high. */
export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** How the camera looks at the table: the point at the centre of the screen and the pixels per sheet height. */
export interface Camera {
  readonly x: number;
  readonly y: number;
  readonly s: number;
}

/** Each sheet's width for a height of one: the 1843 scan's pixels, and those the 1850 boxes are read on. */
export const ASPECT: Record<ChartId, number> = { '1843': 1788 / 2400, '1850': 2476 / 3774 };

const APART = 0.08;

/** Where each chart's sheet lies on the table, if it is laid out. */
export const sheetRects = (sheets: Sheets): Record<ChartId, Option.Option<Rect>> => {
  const first = { x: 0, y: 0, w: ASPECT['1843'], h: 1 };
  if (sheets === '1843') return { '1843': Option.some(first), '1850': Option.none() };
  if (sheets === '1850')
    return { '1843': Option.none(), '1850': Option.some({ x: 0, y: 0, w: ASPECT['1850'], h: 1 }) };
  return {
    '1843': Option.some(first),
    '1850': Option.some({ x: first.w + APART, y: 0, w: ASPECT['1850'], h: 1 }),
  };
};

/** The table as a whole: every sheet laid out. */
export const tableOf = (sheets: Sheets): Rect => {
  const rects = Object.values(sheetRects(sheets)).flatMap(Option.toArray);
  const x0 = Math.min(...rects.map((rect) => rect.x));
  const x1 = Math.max(...rects.map((rect) => rect.x + rect.w));
  return { x: x0, y: 0, w: x1 - x0, h: 1 };
};

/** A box read on a chart as a rectangle on the table. */
export const onTable = (sheet: Rect, box: Box): Rect => ({
  x: sheet.x + box.x * sheet.w,
  y: sheet.y + box.y * sheet.h,
  w: box.w * sheet.w,
  h: box.h * sheet.h,
});

/** Where an element lies on the sheets laid out: one rectangle for each chart that draws it. */
export const placesOf = (
  element: Pick<ChartElement, 'placements'>,
  sheets: Sheets,
): ReadonlyArray<{ readonly chart: ChartId; readonly rect: Rect }> => {
  const rects = sheetRects(sheets);
  return element.placements.flatMap((placement) =>
    Option.match(rects[placement.chart], {
      onNone: () => [],
      onSome: (sheet) => [{ chart: placement.chart, rect: onTable(sheet, placement.box) }],
    }),
  );
};

/** The camera that shows `rect` whole on a screen `width` by `height`, `pad` pixels clear of each edge. */
export const fit = (rect: Rect, width: number, height: number, pad: number): Camera => ({
  x: rect.x + rect.w / 2,
  y: rect.y + rect.h / 2,
  s: Math.max(1, Math.min((width - 2 * pad) / rect.w, (height - 2 * pad) / rect.h)),
});

/** A point on the table as a point on the screen. */
export const toScreen = (camera: Camera, width: number, height: number, x: number, y: number) => ({
  x: (x - camera.x) * camera.s + width / 2,
  y: (y - camera.y) * camera.s + height / 2,
});

/** A point on the screen as a point on the table. */
export const toTable = (camera: Camera, width: number, height: number, x: number, y: number) => ({
  x: (x - width / 2) / camera.s + camera.x,
  y: (y - height / 2) / camera.s + camera.y,
});

/** How far along the flight the centre has moved when the scale is `s`; a flight that keeps its scale moves evenly. */
const shareOf = (from: number, to: number, s: number, k: number): number => {
  if (Math.abs(to - from) < 1e-9) return k;
  return (1 / from - 1 / s) / (1 / from - 1 / to);
};

/**
 * The camera part way (`k` from 0 to 1) along a flight from `a` to `b`: the scale moves
 * evenly in its logarithm, and the centre so that the point under the eye moves evenly too.
 */
export const between = (a: Camera, b: Camera, k: number): Camera => {
  const s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * k);
  const share = shareOf(a.s, b.s, s, k);
  return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share, s };
};

/** Something laid on the table that a tap can land on. */
export interface Boxed {
  readonly rect: Rect;
}

const contains = (rect: Rect, x: number, y: number) =>
  x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;

/** The boxes in the order they take a tap: the smallest first, and of two the same size, the one listed first. */
export const tapOrder = <B extends Boxed>(boxes: ReadonlyArray<B>): ReadonlyArray<B> =>
  boxes
    .map((box, index) => ({ box, index }))
    .toSorted(
      (a, b) => a.box.rect.w * a.box.rect.h - b.box.rect.w * b.box.rect.h || a.index - b.index,
    )
    .map(({ box }) => box);

/** The box a tap at (`x`, `y`) goes to: the smallest of those under it. */
export const hitAt = <B extends Boxed>(
  boxes: ReadonlyArray<B>,
  x: number,
  y: number,
): Option.Option<B> => Arr.head(tapOrder(boxes.filter((box) => contains(box.rect, x, y))));

/** The point of `rect` nearest its centre that a tap takes to it, if any; `boxes` are all those on the table. */
export const freePoint = <B extends Boxed>(
  rect: Rect,
  boxes: ReadonlyArray<B>,
): Option.Option<{ readonly x: number; readonly y: number }> => {
  const steps = Array.from({ length: 13 }, (_, index) => (index + 0.5) / 13);
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  return Arr.head(
    steps
      .flatMap((u) => steps.map((v) => ({ x: rect.x + rect.w * u, y: rect.y + rect.h * v })))
      .filter((point) => Option.exists(hitAt(boxes, point.x, point.y), (hit) => hit.rect === rect))
      .toSorted((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy)),
  );
};

const same = (a: Rect, b: Rect) =>
  Math.abs(a.x - b.x) < 1e-9 &&
  Math.abs(a.y - b.y) < 1e-9 &&
  Math.abs(a.w - b.w) < 1e-9 &&
  Math.abs(a.h - b.h) < 1e-9;

/**
 * The boxes as taps take them: where the charts give two elements one and the same box (a figure
 * that belongs to both), the box is cut side by side into a strip for each, in the order listed.
 */
export const shareOut = <B extends Boxed>(boxes: ReadonlyArray<B>): ReadonlyArray<B> =>
  boxes.map((box) => {
    const sharing = boxes.filter((other) => same(other.rect, box.rect));
    if (sharing.length < 2) return box;
    const at = sharing.indexOf(box);
    const w = box.rect.w / sharing.length;
    return { ...box, rect: { ...box.rect, x: box.rect.x + w * at, w } };
  });
