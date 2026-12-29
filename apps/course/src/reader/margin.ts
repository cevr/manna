import { Schema } from 'effect';

/** The least room between two things in the margin, in pixels as every number here. */
const APART = 24;
/** The room a line keeps from the top of the window, where a page may hold its tally. */
const HEAD = 72;
/** The room an opened box keeps from the foot of the window. */
const FOOT = 16;

/**
 * How far under its line each thing stood, by its name, once the last box was opened or closed, and
 * how wide the text was then: at another width the lines and the boxes have other heights.
 */
export const Seats = Schema.Struct({
  width: Schema.Finite,
  under: Schema.Record(Schema.String, Schema.Finite),
});
export type Seats = typeof Seats.Type;

/** The seats of a margin where nothing was opened or closed yet: they fit no width. */
export const NO_SEATS: Seats = { width: 0, under: {} };

/** A thing in the margin: how far down the page its line is, how tall it is, and when it was opened. */
export interface Beside {
  readonly name: string;
  readonly level: number;
  readonly height: number;
  /** The turn of each thing opened in it, itself included, against everything else opened. */
  readonly turns: ReadonlyArray<number>;
}

/** What is open in a margin, where it was seated, and how far under its line each thing stands now. */
export interface Margin {
  readonly turns: ReadonlyArray<number>;
  readonly seats: Seats;
  readonly under: Seats['under'];
}
export const BARE: Margin = { turns: [], seats: NO_SEATS, under: {} };

/** The width of the text, and the part of the page that is in the window. */
export interface View extends Span {
  readonly width: number;
}

interface Span {
  readonly top: number;
  readonly bottom: number;
}

const last = (turns: ReadonlyArray<number>) => Math.max(0, ...turns);

/**
 * The top of each thing as an open sets it, given in the order of their lines. The one opened last
 * stands level with its line. Any other stands level with its own, or under the one before it where
 * that is in the way, and goes under the one opened last if it would run into it.
 */
const opened = (things: ReadonlyArray<Beside>): ReadonlyArray<number> => {
  const latest = last(things.flatMap(({ turns }) => turns));
  const newest = things.findIndex(({ turns }) => latest > 0 && turns.includes(latest));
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

/** The things by their places, from the top of the page down. */
const downward = (tops: ReadonlyArray<number>) =>
  tops.map((_, at) => at).toSorted((a, b) => (tops[a] ?? 0) - (tops[b] ?? 0));

/** The same places, but where a thing has grown into the next, that one goes under it. */
const apart = (things: ReadonlyArray<Beside>, tops: ReadonlyArray<number>) => {
  const all = [...tops];
  let end = 0;
  for (const at of downward(tops)) {
    all[at] = Math.max(all[at] ?? 0, end);
    end = (all[at] ?? 0) + (things[at]?.height ?? 0) + APART;
  }
  return all;
};

/**
 * The places after a close. What shows in the window does not move. What is wholly out of it goes
 * back up towards its line, as far as there is room, so that nothing the reader comes to later
 * stands away from its line for the sake of a box that is gone.
 */
const closed = (things: ReadonlyArray<Beside>, tops: ReadonlyArray<number>, view: Span) => {
  const all = [...tops];
  for (const at of downward(tops)) {
    const top = all[at] ?? 0;
    const { level = 0, height = 0 } = things[at] ?? {};
    if (top < view.bottom && top + height > view.top) continue;
    const others = things
      .map((other, n) => ({ top: all[n] ?? 0, bottom: (all[n] ?? 0) + other.height }))
      .filter((_, n) => n !== at);
    const free = [level, ...others.map(({ bottom }) => bottom + APART)].filter(
      (to) =>
        to >= level &&
        to < top &&
        others.every((other) => to >= other.bottom + APART || to + height + APART <= other.top),
    );
    all[at] = Math.min(top, ...free);
  }
  return all;
};

/** The margin with what is open in it now, seated as it was kept: nothing counts as just opened. */
export const seatedAgain = (things: ReadonlyArray<Beside>, seats: Seats): Margin => ({
  ...BARE,
  turns: things.flatMap(({ turns }) => turns),
  seats,
});

/** A margin, and the top of each of its things in the order they were given. */
interface Arranged {
  readonly margin: Margin;
  readonly tops: ReadonlyArray<number>;
}

/**
 * The margin after whatever was opened or closed since `was`, and the top of each of its things,
 * given in the order of their lines. An open sets the whole margin anew around what was opened; a
 * close moves nothing that is in sight; and after either, each thing has its seat under its line.
 * Until the next, the places follow from the seats alone, so a page come back to with the same seats
 * stands the same. At a width the seats were not taken at, the margin stands as an open would set
 * it, around what was opened last of all that is open.
 */
export const arranged = (was: Margin, things: ReadonlyArray<Beside>, view: View): Arranged => {
  const turns = things.flatMap((thing) => thing.turns);
  const isOpened = turns.some((turn) => !was.turns.includes(turn));
  const isClosed = was.turns.some((turn) => !turns.includes(turn));
  const at = (under: Seats['under']) =>
    apart(
      things,
      things.map(({ name, level }) => level + (under[name] ?? 0)),
    );
  const places = () => {
    if (isOpened) return opened(things);
    if (isClosed) return closed(things, at(was.under), view);
    if (was.seats.width === view.width) return at(was.seats.under);
    return opened(things);
  };
  const tops = places();
  const under = Object.fromEntries(
    things.map(({ name, level }, n) => [name, (tops[n] ?? level) - level]),
  );
  const seats = [{ width: view.width, under }].find(() => isOpened || isClosed) ?? was.seats;
  return { margin: { turns, seats, under }, tops };
};

/** The margin while the window is too narrow for one: a seat holds only until an open or a close. */
export const folded = (was: Margin, things: ReadonlyArray<Beside>): Margin => {
  const now = seatedAgain(things, was.seats);
  const isSame =
    now.turns.length === was.turns.length && now.turns.every((turn) => was.turns.includes(turn));
  return [now].find(() => isSame) ?? { ...now, seats: NO_SEATS };
};

/**
 * How far to scroll down so that what a line opened is in sight: as far as its end needs, and never
 * so far that the line leaves the window.
 */
export const moveToShow = (line: Pick<Span, 'top'>, box: Span, height: number): number =>
  Math.max(0, Math.min(box.bottom + FOOT - height, line.top - HEAD));
