/**
 * The find bar's motion as numbers, as v2's (`src/home/FindBar.tsx`), pure so
 * the tests hold them to v2's. v2 gives its springs as a duration and a
 * damping ratio; One 3 takes stiffness, damping and mass, so each is the
 * spring that settles alike (`springOf`): stiffness (2π/d)², damping
 * 4π·ζ/d, mass 1, with d in seconds.
 *
 * The capsule's growth and the chosen mark's slide are one 300 ms critically
 * damped spring (`GROWTH`), so the mark keeps pace with the end it rides
 * to; the whole bar's glide between its places is 350 ms (`GLIDE`); the
 * mark fades in 150 ms (`MARK_FADE`) and the controls in 120 ms
 * (`BOX_FADE`), or, with Reduce Motion on, the box opens and the bar stands
 * at its new place under a 150 ms fade (`REDUCED_FADE`). While the key
 * button's wheel is open the bar fades with the wheel's backdrop (`dimOf`).
 */

import { HASH, HASH_GAP } from '~/player/bar';
import { BACKDROP, REDUCED } from '~/player/wheelmotion';

import { pick } from '../player/pick';

/** The spring that settles as a spring of `duration` ms and damping ratio `ratio` does. */
export const springOf = (duration: number, ratio: number) => {
  const seconds = duration / 1000;
  return {
    stiffness: ((2 * Math.PI) / seconds) ** 2,
    damping: (4 * Math.PI * ratio) / seconds,
    mass: 1,
  };
};

/** The capsule's growth and the chosen mark's slide. */
export const GROWTH = springOf(300, 1);
/** The whole bar's glide between its two places: a little longer than the growth, as it crosses more of the screen, and as calm. */
export const GLIDE = springOf(350, 1);
/** The chosen mark's fade as it shows over a control or leaves one with none chosen. */
export const MARK_FADE = { duration: 150 } as const;
/** The controls' fade in as the row changes. */
export const BOX_FADE = { duration: 120 } as const;
/** With Reduce Motion on: the box's opening and the bar's new place, a fade alone. */
export const REDUCED_FADE = { duration: 150 } as const;

/** The folded capsule's width: its two buttons side by side. */
export const FOLDED = 2 * HASH;
/** The space between the open capsule and Cancel's disk. */
export const CANCEL_GAP = 12;

/** The arithmetic One's `Values` has over a value the renderer reads each frame. */
interface Arithmetic<V> {
  readonly add: (left: V, right: number) => V;
  readonly subtract: (left: V, right: V) => V;
  readonly max: (left: V, right: number) => V;
  readonly multiply: (left: V, right: V | number) => V;
  readonly greaterThan: (left: V, right: number) => V;
}

/**
 * How far the bar moves from its place, up being less than 0, while the
 * keyboard is `keyboard` points tall: to `HASH_GAP` over the keyboard's
 * top, never down. It is built of One's own arithmetic (`of`), which the
 * renderer works out on every frame of the keyboard's motion; a
 * `useDerive`'s JavaScript hears only where the keyboard is going, so a
 * bar moved by one leaps there ahead of it.
 */
export const liftOf = <V>(of: Arithmetic<V>, keyboard: V, bottom: V): V =>
  of.multiply(
    of.multiply(of.max(of.subtract(of.add(keyboard, HASH_GAP), bottom), 0), -1),
    of.greaterThan(keyboard, 0),
  );

/**
 * The open box's placeholder: short enough to stand whole on the narrowest
 * phone at the text size's cap. What the box finds (`searchLabel`) is its
 * name for assistive technology.
 */
export const BOX_HINT = 'Find a hymn';
/** The room between the box's words and the control at either side of them: the magnifier's disk and the `#`. */
export const WORDS_GAP = 8;

/** The open capsule's width in a row `width` wide beside Cancel's disk, never narrower than folded. */
export const openWidthOf = (width: number): number => Math.max(FOLDED, width - HASH - CANCEL_GAP);

/** The box's words' width in an open capsule `open` wide, between the magnifier's disk and the `#`. */
export const wordsRoomOf = (open: number): number => open - 2 * (HASH + WORDS_GAP);

/** The capsule's width at open progress `progress` (0 folded, 1 open). */
export const capsuleWidthAt = (open: number, progress: number): number =>
  FOLDED + (open - FOLDED) * progress;

/** How far left the chosen mark stands from the capsule's trailing end: across to its leading end as far as `side` (1, behind Search) goes. */
export const markAcross = (open: number, progress: number, side: number): number =>
  -(capsuleWidthAt(open, progress) - HASH) * side;

/** A cubic ease-out and a line, as One 3's timing takes an easing: four control points. */
const EASE_OUT = [0.33, 1, 0.68, 1] as const;
const LINEAR = [0, 0, 1, 1] as const;

/** The bar's fade as the key button's wheel opens (`open`) or shuts: the wheel's backdrop's own, on an ease-out in and a line out, and a line both ways with Reduce Motion on. */
export const dimOf = (open: boolean, reduced: boolean) => {
  if (reduced) return { duration: pick(open, REDUCED.enter, REDUCED.exit), easing: LINEAR };
  if (open) return { duration: BACKDROP.enter, easing: EASE_OUT };
  return { duration: BACKDROP.exit, easing: LINEAR };
};
