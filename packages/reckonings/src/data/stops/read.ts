import { Array as Arr, Option } from 'effect';

import type { Moment, Quote } from '../../schema.ts';
import { lineOf, partOf, quotationId, quotations, recordOf, verseOf } from './find.ts';
import type { Block } from './stop.ts';

/** A run of a paragraph, and the quotation whose words it ends on, if it does. */
export interface Run {
  readonly text: string;
  readonly quotation: Option.Option<string>;
}

/** A paragraph of a stop as it is read: its runs, then the quotations that stand behind it whole and its verses. */
export interface Reading {
  readonly runs: ReadonlyArray<Run>;
  readonly behind: ReadonlyArray<string>;
  readonly refs: ReadonlyArray<string>;
}

/** The data's words as the tour prints them: B.C. and A.D. with their stops, and quotation marks curled. No word changes. */
export const typeset = (text: string): string =>
  text
    .replace(/(\d) BC\.(?=\s|$)/g, '$1 B.C.')
    .replace(/(\d) BC\b/g, '$1 B.C.')
    .replace(/\bAD (\d)/g, 'A.D. $1')
    .replace(/(^|[\s([])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([“])'(?=\w)/g, '$1‘')
    .replace(/'/g, '’');

/** The shortest words in quotation marks that are taken for a writer's own and given their note. */
const PHRASE_FROM = 16;

const plain = (text: string) =>
  text
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,;]$/, '')
    .toLowerCase();

/** The quotation that holds `phrase`, one of the record's own before any other. */
const holding = (phrase: string, own: ReadonlyArray<Quote>): Option.Option<string> =>
  Option.map(
    Arr.findFirst([...own, ...quotations], (quote) => plain(quote.text).includes(plain(phrase))),
    (quote) => quotationId(quote),
  );

/** A record's words cut after each phrase a quotation holds, each quotation noted once. */
const runsOf = (text: string, own: ReadonlyArray<Quote>): ReadonlyArray<Run> => {
  const runs: Run[] = [];
  const noted = new Set<string>();
  let from = 0;
  for (const match of text.matchAll(/“([^”]+)”[.,;:]?/g)) {
    const [whole, phrase = ''] = match;
    const found = Option.filter(
      Option.flatMap(
        Option.liftPredicate(phrase, (words) => words.length >= PHRASE_FROM),
        (words) => holding(words, own),
      ),
      (id) => !noted.has(id),
    );
    for (const id of Option.toArray(found)) {
      const to = match.index + whole.length;
      noted.add(id);
      runs.push({ text: text.slice(from, to), quotation: Option.some(id) });
      from = to;
    }
  }
  if (from < text.length) runs.push({ text: text.slice(from), quotation: Option.none() });
  return runs;
};

const told = (text: string, own: ReadonlyArray<Quote>, shown: ReadonlyArray<Quote>): Reading => {
  const runs = runsOf(typeset(text), own);
  const noted = new Set(runs.flatMap((run) => Option.toArray(run.quotation)));
  return {
    runs,
    behind: Arr.dedupe(shown.map((quote) => quotationId(quote))).filter((id) => !noted.has(id)),
    refs: [],
  };
};

/** The words a block sets as a paragraph: none for one set as a verse or large, or that points at nothing. */
export const readingOf = (block: Block): Option.Option<Reading> => {
  if (block._tag === 'Line')
    return Option.map(lineOf(block), (line) => ({
      ...told(line.text, line.quotes, line.quotes),
      refs: Arr.dedupe(line.scriptures.map(({ ref }) => ref)),
    }));
  if (block._tag === 'Paragraph')
    return Option.flatMap(recordOf(block.record), (record) =>
      Option.map(partOf(block.record, 'paragraph'), (text) =>
        told(text, record.quotes, record.quotes.slice(0, block.quotations)),
      ),
    );
  if (block._tag === 'Standing')
    return Option.flatMap(recordOf(block.record), (record) =>
      Option.map(partOf(block.record, 'standing'), (text) =>
        told(text, record.standing, record.standing),
      ),
    );
  if (block._tag === 'Joining')
    return Option.some({
      runs: [
        {
          text: block.sentences.map((sentence) => sentence.text).join(' '),
          quotation: Option.none(),
        },
      ],
      behind: [],
      refs: [],
    });
  return Option.none();
};

/** The quotations a block shows, in reading order, by id. */
export const quotationsOf = (block: Block): ReadonlyArray<string> => {
  if (block._tag === 'Pull') return [block.quotation];
  return Option.match(readingOf(block), {
    onNone: () => [],
    onSome: ({ runs, behind }) => [
      ...runs.flatMap((run) => Option.toArray(run.quotation)),
      ...behind,
    ],
  });
};

/** Whether a pointer names something the data holds. */
export const holds = (block: Block): boolean => {
  if (block._tag === 'Verse') return Option.isSome(verseOf(block));
  return Option.isSome(readingOf(block)) || block._tag === 'Pull';
};

/** A point in time as the tour prints it, with its season where the reckoner gave one ("autumn 677 B.C."). */
export const momentOf = (moment: Pick<Moment, 'year' | 'era' | 'season'>): string => {
  const season = Option.match(Option.fromUndefinedOr(moment.season), {
    onNone: () => '',
    onSome: (name) => `${name} `,
  });
  if (moment.era === 'BC') return `${season}${String(moment.year)} B.C.`;
  if (moment.year < 1000) return `${season}A.D. ${String(moment.year)}`;
  return `${season}${String(moment.year)}`;
};
