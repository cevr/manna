/** Which rule a civil date follows: the Julian for every year to 1582, the Gregorian for 1780, 1833 and 1844. */
export type Calendar = 'julian' | 'gregorian';

/** A civil date, its year counted by astronomers: 0 is 1 B.C., -456 is 457 B.C. */
export type Civil = { readonly year: number; readonly month: number; readonly day: number };

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const remainder = (value: number, by: number) => ((value % by) + by) % by;

/** The calendar in force at Jerusalem's date as the page gives it: Julian to 1582, Gregorian after. */
export const calendarOf = (year: number): Calendar => {
  if (year > 1582) return 'gregorian';
  return 'julian';
};

/** The Julian day number of a civil date, the whole number of the day that begins at its noon. */
export const dayNumber = ({ year, month, day }: Civil): number => {
  const early = Math.floor((14 - month) / 12);
  const from = year + 4800 - early;
  const days =
    day + Math.floor((153 * (month + 12 * early - 3) + 2) / 5) + 365 * from + Math.floor(from / 4);
  if (calendarOf(year) === 'julian') return days - 32083;
  return days - Math.floor(from / 100) + Math.floor(from / 400) - 32045;
};

/** The Gregorian centuries before a day and the days left after them; the Julian calendar drops no leap day, so its days are counted in one run. */
const centuryOf = (number: number) => {
  if (number <= 2299160) return { century: 0, shifted: number + 32082 };
  const century = Math.floor((4 * (number + 32044) + 3) / 146097);
  return { century, shifted: number + 32044 - Math.floor((146097 * century) / 4) };
};

/** The civil date of a Julian day number. */
export const civilOf = (number: number): Civil => {
  const { century, shifted } = centuryOf(number);
  const years = Math.floor((4 * shifted + 3) / 1461);
  const rest = shifted - Math.floor((1461 * years) / 4);
  const months = Math.floor((5 * rest + 2) / 153);
  const over = Math.floor(months / 10);
  return {
    year: 100 * century + years - 4800 + over,
    month: months + 3 - 12 * over,
    day: rest - Math.floor((153 * months + 2) / 5) + 1,
  };
};

/** The day of the week of a Julian day number: number 0 was a Monday. */
export const weekdayOf = (number: number): Weekday =>
  WEEKDAYS[remainder(number + 1, 7)] ?? 'Sunday';

/** A year as men write it, counted in its era. */
export type EraYear = { readonly year: number; readonly era: 'BC' | 'AD' };

/** The year of the era of an astronomer's year: 0 is 1 B.C. */
export const eraYear = (year: number): EraYear => {
  if (year > 0) return { year, era: 'AD' };
  return { year: 1 - year, era: 'BC' };
};

/** Days from the first of Tishri of the Hebrew year 1 to that of a year, by the fixed calendar: its mean new moon and its postponements. */
const elapsed = (year: number): number => {
  const months = Math.floor((235 * year - 234) / 19);
  const parts = 12084 + 13753 * months;
  const day = 29 * months + Math.floor(parts / 25920);
  if (remainder(3 * (day + 1), 7) < 3) return day + 1;
  return day;
};

/** The Julian day number of the first of Tishri of a Hebrew year by the fixed calendar the Rabbinical Jews use. */
export const tishri = (year: number): number => {
  const [before, at, after] = [elapsed(year - 1), elapsed(year), elapsed(year + 1)];
  if (after - at === 356) return 347998 + at + 2;
  return 347998 + at + Number(at - before === 382);
};

const NABONASSAR = dayNumber({ year: -746, month: 2, day: 26 });

/**
 * The Julian day number of a day of the Egyptian year of 365 days without a leap day, its years counted from
 * Nabonassar as Ptolemy counts them (the first of Thoth of year 1 is 26 February 747 B.C.), its months 1 (Thoth) to 12.
 */
export const egyptianDay = (year: number, month: number, day: number): number =>
  NABONASSAR + 365 * (year - 1) + 30 * (month - 1) + day - 1;
