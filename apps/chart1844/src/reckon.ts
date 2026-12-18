import { Match, Option } from 'effect';

import type { Era, Length, Moment, Period, Unit } from './schema.ts';

/** A year on a line with no gap: AD 1 is 1, 1 BC is 0, 2 BC is -1, as the era has no year zero. */
export const astronomical = (year: number, era: Era): number => {
  if (era === 'AD') return year;
  return 1 - year;
};

/** A year of the Christian era: its number and its side of the era. */
export interface EraYear {
  readonly year: number;
  readonly era: Era;
}

/** A year of the era from a year on the gapless line. */
export const fromAstronomical = (value: number): EraYear => {
  if (value > 0) return { year: value, era: 'AD' };
  return { year: 1 - value, era: 'BC' };
};

/** The years and days one of a unit stands for, a prophetic day being a year. */
const perUnit: Record<Unit, { readonly years: number; readonly days: number }> = {
  days: { years: 1, days: 0 },
  weeks: { years: 7, days: 0 },
  months: { years: 30, days: 0 },
  times: { years: 360, days: 0 },
  jubilees: { years: 50, days: 0 },
  'thousand-year-days': { years: 1000, days: 0 },
  'hour-day-month-year': { years: 1 + 30 + 360, days: 15 },
  years: { years: 1, days: 0 },
};

/** The years and days a stated length comes to. */
export const lengthIn = (length: Pick<Length, 'unit' | 'count'>) => {
  const one = perUnit[length.unit];
  return { years: one.years * length.count, days: one.days * length.count };
};

/** Where a reckoning ends: the year, and the season or the day when the start gave one. */
export interface Ending extends EraYear {
  readonly season: Option.Option<NonNullable<Moment['season']>>;
  readonly date: Option.Option<string>;
}

const leap = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

const daysIn = (year: number, month: number) => {
  if (month === 2) return 28 + Number(leap(year));
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
};

const twoDigits = (value: number) => String(value).padStart(2, '0');

interface Day {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

/** The same day carried past the end of its month into the next, as often as it overruns. */
const settle = (at: Day): Day => {
  const overrun = at.day - daysIn(at.year, at.month);
  if (overrun <= 0) return at;
  if (at.month === 12) return settle({ year: at.year + 1, month: 1, day: overrun });
  return settle({ year: at.year, month: at.month + 1, day: overrun });
};

/** A month-day of an AD year moved on by whole years and then days, as Litch counted. */
const calendarEnd = (year: number, date: string, years: number, days: number) => {
  const [month = 1, day = 1] = date.split('-').map(Number);
  const end = settle({ year: year + years, month, day: day + days });
  return { year: end.year, date: `${twoDigits(end.month)}-${twoDigits(end.day)}` };
};

/** Where a period ends by its author's own way of reckoning, or why it cannot be reckoned that way. */
export const endOf = (
  period: Pick<Period, 'reckoning' | 'start' | 'length'>,
): Ending | { readonly invalid: string } => {
  const { start, length } = period;
  const season = Option.fromUndefinedOr(start.season);
  return Match.value(period.reckoning).pipe(
    Match.when('subtract', () => {
      if (start.era !== 'BC') return { invalid: 'subtract needs a BC start' };
      return { ...fromAstronomical(length.years - start.year), season, date: Option.none() };
    }),
    Match.when('full-years', () => ({
      ...fromAstronomical(astronomical(start.year, start.era) + length.years),
      season,
      date: Option.none(),
    })),
    Match.when('add', () => {
      if (start.era !== 'AD') return { invalid: 'add needs an AD start' };
      return { year: start.year + length.years, era: 'AD' as const, season, date: Option.none() };
    }),
    Match.when('calendar', () =>
      Option.match(Option.fromUndefinedOr(start.date), {
        onNone: () => ({ invalid: 'calendar needs a start with a date' }),
        onSome: (date) => {
          if (start.era !== 'AD') return { invalid: 'calendar needs an AD start' };
          const end = calendarEnd(start.year, date, length.years, length.days);
          return { year: end.year, era: 'AD' as const, season, date: Option.some(end.date) };
        },
      }),
    ),
    Match.exhaustive,
  );
};
