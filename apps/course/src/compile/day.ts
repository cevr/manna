import { DateTime, Option, Schema } from 'effect';

/** A day as it is written by hand, year first. */
export const Day = Schema.String.check(
  Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/),
  Schema.makeFilter((day) => Option.isSome(DateTime.make(day)), { expected: 'a day there is' }),
);

/** A day in the words the page shows it in: 27 December 2026. */
export const dayInWords = (day: string) =>
  DateTime.formatUtc(DateTime.makeUnsafe(day), {
    locale: 'en-GB',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
