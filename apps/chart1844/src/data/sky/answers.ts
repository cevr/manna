import { Match, Option } from 'effect';

import { astronomical } from '../../reckon.ts';
import type { Era } from '../../schema.ts';
import { civilOf, dayNumber, egyptianDay, eraYear, tishri, weekdayOf } from './calendar.ts';
import { eclipses, moons, years } from './computed.ts';
import { regnals } from './regnals.ts';
import type { Day, Instant, Lunation, Question } from './schema.ts';

/** What the tables answer: whether the claim holds, and what they give, in plain words. */
export type Answer = { readonly holds: boolean; readonly found: string };

const FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

type Asked<Tag extends Question['_tag']> = Extract<Question, { readonly _tag: Tag }>;

type Monthday = { readonly month: number; readonly day: number };

/** A date in words: "3 April". */
export const dateText = (at: Monthday): string => `${at.day} ${FULL[at.month - 1]}`;

/** A day in words, with its weekday: "Friday 3 April". */
export const dayText = (at: Monthday & { readonly weekday: string }): string =>
  `${at.weekday} ${dateText(at)}`;

/** A year as the page writes it: a year of our own age bare, an older one with its era. */
const yearText = (year: number, era: Era): string => {
  if (era === 'BC') return `${year} B.C.`;
  if (year < 1000) return `A.D. ${year}`;
  return String(year);
};

const JERUSALEM_MINUTES = 141;

/** The day an instant of Universal Time falls on by Jerusalem's mean time. */
export const jerusalemDay = (at: Instant): Day => {
  const [hour = 0, minute = 0] = at.time.split(':').map(Number);
  const after = Math.floor((hour * 60 + minute + JERUSALEM_MINUTES) / 1440);
  const number = dayNumber({ ...at, year: astronomical(at.year, at.era) }) + after;
  const { year, month, day } = civilOf(number);
  return { ...eraYear(year), month, day, weekday: weekdayOf(number) };
};

const yearOf = (year: number, era: Era) =>
  Option.fromUndefinedOr(years.find((each) => each.year === year && each.era === era));

/** A year's spring or autumn moon by the reckoning that takes it, where the tables hold it. */
export const moonOf = (
  year: number,
  era: Era,
  month: Lunation['month'],
  season: 'spring' | 'autumn' = 'spring',
): Option.Option<Lunation> =>
  Option.flatMap(yearOf(year, era), (row) =>
    Option.fromUndefinedOr(row[season].find((each) => each.month === month)),
  );

/** The daylight of a numbered day of a moon, where the tables hold it. */
export const numbered = (moon: Lunation, number: number): Option.Option<Day> =>
  Option.map(
    Option.fromUndefinedOr(moon.days.find((each) => each.number === number)),
    (each) => each.day,
  );

type Wanted = { readonly weekday?: string; readonly date?: Monthday };

const matches = (at: Day, { weekday = at.weekday, date = at }: Wanted) =>
  weekday === at.weekday && date.month === at.month && date.day === at.day;

const answer = (at: Day, wanted: Wanted): Answer => ({
  holds: matches(at, wanted),
  found: dayText(at),
});

const civilAnswer = (number: number, year: number, date: Monthday): Answer => {
  const civil = civilOf(number);
  const { year: shown, era } = eraYear(civil.year);
  return {
    holds: civil.year === year && civil.month === date.month && civil.day === date.day,
    found: `${dateText(civil)} ${yearText(shown, era)}`,
  };
};

const LIFETIME = [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36];

const ofEclipse = (asked: Asked<'EclipseOn'>) =>
  Option.map(
    Option.fromUndefinedOr(eclipses.find((each) => each.id === asked.eclipse)),
    ({ sight }): Answer => ({
      holds:
        sight.local.year === asked.year &&
        sight.local.era === asked.era &&
        matches(sight.local, asked),
      found: `${dateText(sight.local)} ${yearText(sight.local.year, sight.local.era)}`,
    }),
  );

const ofSun = (asked: Asked<'NoSolarEclipse'>): Answer => {
  const found = eclipses.filter(
    (each) =>
      each.kind === 'solar' &&
      astronomical(each.greatest.year, each.greatest.era) === asked.year &&
      (!asked.total || (each.type === 'total' && each.sight.place === 'Jerusalem')),
  );
  return {
    holds: found.length === 0,
    found: found.map((each) => dateText(each.greatest)).join(', '),
  };
};

const FRIDAY_OF = {
  'full moon': (moon: Lunation) => Option.some(jerusalemDay(moon.fullMoon.computed)),
  fourteenth: (moon: Lunation) => numbered(moon, 14),
};

const ofFridays = (asked: Asked<'OnlyFriday'>): Answer => {
  const found = LIFETIME.filter((year) =>
    Option.exists(
      Option.flatMap(moonOf(year, 'AD', 'equinox'), FRIDAY_OF[asked.of]),
      (at) => at.weekday === 'Friday',
    ),
  );
  return { holds: found.every((year) => year === asked.year), found: found.join(', ') };
};

const DAY_OF_MONTH = {
  'new moon': (moon: Lunation) => Option.some(jerusalemDay(moon.newMoon.computed)),
  crescent: (moon: Lunation) => Option.some(moon.crescent.evening),
  first: (moon: Lunation) => numbered(moon, 1),
  tenth: (moon: Lunation) => numbered(moon, 10),
};

const ofFullMoon = (asked: Asked<'FullMoonOn'>) =>
  Option.map(moonOf(asked.year, 'AD', asked.month), (moon) => {
    const given = answer(jerusalemDay(moon.fullMoon.computed), asked);
    return { ...given, holds: given.holds !== (asked.denied ?? false) };
  });

const ofSeventh = (asked: Asked<'SeventhYear'>) =>
  Option.map(
    Option.fromUndefinedOr(regnals.find((each) => each.id === asked.reckoning)?.seventh),
    ({ from, to }): Answer => ({
      holds: {
        begins: from === asked.year,
        'takes in': from >= asked.year && to <= asked.year,
      }[asked.role],
      found: `${from} to ${to} B.C.`,
    }),
  );

const given = (asked: Question): Option.Option<Answer> =>
  Match.valueTags(asked, {
    EclipseOn: ofEclipse,
    NoSolarEclipse: (each) => Option.some(ofSun(each)),
    FourteenthOn: (each) =>
      moonOf(each.year, each.era, each.month).pipe(
        Option.flatMap((moon) => numbered(moon, 14)),
        Option.map((at) => answer(at, each)),
      ),
    FullMoonOn: ofFullMoon,
    OnlyFriday: (each) => Option.some(ofFridays(each)),
    DateOn: ({ year, month, day, weekday }) => {
      const at = {
        ...eraYear(year),
        month,
        day,
        weekday: weekdayOf(dayNumber({ year, month, day })),
      };
      return Option.some(answer(at, { weekday }));
    },
    EquinoxOn: ({ year, date }) =>
      Option.map(yearOf(year, 'AD'), (row) => answer(jerusalemDay(row.equinox), { date })),
    MonthOf1844: ({ month, season, at, date }) =>
      moonOf(1844, 'AD', month, season).pipe(
        Option.flatMap(DAY_OF_MONTH[at]),
        Option.map((day) => answer(day, { date })),
      ),
    CrescentAge: ({ hours }) =>
      Option.map(moonOf(1844, 'AD', 'barley', 'autumn'), ({ crescent }) => ({
        holds: Math.abs(crescent.hours - hours) <= 2,
        found: `${crescent.hours} hours`,
      })),
    FixedTenthOn: ({ year, date }) => Option.some(civilAnswer(tishri(year + 3761) + 9, year, date)),
    MoonOn: ({ moon, date }) =>
      Option.map(Option.fromUndefinedOr(moons.find((each) => each.id === moon)), (found) =>
        answer(found.moon.computed, { date }),
      ),
    SeventhYear: ofSeventh,
    ThothOn: ({ nabonassar, year, date }) =>
      Option.some(civilAnswer(egyptianDay(nabonassar, 1, 1), 1 - year, date)),
  });

/** What the computed tables answer a claim's question; a question of an eclipse, a moon or a year they do not hold does not hold. */
export const answerOf = (asked: Question): Answer =>
  Option.getOrElse(given(asked), () => ({ holds: false, found: 'nothing the tables hold' }));

const HOW = {
  EclipseOn: 'By the time of the place that saw it.',
  NoSolarEclipse:
    'The two eclipses of the sun in that year, the first and the second, as Jerusalem saw them.',
  FourteenthOn: 'The fourteenth counted from the crescent; the fifteenth begins that evening.',
  FullMoonOn: 'By the time of Jerusalem.',
  OnlyFriday:
    'Two of the years 26 to 36, by the time of Jerusalem, the fourteenth counted from the crescent.',
  DateOn: 'By the Julian calendar.',
  EquinoxOn: 'By the time of Jerusalem.',
  MonthOf1844:
    'At Jerusalem, counted from the crescent, first to be seen 40 hours after the new moon of the night of October 11 to 12.',
  CrescentAge: 'At Jerusalem.',
  FixedTenthOn: 'By the fixed calendar of the Rabbinical Jews.',
  MoonOn: 'By Universal Time.',
  SeventhYear: 'By the regnal records.',
  ThothOn: 'By the Egyptian year of 365 days.',
} satisfies Record<Question['_tag'], string>;

/** How the tables came to an answer, in plain words. */
export const howOf = (asked: Question): string => HOW[asked._tag];
