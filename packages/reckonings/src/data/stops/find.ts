import { Array as Arr, Option } from 'effect';

import type { Moment, Quote, Scripture, StoryChapter, StoryLine } from '../../schema.ts';
import { chartElements, periods, story, toCome, witnesses } from '../index.ts';
import type { LinePointer, PartName, VersePointer } from './stop.ts';

/** A record as a stop reads it: its words by part, who reckoned it, and the quotations it rests on. */
export interface Found {
  readonly id: string;
  readonly who: string;
  readonly parts: ReadonlyMap<PartName, string>;
  readonly quotes: ReadonlyArray<Quote>;
  readonly standing: ReadonlyArray<Quote>;
  readonly scriptures: ReadonlyArray<Scripture>;
  readonly span: Option.Option<{ readonly start: Moment; readonly end: Moment }>;
}

interface Told {
  readonly id: string;
  readonly title: string;
  readonly depth: { readonly line: string; readonly paragraph: string };
  readonly quotes: ReadonlyArray<Quote>;
}

const foundOf = (record: Told): Found => ({
  id: record.id,
  who: '',
  parts: new Map([
    ['title', record.title],
    ['line', record.depth.line],
    ['paragraph', record.depth.paragraph],
  ]),
  quotes: record.quotes,
  standing: [],
  scriptures: [],
  span: Option.none(),
});

const records: ReadonlyMap<string, Found> = new Map(
  [
    ...[...witnesses, ...toCome].map(foundOf),
    ...chartElements.map((element): Found => {
      const found = foundOf(element);
      return { ...found, parts: new Map([...found.parts, ['position', element.position]]) };
    }),
    ...periods.map((period): Found => {
      const found = foundOf(period);
      return {
        ...found,
        who: period.reckonedBy,
        parts: new Map([...found.parts, ['standing', period.standing.summary]]),
        standing: period.standing.quotes,
        scriptures: period.scriptures,
        span: Option.some({ start: period.start, end: period.end }),
      };
    }),
  ].map((found) => [found.id, found] as const),
);

/** The id of every record a stop can point at. */
export const recordIds: ReadonlyArray<string> = [...records.keys()];

/** The record `id`, if the data holds it. */
export const recordOf = (id: string): Option.Option<Found> =>
  Option.fromUndefinedOr(records.get(id));

/** The words of one part of a record, if it has that part. */
export const partOf = (id: string, part: PartName): Option.Option<string> =>
  Option.flatMap(recordOf(id), (record) => Option.fromUndefinedOr(record.parts.get(part)));

/** The chapter `id` of the story. */
export const chapterOf = (id: string): Option.Option<StoryChapter> =>
  Arr.findFirst(story, (chapter) => chapter.id === id);

/** The line of the story a pointer names. */
export const lineOf = (at: Pick<LinePointer, 'chapter' | 'line'>): Option.Option<StoryLine> =>
  Option.flatMap(chapterOf(at.chapter), (chapter) => Arr.get(chapter.lines, at.line));

/** The Scripture a pointer names. */
export const verseOf = (at: VersePointer): Option.Option<Scripture> =>
  Option.flatMap(lineOf(at), (line) => Arr.findFirst(line.scriptures, ({ ref }) => ref === at.ref));

/** Two quotations of one paragraph that open with the same four words, told apart by a name given by hand. */
export interface Named {
  readonly ref: string;
  readonly text: string;
  readonly id: string;
}

/** The quotations named by hand; a clash that needs one is refused until it stands here. */
const NAMED: ReadonlyArray<Named> = [];

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * The id a quotation is linked by, for good: its reference and its first four words
 * (`gc88-326-1-the-seventy-weeks-must`), or the name given it by hand.
 */
export const quotationId = (
  quote: Pick<Quote, 'ref' | 'text'>,
  named: ReadonlyArray<Named> = NAMED,
): string =>
  Option.match(
    Arr.findFirst(named, (each) => each.ref === quote.ref && each.text === quote.text),
    {
      onNone: () =>
        slug(`${quote.ref} ${(quote.text.match(/[\w’']+/g) ?? []).slice(0, 4).join(' ')}`),
      onSome: ({ id }) => id,
    },
  );

/** Every quotation the records and the story hold, a period's own sum among them. */
export const quotations: ReadonlyArray<Quote> = [
  ...periods.flatMap((period) => [
    ...period.quotes,
    period.arithmetic.quote,
    ...period.standing.quotes,
  ]),
  ...[...witnesses, ...chartElements, ...toCome].flatMap((record) => record.quotes),
  ...story.flatMap((chapter) => chapter.lines.flatMap((line) => line.quotes)),
];

const byId = Arr.groupBy(quotations, (quote) => quotationId(quote));

/** The quotation `id` names: none where no quotation has it, or where two of different words share it. */
export const quotationOf = (id: string): Option.Option<Quote> => {
  const named = Option.getOrElse(Option.fromUndefinedOr(byId[id]), (): ReadonlyArray<Quote> => []);
  return Option.filter(Arr.head(named), (first) => named.every(({ text }) => text === first.text));
};
