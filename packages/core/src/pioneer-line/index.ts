/**
 * The pioneer line: every book of the paragraph corpus ruled in or out of the
 * owner's line ("Ellen White, U. Smith, Haskell, J. N. Andrews, James White,
 * J. H. Waggoner, Loughborough, Bates, A. T. Jones, E. J. Waggoner, Prescott,
 * William Miller, Samuel Snow and the other Millerite writers; every lifetime
 * edition"), each from its own front matter. `README.md` says how a row reads.
 */

import { Option, Schema } from 'effect';

import data from './books.json';

/** Whether a book is on the line, off it, or left off because its front matter does not settle it. */
export const PioneerRuling = Schema.Literals(['kept', 'out', 'doubtful-out']);
export type PioneerRuling = typeof PioneerRuling.Type;

/** A run of a later printing's added matter (a foreword, prologue, sketch, appendix, notes or
 *  index), from the paragraph with corpus ref code `from` to the one with `to` in corpus order. */
export const LaterApparatus = Schema.Struct({
  from: Schema.String,
  to: Schema.String,
  what: Schema.String,
});
export type LaterApparatus = typeof LaterApparatus.Type;

/** One corpus book's row in the list (`README.md`, "A row"). */
export const PioneerBook = Schema.Struct({
  id: Schema.Int,
  code: Schema.String,
  title: Schema.String,
  author: Schema.String,
  kind: Schema.String,
  ruling: PioneerRuling,
  rule: Schema.String,
  year: Schema.optionalKey(Schema.Int),
  yearFrom: Schema.String,
  printing: Schema.optionalKey(Schema.Int),
  evidence: Schema.optionalKey(Schema.String),
  attribution: Schema.optionalKey(Schema.String),
  until: Schema.optionalKey(Schema.String),
  overlap: Schema.optionalKey(
    Schema.Struct({
      code: Schema.String,
      pages: Schema.Array(Schema.Tuple([Schema.Int, Schema.Int])),
      note: Schema.String,
    }),
  ),
  apparatus: Schema.optionalKey(Schema.Array(LaterApparatus)),
});
export type PioneerBook = typeof PioneerBook.Type;

/** The list as committed: the corpus it was read from, the line authors' deaths and every book's row. */
export const PioneerLine = Schema.Struct({
  corpus: Schema.String,
  lineAuthorsDied: Schema.Record(
    Schema.String,
    Schema.Struct({ date: Schema.String, source: Schema.String }),
  ),
  books: Schema.Array(PioneerBook),
});
export type PioneerLine = typeof PioneerLine.Type;

const decodeLine = Schema.decodeUnknownSync(PioneerLine);
const decoded: PioneerLine[] = [];

/** The committed list, decoded once on first use, so a module that only imports this one pays nothing. */
export const pioneerLine = (): PioneerLine => {
  const line = decoded[0] ?? decodeLine(data);
  if (decoded.length === 0) decoded.push(line);
  return line;
};

/** A book's row by its corpus book id, if the list has one. */
export const pioneerBook = (id: number): Option.Option<PioneerBook> =>
  Option.fromUndefinedOr(pioneerLine().books.find((book) => book.id === id));

/** A corpus book as its books table gives it. */
export interface CorpusBookRow {
  readonly id: number;
  readonly code: string;
}

/** The corpus books the list has no row for, and the list rows whose book the corpus no longer holds. */
export const listCoverage = (list: readonly PioneerBook[], corpus: readonly CorpusBookRow[]) => {
  const listed = new Set(list.map((book) => book.id));
  const held = new Set(corpus.map((book) => book.id));
  return {
    unlisted: corpus.filter((book) => !listed.has(book.id)),
    gone: list.filter((book) => !held.has(book.id)),
  };
};

const MONTHS = [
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
const DATED = new RegExp(
  `(${MONTHS.join('|')})\\.?\\s+(\\d{1,2}),\\s*(1[6-9]\\d\\d|20\\d\\d)`,
  'u',
);
const YEAR = /(?:^|\s)(1[6-9]\d\d|20\d\d)(?=,|\s|$)/u;

/** An item's date from its ref code: "RH July 16, 1915, par. 3" gives 1915-07-16; a ref that
 *  names only a year ("Lt 12, 1915, par. 1", "GCB 1895, page 30.8") gives the year alone;
 *  none when the ref names no date. */
export const itemDate = (ref: string): Option.Option<string> =>
  Option.fromNullishOr(DATED.exec(ref)).pipe(
    Option.map(
      (day) =>
        `${day[3] ?? ''}-${String(MONTHS.indexOf(day[1] ?? '') + 1).padStart(2, '0')}-${(day[2] ?? '').padStart(2, '0')}`,
    ),
    Option.orElse(() =>
      Option.fromNullishOr(YEAR.exec(ref)).pipe(Option.map((year) => year[1] ?? '')),
    ),
  );

/** A paragraph of a book as the corpus orders it: its ref code and its place. */
export interface CorpusParagraph {
  readonly code: string;
  readonly order: number;
}

/** The places of a book's later apparatus, each range from its `from` paragraph to its `to` in
 *  corpus order, and the ref codes the book's paragraphs lack. */
export const apparatusSpans = (book: PioneerBook, paragraphs: readonly CorpusParagraph[]) => {
  const orderOf = new Map(paragraphs.map((paragraph) => [paragraph.code, paragraph.order]));
  const ranges = book.apparatus ?? [];
  return {
    spans: ranges.flatMap((range) =>
      Option.toArray(
        Option.all([
          Option.fromUndefinedOr(orderOf.get(range.from)),
          Option.fromUndefinedOr(orderOf.get(range.to)),
        ]),
      ),
    ),
    missing: ranges.flatMap((range) => [range.from, range.to]).filter((code) => !orderOf.has(code)),
  };
};

/** Whether a paragraph's place falls in one of a book's apparatus spans. */
export const inApparatus = (spans: readonly (readonly [number, number])[], order: number) =>
  spans.some(([from, to]) => order >= from && order <= to);

/** Whether one paragraph of a book stays on the line: its book is kept, it is not on a page another
 *  kept book holds (`page` 0 when the corpus gives none), and it is not dated after the book's
 *  `until` (its author's death); an undated item stays. */
export const paragraphKept = (book: PioneerBook, ref: string, page: number): boolean =>
  book.ruling === 'kept' &&
  !(book.overlap?.pages ?? []).some(([from, to]) => page >= from && page <= to) &&
  Option.all([Option.fromUndefinedOr(book.until), itemDate(ref)]).pipe(
    Option.match({
      onNone: () => true,
      onSome: ([until, date]) => date.slice(0, until.length) <= until,
    }),
  );
