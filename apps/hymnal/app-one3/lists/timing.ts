/**
 * The home list's motions as data, v2's times (`src/home/reveal.ts`'s
 * `revealTimes`, `src/home/tile-times.ts`'s `tileTimes`), so a test holds
 * each motion and its Reduce Motion variant to v2's.
 */

import { revealTimes } from '~/home/reveal';
import { tileTimes } from '~/home/tile-times';

/** Reanimated's `Easing.out(Easing.cubic)` as a cubic Bézier, and a straight line. */
const outCubic = [0.33, 1, 0.68, 1] as const;
const linear = [0, 0, 1, 1] as const;

/** The pinned tab row's turn: a 200 ms slide eased out, or with Reduce Motion a 150 ms linear fade. */
export const revealMotion = (reduced: boolean) => {
  if (reduced) return { duration: revealTimes.fade, easing: linear };
  return { duration: revealTimes.slide, easing: outCubic };
};

/** How `All at once` comes and goes: the zoom's scale from and to, and its time; with Reduce Motion a fade alone. */
export const tilesMotion = (reduced: boolean, way: 'in' | 'out') => {
  if (reduced) return { from: 1, duration: tileTimes.fade };
  return { from: 1.06, duration: (way === 'in' && tileTimes.in) || tileTimes.out };
};
