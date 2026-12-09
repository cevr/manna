/**
 * What the One 3 dials read and set: the app's own stores
 * (`../state/store.ts`, the v2 app's keys and defaults) and every hymn's
 * chords from the bundle, as v2's `src/reader/screen.tsx` `reader` gives
 * them; and the key model of a hymn's page bound to them (`useThumb`), the
 * shared `useThumbOn` of v2's `Dials.tsx`, its reset's wait on the live
 * clock.
 */

import { Clock } from 'effect';
import bundled from 'virtual:hymnal-chords';

import { chordBook } from '~/hymns/chords';
import { useThumbOn } from '~/player/useThumb';

import { settings } from '../state/store';

export const reader = {
  chords: settings.chords,
  style: settings.chordStyle,
  placement: settings.placement,
  placementFor: settings.placementFor,
  effectivePlacement: settings.effectivePlacement,
  move: settings.move,
  book: chordBook(bundled),
};

const live = Clock.Clock.defaultValue();

/** The key model of hymn `number`'s page, bound to the stores, and its printed key if it has chords. */
export const useThumb = (number: number) => useThumbOn(reader, live, number);

export type { BoundThumb } from '~/player/useThumb';
