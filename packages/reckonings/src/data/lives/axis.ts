import { Option } from 'effect';

import type { Era } from '../../schema.ts';
import type { AxisYear } from './schema.ts';

/** Miller's years from creation to the birth of Christ (LTSGJ 25.1; MWV1 39). */
export const CHRIST_AM = 4157;

/** The year of the era Miller's subtraction gives a year from creation, or none for the year of Christ's birth itself. */
export const eraOf = (am: number): Option.Option<{ readonly year: number; readonly era: Era }> => {
  if (am < CHRIST_AM) return Option.some({ year: CHRIST_AM - am, era: 'BC' });
  if (am > CHRIST_AM) return Option.some({ year: am - CHRIST_AM, era: 'AD' });
  return Option.none();
};

/** A year from creation with the year of the era it falls in. */
export const axis = (am: number): AxisYear =>
  Option.match(eraOf(am), {
    onNone: () => ({ am }),
    onSome: (year) => ({ am, ...year }),
  });
