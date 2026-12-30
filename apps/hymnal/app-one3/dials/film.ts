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

/** Whether two colours stand far enough apart for a pixel's place between them to be read. */
const tellsApart = (a: Rgb, b: Rgb) =>
  (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2 >= 40 * 40;

/** How far `v` stands on the way from `a` to `b`, 0 to 1. */
const wayAlong = (a: Rgb, b: Rgb, v: Rgb) => {
  const way = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as const;
  const length = way[0] * way[0] + way[1] * way[1] + way[2] * way[2];
  const along = (v[0] - a[0]) * way[0] + (v[1] - a[1]) * way[1] + (v[2] - a[2]) * way[2];
  return Math.min(1, Math.max(0, along / length));
};

const median = (values: ReadonlyArray<number>) =>
  values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0;

/**
 * How solid what is drawn at `pixels` is: how far each stands from its own
 * colour in `shut` toward its own in `shown`, 0 to 1, the median over those the
 * two tell apart. Two things fading in together read the same in every frame
 * whatever page lies under each; a count of the pixels near the shown colour
 * does not, since a pixel over the page's dark words is near it frames sooner
 * than one over bare ground.
 */
export const solidOf = (
  frame: Frame,
  shut: Frame,
  shown: Frame,
  pixels: ReadonlyArray<readonly [number, number]>,
): number =>
  median(
    pixels
      .filter(([x, y]) => tellsApart(shut.at(x, y), shown.at(x, y)))
      .map(([x, y]) => wayAlong(shut.at(x, y), shown.at(x, y), frame.at(x, y))),
  );

/** How far the pixels `frame` changes from `shut` stand toward `shown`, 0 to 1, the median over those the two tell apart: how solid the panel is where it is drawn, a small change beside it (the key button pressed) outweighed. */
export const shareOf = (frame: Frame, shut: Frame, shown: Frame): number => {
  const shares: number[] = [];
  for (let y = 0; y < frame.height; y += 2)
    for (let x = 0; x < frame.width; x += 2) {
      const a = shut.at(x, y);
      const b = shown.at(x, y);
      const v = frame.at(x, y);
      if (tellsApart(a, b) && apart(v, a)) shares.push(wayAlong(a, b, v));
    }
  return median(shares);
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
