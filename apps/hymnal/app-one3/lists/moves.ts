/**
 * The home list's moves that give a cue, as plain functions over a `Tell`
 * (`~/feel/cue`), so a test holds each cue to the moment v2 gives it:
 * a tab chosen (`tab`, `src/home/TabRow.tsx`), a topic taking the list's
 * pin (`section`, `src/reader/HymnList.native.tsx`'s `PinnedTopic`), the
 * rail's ticks (`rail-tick`, `src/reader/Rail.tsx`), the zoom out to
 * `All at once` and back in (`zoom-out`, `zoom-in`,
 * `src/home/Home.native.tsx`'s `useZoom`), and the pinch that asks for it
 * (`src/home/pinch.ts`).
 */

import { Option } from 'effect';

import { plain, type Tell } from '~/feel/cue';
import { pinchAct, type PinchAct, showTiles, type Stood, Tiles } from '~/home/find-rules';
import type { TabName } from '~/home/tabs';
import { crossings, type Mark, markAt } from '~/reader/rail-marks';

/** A tab pressed: a tab other than the one in use gives `tab` and is chosen; the one in use does nothing. */
export const chooseTab = (
  tell: Tell,
  selected: TabName,
  name: TabName,
  onSelect: (name: TabName) => void,
) => {
  if (name === selected) return;
  tell(plain('tab'));
  onSelect(name);
};

/**
 * The pin's topic moved from `before` to `now` (-1 for none): a topic
 * newly taking the pin gives `section` with its place, unless the rail is
 * held (`quiet`: its own ticks are the topics felt) or it is the topic last
 * `felt` (the rail felt it). Returns the topic felt now.
 */
export const pinMoved = (
  tell: Tell,
  before: number,
  now: number,
  felt: number,
  quiet: boolean,
): number => {
  if (now !== before && now >= 0 && now !== felt && !quiet) tell({ _tag: 'section', place: now });
  return now;
};

/** The rail held: the hymn under the thumb by its place (-1 while not held), and the topic last felt. */
export interface RailHeld {
  readonly at: number;
  readonly felt: number;
}

/**
 * The thumb at `y` on a rail `length` tall over `marks`: the hymn under it
 * (`markAt`); when that hymn is new, a `rail-tick` for each topic passed
 * since the last hymn (none for a touch's first), and `onMark` takes the
 * list to it.
 */
export const railTo = (
  tell: Tell,
  held: RailHeld,
  y: number,
  length: number,
  marks: ReadonlyArray<Mark>,
  onMark: (mark: Mark) => void,
): RailHeld => {
  const now = markAt(y, length, marks.length);
  const mark = marks[now];
  if (now === held.at || !mark) return held;
  const ticks = Option.match(Option.fromUndefinedOr(marks[held.at]), {
    onNone: () => 0,
    onSome: (before) => crossings(before.section, mark.section),
  });
  onMark(mark);
  for (let k = 0; k < ticks; k += 1) tell(plain('rail-tick'));
  return { at: now, felt: mark.section };
};

/** The page's `Favourite` pressed: `favourite-off` when the hymn was a favourite, else `favourite-on`, then the list turned (`src/reader/FavouriteButton.tsx`). */
export const favouriteOf = (tell: Tell, on: boolean, turn: () => void) => {
  tell(plain((on && 'favourite-off') || 'favourite-on'));
  turn();
};

/** The zoom out to `All at once` and back in, each with its cue. */
export const zoomOf = (tell: Tell, show: () => void, hide: () => void) => ({
  zoomOut: () => {
    tell(plain('zoom-out'));
    show();
  },
  zoomIn: () => {
    tell(plain('zoom-in'));
    hide();
  },
});

/** The home title's VoiceOver actions, each a name and what it runs: `All at once` zooms out as the pinch does. */
export const titleActions = (
  zoomOut: () => void,
): ReadonlyArray<{ readonly name: string; readonly run: () => void }> => [
  { name: 'All at once', run: zoomOut },
];

/**
 * The zoom over the app-wide `tiles` state (`~/home/finding`, which the
 * find bar reads too): out shows `All at once` with the list's place read
 * then (`stood`), in hides it.
 */
export const tilesZoom = (
  tell: Tell,
  update: (f: (state: Tiles) => Tiles) => void,
  stood: () => Stood,
) =>
  zoomOf(
    tell,
    () => update((state) => showTiles(state, stood())),
    () => update(() => Tiles.Hidden()),
  );

/**
 * One pinch, read sample by sample: it asks `pinchAct` with velocity 0
 * while the fingers move and with their velocity (scale per second, from
 * the last two samples) as they lift, and commits the first time it asks
 * for `act`, at most once.
 */
export const pinchOf = (act: Exclude<PinchAct, 'none'>, onCommit: () => void) => {
  let committed = false;
  let last = { scale: 1, at: 0 };
  let velocity = 0;
  const ask = (scale: number, speed: number) => {
    if (committed || pinchAct(scale, speed) !== act) return;
    committed = true;
    onCommit();
  };
  return {
    begin: (at: number) => {
      committed = false;
      last = { scale: 1, at };
      velocity = 0;
    },
    change: (scale: number, at: number) => {
      const seconds = (at - last.at) / 1000;
      if (seconds > 0) velocity = (scale - last.scale) / seconds;
      last = { scale, at };
      ask(scale, 0);
    },
    end: (scale: number, canceled: boolean) => {
      if (!canceled) ask(scale, velocity);
    },
  };
};
