/**
 * How many leaves a strip of columns makes: the strip `scroll` wide, a leaf `width` wide,
 * and `gap` between one leaf and the next.
 */
export const leavesOf = (scroll: number, width: number, gap: number): number =>
  Math.max(1, Math.ceil((scroll + gap) / Math.max(1, width + gap) - 0.02));

/** The leaf a reader has turned to, `offset` along leaves `height` tall, of `count`. */
export const leafOf = (offset: number, height: number, count: number): number =>
  Math.max(0, Math.min(count - 1, Math.round(offset / Math.max(1, height))));
