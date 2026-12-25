/**
 * A page's chord presses, as v2's (`src/reader/word-seek.ts` `chordTouchOf`),
 * so a finger's hold never takes from a chord: a chord's press began within
 * a hold's time (and `CHORD_GRACE` past it) before the hold would take. On a
 * phone a hold that takes ends every other press under the finger, the
 * chord's own with it, so a chord's press also lets the hold go as it begins
 * (`letGo`), however long the finger then stays.
 */

import { createContext, use } from 'react';

import { HOLD_MS } from '~/reader/seek-rules';

export interface ChordTouch {
  readonly pressed: () => void;
  readonly recent: () => boolean;
}

/** How long after a chord's press began a hold still counts as that press's touch, past the hold's own time. */
export const CHORD_GRACE = 250;

/** A page's chord presses, timed by `now` in milliseconds, each letting the page's waiting hold go by `letGo`. */
export const chordTouchOf = (now: () => number, letGo: () => void): ChordTouch => {
  let at = Number.NEGATIVE_INFINITY;
  return {
    pressed: () => {
      at = now();
      letGo();
    },
    recent: () => now() - at <= HOLD_MS + CHORD_GRACE,
  };
};

const ChordTouchContext = createContext<ChordTouch>({ pressed: () => {}, recent: () => false });

export const ChordTouchProvider = ChordTouchContext.Provider;

export const useChordTouch = (): ChordTouch => use(ChordTouchContext);
