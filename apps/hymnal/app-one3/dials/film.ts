/** A pixel's colour, red, green and blue, 0 to 255. */
export type Rgb = readonly [number, number, number];

/** A frame of the film: its size in device pixels and the colour at a pixel. */
export interface Frame {
  readonly width: number;
  readonly height: number;
  readonly at: (x: number, y: number) => Rgb;
}

/** A frame's span on the line: its first and last differing column (-1 when none) and its width in device pixels. */
export interface Span {
  readonly left: number;
  readonly right: number;
  readonly width: number;
}

/** How far a channel sum must differ from the shut frame for a pixel to be panel. */
const APART = 30;

/** The share over which a frame counts as seen: the panel half solid where it is drawn. */
export const SEEN = 0.5;

/** The width under which a frame holds no panel: the panel springs from 0.55 of its width, and what else changes on the line (the key button pressed, the bar under the panel) spans under a third. */
export const PRESENT = 0.5;

const apart = (a: Rgb, b: Rgb) =>
  Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) > APART;

/** The columns of `frame` on row `y` that differ from `shut`. */
export const spanOf = (frame: Frame, shut: Frame, y: number): Span => {
  const columns = Array.from({ length: frame.width }, (_, x) => x).filter((x) =>
    apart(frame.at(x, y), shut.at(x, y)),
  );
  const left = columns[0] ?? -1;
  const right = columns.at(-1) ?? -1;
  return { left, right, width: Math.max(0, right - left) };
};

/** How far the pixels `frame` changes from `shut` stand toward `shown`, 0 to 1, the median over those the two tell apart: how solid the panel is where it is drawn, a small change beside it (the key button pressed) outweighed. */
export const shareOf = (frame: Frame, shut: Frame, shown: Frame): number => {
  const shares: number[] = [];
  for (let y = 0; y < frame.height; y += 2)
    for (let x = 0; x < frame.width; x += 2) {
      const a = shut.at(x, y);
      const b = shown.at(x, y);
      const v = frame.at(x, y);
      const way = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as const;
      const length = way[0] * way[0] + way[1] * way[1] + way[2] * way[2];
      if (length >= 40 * 40 && apart(v, a)) {
        const along = (v[0] - a[0]) * way[0] + (v[1] - a[1]) * way[1] + (v[2] - a[2]) * way[2];
        shares.push(Math.min(1, Math.max(0, along / length)));
      }
    }
  const sorted = shares.toSorted((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
};

/** A frame read: its span's width as a share of the shown frame's, and its share. */
export interface Read {
  readonly width: number;
  readonly share: number;
}

/**
 * Each frame of a film of the dials' panel from `shut` to `shown`, read on
 * the device-pixel row `y` across the panel, for the simulator check
 * (`tools/ios-steps/one3-hy-dials.ts` `panelMotion`): its width is its span
 * (the columns where it differs from the shut frame, so the page under the
 * panel never reads as panel and a shut frame spans nothing) over the shown
 * frame's; its share is how solid the panel is where it is drawn
 * (`shareOf`), whatever its size and whatever page lies under it.
 */
export const readFilm = (
  frames: ReadonlyArray<Frame>,
  shut: Frame,
  shown: Frame,
  y: number,
): ReadonlyArray<Read> => {
  const rest = spanOf(shown, shut, y).width || 1;
  return frames.map((frame) => ({
    width: spanOf(frame, shut, y).width / rest,
    share: shareOf(frame, shut, shown),
  }));
};

/** Whether a read frame holds the panel (`PRESENT` of its width or more). */
const present = (r: Read) => r.width >= PRESENT;

/** The frames of a read film the panel is seen in: there, and `SEEN` solid or more. */
export const seenOf = (reads: ReadonlyArray<Read>) =>
  reads.filter((r) => present(r) && r.share >= SEEN);

/** How many frames hold the panel mid-fade, its share past 0.05 and short of 0.95. */
export const midFade = (reads: ReadonlyArray<Read>) =>
  reads.filter((r) => present(r) && r.share > 0.05 && r.share < 0.95).length;

/** The pixels a name is drawn on, as `[x, y]`. */
export type Ink = ReadonlyArray<readonly [number, number]>;

/**
 * How solid the name drawn on `ink` is: how far its pixels together stand
 * from their colours in `shut` toward their own in `shown` (least squares), 0
 * to 1. Two names on one fading panel read alike in every frame whatever page
 * lies under each. Not a number where the two frames draw the ink alike.
 */
export const solidOf = (frame: Frame, shut: Frame, shown: Frame, ink: Ink): number => {
  let along = 0;
  let length = 0;
  for (const [x, y] of ink) {
    const a = shut.at(x, y);
    const b = shown.at(x, y);
    const v = frame.at(x, y);
    for (const i of [0, 1, 2] as const) {
      along += (v[i] - a[i]) * (b[i] - a[i]);
      length += (b[i] - a[i]) ** 2;
    }
  }
  return along / length;
};

/** The most two names may differ in how solid they are, in any frame, and still come at once: films of rows with no stagger differ by 0.013 at most, films of rows 17 ms apart by 0.052 at least. */
export const AT_ONCE = 0.03;

/** The most two names differ in how solid they are in any frame of an open, from its shut frame to its shown one. Infinite when either name is never drawn, so a name that never comes is not at once with the other. */
export const mostApart = (frames: ReadonlyArray<Frame>, one: Ink, other: Ink): number => {
  const [shut, shown] = [frames[0], frames.at(-1)];
  if (!shut || !shown) return Infinity;
  const most = Math.max(
    ...frames.map((f) => Math.abs(solidOf(f, shut, shown, one) - solidOf(f, shut, shown, other))),
  );
  if (Number.isNaN(most)) return Infinity;
  return most;
};
