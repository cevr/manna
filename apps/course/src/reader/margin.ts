/**
 * Where the things beside the text stand, and how far the page moves to show one that was opened.
 * Every number is in pixels.
 */
import { Option } from 'effect';

/** The least room between two things in the margin. */
const APART = 24;
/** The room a line keeps from the top of the window, where a page may hold its tally. */
const HEAD = 72;
/** The room an opened box keeps from the foot of the window. */
const FOOT = 16;

/** A thing in the margin: how far down the page its line is, and how tall it is itself. */
export interface Beside {
  readonly level: number;
  readonly height: number;
}

/** The thing the reader has in hand, by its place in the list, and where it is to stand. */
export interface Held {
  readonly at: number;
  readonly top: number;
}

/**
 * The top of each thing of the margin, given in the order of their lines: level with its line, or
 * under the one before it where that is in the way. The one in hand stands where it is to stand,
 * and a thing that would run into it goes under it.
 */
export const placed = (
  things: ReadonlyArray<Beside>,
  held: Option.Option<Held>,
): ReadonlyArray<number> => {
  const { at: kept, top: from } = Option.getOrElse(held, () => ({ at: -1, top: 0 }));
  const under = things
    .slice(Math.max(kept, 0), kept + 1)
    .reduce((end, { height }) => end + height + APART, from);
  let end = 0;
  return things.map(({ level, height }, at) => {
    if (at === kept) return from;
    const own = Math.max(level, end);
    const isInTheWay = kept >= 0 && own < under && own + height + APART > from;
    const top = Math.max(own, under * Number(isInTheWay));
    end = top + height + APART;
    return top;
  });
};

interface Span {
  readonly top: number;
  readonly bottom: number;
}

/**
 * How far to scroll down so that what a line opened is in sight: as far as its end needs, and never
 * so far that the line leaves the window.
 */
export const moveToShow = (line: Pick<Span, 'top'>, box: Span, height: number): number =>
  Math.max(0, Math.min(box.bottom + FOOT - height, line.top - HEAD));
