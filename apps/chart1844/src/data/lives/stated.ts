import { Option } from 'effect';

import { unless } from './check.ts';
import { numbersIn } from './figures.ts';
import { present } from './present.ts';
import type { Reading } from './schema.ts';

/** What a number tells: a `year` of an era, the `place` of a year in a reign or a life, a `count` of years, or a `date`: days, months, or a year with no era, as "the 1850 chart". */
type Kind = 'year' | 'place' | 'count' | 'date';
type Stated = {
  readonly value: number;
  readonly kind: Kind;
  readonly text: string;
  readonly start: number;
  readonly end: number;
};

const REFERENCE =
  /(?:\d )?[A-Z][a-z]+ \d+:\d+(?:[-, ;:]+(?:and )?\d+)*|\b(?!(?:BC|AD|AM)\b)[A-Z][A-Z0-9]+ [\d.]+\b|\bvs?\. ?\d+(?:, \d+)*|\b\d+:\d+(?:[-, ;:]+\d+)*/g;
const ERA_BEFORE = /(?:\bB\.?\s?C\.?|\bA\.?\s?[DM]\.?|before Christ)\s*$/;
const ERA_AFTER =
  /^\s*(?:B\.?\s?C\b|A\.?\s?D\b|years (?:before (?:the birth of )?Christ|from creation))/;
const FIRST_LONG_YEAR = 1000;

const kindOf = (value: number, ordinal: boolean, before: string, after: string): Kind => {
  if (ordinal) return 'place';
  if (/^\s*(?:days|months)\b/.test(after)) return 'date';
  if (ERA_BEFORE.test(before) || ERA_AFTER.test(after)) return 'year';
  if (value >= FIRST_LONG_YEAR && !/^\s*years\b/.test(after)) return 'date';
  return 'count';
};
/** The numbers a text states, each with what it tells and where it stands, those of a reference left out. */
export const statedIn = (text: string): ReadonlyArray<Stated> => {
  const plain = text.replace(REFERENCE, (reference) => ' '.repeat(reference.length));
  let read = 0;
  return numbersIn(plain).map(({ value, ordinal, text: words }) => {
    const start = plain.indexOf(words, read);
    const end = start + words.length;
    read = end;
    const kind = kindOf(value, ordinal, plain.slice(0, start), plain.slice(end));
    return { value, kind, text: words, start, end };
  });
};

type Measure = 'year' | 'place' | 'count' | 'age';
/** What a figure is, by its label: the year of an era, a count of years, an age, or the place of a year. */
const measured = (figure: string): Measure => {
  if (/\byear (?:B\.C\.|A\.D\.|from creation)/.test(figure)) return 'year';
  if (/\byears\b/.test(figure)) return 'count';
  if (/\bage\b/.test(figure)) return 'age';
  return 'place';
};
/** The numbers of a note that tell what a figure of each kind does: an age is told by the year of the life it falls in too. */
const TELLS: Readonly<Record<Measure, ReadonlyArray<Kind>>> = {
  year: ['year'],
  place: ['place'],
  count: ['count'],
  age: ['count', 'place'],
};
/**
 * The numbers in a man's own words that can give a figure of each kind. He may give a count by its last year ("in the four
 * hundred and eightieth year after"), and a year before Christ by the years to it; a year of an era gives no count.
 */
const GIVES: Readonly<Record<Measure, ReadonlyArray<Kind>>> = {
  year: ['year', 'count'],
  place: ['place'],
  count: ['count', 'place'],
  age: ['count', 'place'],
};

/** A printed figure: a `Reading`, or a `ReferenceReading`, which prints no man's words. */
type Figured = Pick<Reading, 'figure' | 'axis' | 'reads' | 'note' | 'others'> &
  Partial<Pick<Reading, 'by' | 'quotes' | 'scriptures'>>;

/**
 * What is wrong between a printed figure and the sentence and words printed beside it: a number of the figure's kind in the
 * note that is not the axis's, not the reader's, nor so many years between the two, unless `others` says what else it counts;
 * a reader's figure that his own words give only as another thing, as Bliss's "B. C. 5" for his "Four years before"; and an
 * `others` that is not in the note or that nothing needs.
 */
export const statedProblems = (label: string, reading: Figured): ReadonlyArray<string> => {
  const { figure, axis, reads, note } = reading;
  const kind = measured(figure);
  const wordsOf = (by: string) => [
    ...(reading.quotes ?? []).filter((quote) => quote.by === by),
    ...(reading.scriptures ?? []).filter((verse) => by === `${verse.ref}, read plainly`),
  ];
  const named = new Set(statedIn(figure).map(({ value }) => value));
  const strays = statedIn(note)
    .filter((each) => TELLS[kind].includes(each.kind) && !named.has(each.value))
    .filter(({ value }) => value !== axis && value !== reads)
    .filter((each) => each.kind !== 'count' || each.value !== Math.abs(axis - reads));
  const others = (reading.others ?? []).map((other) => {
    const start = note.indexOf(other.words);
    return { ...other, start, end: start + other.words.length };
  });
  const holds = (
    { start, end }: { readonly start: number; readonly end: number },
    number: Stated,
  ): boolean => start >= 0 && start <= number.start && number.end <= end;
  return [
    ...Option.toArray(present(reading.by)).flatMap((by) =>
      unless(
        wordsOf(by).some(({ text }) =>
          statedIn(text).some((each) => each.value === reads && GIVES[kind].includes(each.kind)),
        ),
        `${label}: ${figure}: ${reads} by ${by}, whose own words do not give it as that`,
      ),
    ),
    ...strays
      .filter((stray) => !others.some((other) => holds(other, stray)))
      .map(
        ({ text }) =>
          `${label}: ${figure}: "${text}" beside ${axis} on the axis and ${reads}: correct the figure, or say in others what it counts`,
      ),
    ...others
      .filter((other) => !strays.some((stray) => holds(other, stray)))
      .map(({ words }) => `${label}: ${figure}: others has "${words}", which nothing needs`),
  ];
};
