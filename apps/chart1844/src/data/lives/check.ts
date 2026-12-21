import { Option } from 'effect';

import type { Sources } from '../../corpus.ts';
import { astronomical } from '../../reckon.ts';
import type { Era, Period, Quote, Scripture } from '../../schema.ts';
import { paragraphNamed, quotedIn, wordCount } from '../../sources.ts';
import { works } from '../index.ts';
import { eraOf } from './axis.ts';
import { numbersIn } from './figures.ts';
import type { AxisYear, Reading, Reference } from './schema.ts';

/** No problem when the check holds, else the one problem named. */
export const unless = (holds: boolean, problem: string): ReadonlyArray<string> =>
  [problem].filter(() => !holds);

/** A field that may be absent, as an Option. */
export const present = Option.fromUndefinedOr;

/** What is wrong with a year on the axis: its year of the era not the one its year from creation gives. */
export const axisProblems = (label: string, at: AxisYear): ReadonlyArray<string> => {
  const year = present(at.year);
  const era = present(at.era);
  const same = Option.match(eraOf(at.am), {
    onNone: () => Option.isNone(year) && Option.isNone(era),
    onSome: (expected) =>
      Option.contains(year, expected.year) && Option.contains(era, expected.era),
  });
  const shown = (figure: Option.Option<string | number>) =>
    Option.getOrElse(Option.map(figure, String), () => '-');
  return unless(same, `${label}: A.M. ${at.am} recorded as ${shown(year)} ${shown(era)}`);
};

/**
 * What is wrong with a reference history: no title, no URL or citation (an http address, or a citation of a work
 * and its place), no date it was read, or no note of what it backs.
 */
export const referenceProblems = (label: string, reference: Reference): ReadonlyArray<string> => [
  ...unless(reference.title.trim().length > 0, `${label}: a reference with no title`),
  ...unless(
    /^https?:\/\/\S+$/.test(reference.source.replace(/^[^,]*,\s*/, '')) ||
      reference.source.trim().split(/\s+/).length >= 3,
    `${label}: ${reference.title} has no URL or citation`,
  ),
  ...unless(
    /^\d{4}-\d{2}-\d{2}$/.test(reference.read),
    `${label}: ${reference.title} has no date read`,
  ),
  ...unless(reference.note.trim().length > 0, `${label}: ${reference.title} backs nothing`),
];

/** A year of the era as one number on a line with no year zero, for ordering. */
export const lineOf = (at: { readonly year: number; readonly era: Era }) =>
  astronomical(at.year, at.era);

/** The start or end of a period as a year of the era. */
export const edgeOf = (period: Period, role: 'start' | 'end') => {
  const moment = period[role];
  return { year: moment.year, era: moment.era };
};

const workIds = new Set(works.map((work) => work.id));

/** What is wrong with a quotation against the committed sources: no such work or paragraph, not word for word, over 30 words, or spliced. */
export const quoteProblems = (read: Sources, quote: Quote): ReadonlyArray<string> => {
  if (!workIds.has(quote.work)) return [`no work ${quote.work}`];
  const paragraphs = Option.getOrElse(present(read.byWork.get(quote.work)), () => []);
  return [
    ...Option.match(paragraphNamed(paragraphs, quote.ref), {
      onNone: () => [`${quote.ref}: no one paragraph of ${quote.work} has this refcode`],
      onSome: (found) =>
        unless(quotedIn(found.text, quote.text), `${quote.ref}: not word for word: ${quote.text}`),
    }),
    ...unless(wordCount(quote.text) <= 30, `${quote.ref}: over 30 words: ${quote.text}`),
    ...unless(!/\.\.\.|…/.test(quote.text), `${quote.ref}: spliced: ${quote.text}`),
  ];
};

/** What is wrong with a Scripture against the committed KJV: a verse not in hand, or words not in it. */
export const scriptureProblems = (read: Sources, scripture: Scripture): ReadonlyArray<string> => {
  const verse = read.verses.find((each) => each.ref === scripture.ref);
  if (!verse) return [`no verse ${scripture.ref}`];
  return unless(quotedIn(verse.text, scripture.text), `${scripture.ref}: ${scripture.text}`);
};

/**
 * Whether some quotation prints a year: the year of the era or the year from creation standing alone, or the two
 * run together as Miller's table prints them inside a row of figures.
 */
export const printsYear = (
  quotes: ReadonlyArray<{ readonly text: string }>,
  at: { readonly am?: number; readonly year?: number },
): boolean => {
  const year = present(at.year);
  const am = present(at.am);
  const figures = [...Option.toArray(year), ...Option.toArray(am)];
  const together = Option.map(Option.all([am, year]), ([first, second]) => `${first}${second}`);
  return quotes.some(
    (quote) =>
      figures.some((figure) => new RegExp(`(^|\\D)${figure}(\\D|$)`).test(quote.text)) ||
      Option.exists(together, (run) => quote.text.replace(/\s/g, '').includes(run)),
  );
};

/**
 * What is wrong with a reading: its figure the axis's own, or printed, as a whole number in figures or in words, in
 * none of its reader's own words (the quotes its reader wrote, or the verse it reads plainly); or its reader not the
 * author of one of its quotes (a verse read plainly: not one of its verses).
 */
export const readingProblems = (label: string, reading: Reading): ReadonlyArray<string> => {
  const own: ReadonlyArray<{ readonly text: string }> = Option.match(
    Option.fromNullishOr(/^(.+), read plainly$/.exec(reading.by)),
    {
      onNone: () => reading.quotes.filter((quote) => quote.by === reading.by),
      onSome: ([, verse]) => reading.scriptures.filter((scripture) => scripture.ref === verse),
    },
  );
  const printed = own.some((each) =>
    numbersIn(each.text).some((figure) => figure.value === reading.reads),
  );
  return [
    ...unless(
      reading.reads !== reading.axis,
      `${label}: ${reading.figure} reads ${reading.reads}, the axis's own figure`,
    ),
    ...unless(
      printed,
      `${label}: ${reading.figure} reads ${reading.reads}, printed in none of its quotes or verses`,
    ),
    ...unless(
      own.length > 0,
      `${label}: ${reading.by} reads ${reading.figure}, but no quote or verse of the reading is theirs`,
    ),
  ];
};
