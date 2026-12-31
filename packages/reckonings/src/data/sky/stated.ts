import type { Claim, Question } from './schema.ts';
import { eraYear, WEEKDAYS } from './calendar.ts';

const MONTH_NAMES = 'Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec';
const MONTH = `(${MONTH_NAMES})(?!ian)[a-z]*\\.?`;
const DAY = String.raw`(\d{1,2})(?:st|nd|rd|th|d)?(?![\d:])`;
const MONTHS = MONTH_NAMES.split('|');

/** A year, a date or a weekday a quotation states, as one key: `457 BC`, `4/25` or `Friday`. */
export type Stated = { readonly key: string; readonly text: string; readonly at: number };

type Reader = readonly [pattern: RegExp, keys: (groups: ReadonlyArray<string>) => string];

const yearKey = (astronomical: number) => {
  const { year, era } = eraYear(astronomical);
  return `${year} ${era}`;
};
const dateKey = (month: string, day: string) => `${MONTHS.indexOf(month) + 1}/${Number(day)}`;

const READERS: ReadonlyArray<Reader> = [
  [/(?<!\d{3},? )B\. ?C\.?,? ?(\d{1,4})/g, ([year]) => `${year} BC`],
  [/b\. c\. (\d{1,4})/g, ([year]) => `${year} BC`],
  [/A\. ?D\.?,? ?(\d{1,4})/g, ([year]) => `${year} AD`],
  [/(\d{3,4}|\d{1,2}(?=,? ?B\. ?C(?!\.?,? ?\d))),? ?B\. ?C/g, ([year]) => `${year} BC`],
  [/\byear (\d{2})\b/g, ([year]) => `${year} AD`],
  [/\b(1[78]\d\d)\b(?! (?:full )?years)/g, ([year]) => `${year} AD`],
  [/\b(4[2-7]\d\d)(?:th)?\b/g, ([year = '']) => yearKey(Number(year) - 4713)],
  [/\b[uU]\. ?[cC]\. (7\d\d)\b/g, ([year = '']) => yearKey(Number(year) - 753)],
  [new RegExp(`\\b${MONTH} ${DAY}`, 'g'), ([month = '', day = '']) => dateKey(month, day)],
  [
    new RegExp(`\\b${DAY} (?:day )?(?:of )?(?:our )?${MONTH}(?![a-z])`, 'g'),
    ([day = '', month = '']) => dateKey(month, day),
  ],
  [new RegExp(`\\b(${WEEKDAYS.join('|')})\\b`, 'g'), ([weekday = '']) => weekday],
];

/** Every year, date and weekday a text states, in the forms the pioneers write them; a Julian period or a year of Rome is turned into the year of our era. */
export const statedIn = (text: string): ReadonlyArray<Stated> =>
  READERS.flatMap(([pattern, keys]) =>
    [...text.matchAll(pattern)].map((match) => ({
      key: keys(match.slice(1)),
      text: match[0],
      at: match.index,
    })),
  );

const ERAS = {
  SeventhYear: 'BC',
  JourneyIn: 'BC',
  ThothOn: 'BC',
  EclipseOn: 'AD',
  NoSolarEclipse: 'AD',
  FourteenthOn: 'AD',
  FullMoonOn: 'AD',
  OnlyFriday: 'AD',
  DateOn: 'AD',
  EquinoxOn: 'AD',
  MonthOf1844: 'AD',
  CrescentAge: 'AD',
  FixedTenthOn: 'AD',
  MoonOn: 'AD',
} satisfies Record<Question['_tag'], 'BC' | 'AD'>;

const YEARS_NAMED = new Map([
  ['MonthOf1844', 1844],
  ['MoonOn', 1780],
]);

const WEEKDAYS_NAMED = new Map([['OnlyFriday', 'Friday']]);

type Carried = {
  readonly year?: number;
  readonly era?: string;
  readonly date?: { readonly month: number; readonly day: number };
  readonly month?: unknown;
  readonly day?: number;
  readonly weekday?: string;
  readonly hours?: number;
};

/** The keys a question carries to the tables. */
const askedBy = (asked: Question): ReadonlyArray<string> => {
  const carried: Carried = asked;
  const year = carried.year ?? YEARS_NAMED.get(asked._tag);
  const era = carried.era ?? ERAS[asked._tag];
  return [
    `${year} ${era}`,
    `${carried.date?.month ?? carried.month}/${carried.date?.day ?? carried.day}`,
    carried.weekday ?? WEEKDAYS_NAMED.get(asked._tag) ?? '',
  ];
};

/** What a claim's quotations state that neither a question puts to the tables nor an aside accounts for, and an aside that is no word of them. */
export const statedProblems = (claim: Claim): ReadonlyArray<string> => {
  const asked = new Set(claim.asks.flatMap(askedBy));
  const asides = claim.asides ?? [];
  const loose = claim.quotes.flatMap((quote) =>
    statedIn(quote.text)
      .filter(({ key }) => !asked.has(key))
      .filter(
        ({ text, at }) =>
          !asides.some(({ says }) => {
            const from = quote.text.indexOf(says);
            return from >= 0 && from <= at && at + text.length <= from + says.length;
          }),
      )
      .map(({ key, text }) => `${claim.id}: "${text}" (${key}) is put to no table`),
  );
  const idle = asides
    .filter(({ says }) => !claim.quotes.some((quote) => quote.text.includes(says)))
    .map(({ says }) => `${claim.id}: no words "${says}"`);
  return [...new Set([...loose, ...idle])];
};
