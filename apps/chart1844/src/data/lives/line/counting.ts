import type { Synchronism } from './schema.ts';

/** The number a reign's first year carries: the year it begins is its year 1. */
const FIRST = 1;

/** The year on the axis that is the `nth` of a reign which begins in the year `begins`. */
export const nthYear = (begins: number, nth: number): number => begins + nth - FIRST;

/** The sum of `nthYear` as it is printed, over a year and a number or the words that stand for them. */
export const nthYearSum = (begins: number | string, nth: number | string): string =>
  `${begins} + ${nth} - ${FIRST}`;

/** The sum worked on a synchronism whose numbered reign begins in the year `begins`, as the end of a sentence that names the king. */
export const workedOn = (synchronism: Synchronism, begins: number): string =>
  `begins in A.M. ${begins}, and year ${synchronism.nth} of his reign is ${nthYearSum(begins, synchronism.nth)} = A.M. ${nthYear(begins, synchronism.nth)}`;
