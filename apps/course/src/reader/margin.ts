/** The least room between two things in the margin, in pixels as every number here. */
const APART = 24;
/** The room a line keeps from the top of the window, where a page may hold its tally. */
const HEAD = 72;
/** The room an opened box keeps from the foot of the window. */
const FOOT = 16;

/** A thing in the margin: how far down the page its line is, how tall it is, and when it was opened. */
export interface Beside {
  readonly level: number;
  readonly height: number;
  /** The turn of what was opened last in it, against everything else opened; 0 where nothing was. */
  readonly turn: number;
}

/**
 * The top of each thing of the margin, given in the order of their lines. The one opened last stands
 * level with its line. Any other stands level with its own, or under the one before it where that is
 * in the way, and goes under the one opened last if it would run into it. Nothing else is asked, so
 * the same things opened in the same order stand the same, whatever was closed between.
 */
export const placed = (things: ReadonlyArray<Beside>): ReadonlyArray<number> => {
  const latest = Math.max(0, ...things.map(({ turn }) => turn));
  const newest = things.findIndex(({ turn }) => turn > 0 && turn === latest);
  const inHand = things.filter((_, at) => at === newest);
  let end = 0;
  return things.map(({ level, height }, at) => {
    if (at === newest) return level;
    const own = Math.max(level, end);
    const under = inHand
      .filter((it) => own < it.level + it.height + APART && own + height + APART > it.level)
      .map((it) => it.level + it.height + APART);
    const top = Math.max(own, ...under);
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
