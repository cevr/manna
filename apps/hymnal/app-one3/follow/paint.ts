import { OFF, WHOLE } from '~/follow/marks';

/** The paint of a syllable of the sung line: none, muted, or the accent. */
export type Paint = 'none' | 'muted' | 'accent';

/**
 * Each syllable's paint, by its place in the line from 0, for a line whose
 * mark is `mark` (`OFF` when not sung, `WHOLE` when sung with no syllable
 * times, else the sung syllable's place): a line not sung or lit whole keeps
 * its own colour; the sung line's syllables are muted, its sung syllable the
 * accent, none lit while the player counts in.
 */
export const paintOf =
  (mark: number, counting: boolean) =>
  (syllable: number): Paint => {
    if (mark === OFF || mark === WHOLE) return 'none';
    if (syllable === mark && !counting) return 'accent';
    return 'muted';
  };
