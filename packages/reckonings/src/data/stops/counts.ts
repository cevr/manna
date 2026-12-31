import { Option } from 'effect';

import type { Period } from '../../schema.ts';
import { periods } from '../index.ts';
import { chapterOf } from './find.ts';

const lit = (chapter: string): ReadonlyArray<Period> =>
  Option.toArray(chapterOf(chapter)).flatMap(({ lights }) =>
    periods.filter((period) => lights.includes(period.id)),
  );

/** The verses of `book` that every one of `each` rests on. */
const shared = (each: ReadonlyArray<Period>, book: string) =>
  new Set(
    each
      .flatMap((period) => period.scriptures.map(({ ref }) => ref))
      .filter((ref) => ref.startsWith(book))
      .filter((ref) => each.every((period) => period.scriptures.some((at) => at.ref === ref))),
  ).size;

/** Each number our text gives in words, worked out from the data. */
const COUNTS = {
  /** How many times the threat in Leviticus names, by each period's own length. */
  'times threatened': () =>
    new Set(lit('seven-times').map((period) => period.length.count))
      .values()
      .reduce((sum, count) => sum + count, 0),
  /** The verses of Leviticus that every reckoning of the seven times rests on. */
  'warnings of the seven times': () => shared(lit('seven-times'), 'Leviticus'),
  /** The reckonings of the seven times the data holds. */
  'reckonings of the seven times': () => lit('seven-times').length,
} as const;
export type CountName = keyof typeof COUNTS;

/** What the count `name` comes to now. */
export const counted = (name: CountName): number => COUNTS[name]();
