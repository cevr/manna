import { Result } from 'effect';
import { Base64 } from 'effect/encoding';
import { DAY_RGB, PALETTE_SIZE, fixedIndex } from './palette.ts';

/**
 * A slice strip in the look's palette: `h` slices of `w` × `d` palette
 * indices (0 none), ground slice first, coded as run-length pairs (count,
 * index), the pairs in base64 so a strip is a plain module of text.
 */
export interface Strip {
  readonly w: number;
  readonly d: number;
  readonly h: number;
  readonly runs: string;
}

/** The indices a carved colour may take: every ramp shade and the ink, never the page's own colours. */
const USABLE = Array.from({ length: PALETTE_SIZE }, (_, i) => i).filter(
  (i) => i > 0 && (i < fixedIndex('page') || i === fixedIndex('ink')),
);

/** The day table's index nearest a colour, weighted toward green as the eye is. */
const nearest = (r: number, g: number, b: number): number => {
  let best = 0;
  let bestD = Infinity;
  for (const i of USABLE) {
    const c = DAY_RGB[i];
    if (c === undefined) continue;
    const dd = (c[0] - r) ** 2 * 3 + (c[1] - g) ** 2 * 4 + (c[2] - b) ** 2 * 2;
    if (dd < bestD) {
      bestD = dd;
      best = i;
    }
  }
  return best;
};

/** Cells as run-length pairs, each run at most 255 long. */
const runsOf = (cells: Uint8Array): Uint8Array => {
  const runs: Array<number> = [];
  let i = 0;
  while (i < cells.length) {
    const v = cells[i] ?? 0;
    let n = 1;
    while (n < 255 && cells[i + n] === v) n++;
    runs.push(n, v);
    i += n;
  }
  return Uint8Array.from(runs);
};

/**
 * The strip a slicer's sheet holds: `rgba` is the sheet's pixels, `width`
 * wide and `count` slices of equal width side by side, ground slice on the
 * left; each pixel taken to its nearest palette index, a clear one to none.
 */
export const stripOf = (rgba: Uint8Array, width: number, height: number, count: number): Strip => {
  const w = width / count;
  const cells = new Uint8Array(w * height * count);
  for (let z = 0; z < count; z++)
    for (let y = 0; y < height; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * width + z * w + x) * 4;
        const opaque = (rgba[i + 3] ?? 0) >= 128;
        cells[(z * height + y) * w + x] = opaque
          ? nearest(rgba[i] ?? 0, rgba[i + 1] ?? 0, rgba[i + 2] ?? 0)
          : 0;
      }
  return { w, d: height, h: count, runs: Base64.encode(runsOf(cells)) };
};

/** A strip's cells, slice after slice; a strip whose text is not base64 holds no cells. */
export const unstrip = (s: Strip): Uint8Array => {
  const bytes = Result.getOrElse(Base64.decode(s.runs), () => new Uint8Array(0));
  const out = new Uint8Array(s.w * s.d * s.h);
  let at = 0;
  for (let i = 0; i < bytes.length; i += 2) {
    const n = bytes[i] ?? 0;
    out.fill(bytes[i + 1] ?? 0, at, at + n);
    at += n;
  }
  return out;
};
