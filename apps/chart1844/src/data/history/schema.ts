import { Schema } from 'effect';

import { Quote } from '../../schema.ts';
import { EraYear, Reference } from '../lives/schema.ts';

/** What a record of history is: a person, an event of one of these kinds, a power or a place. */
export const HistoryKind = Schema.Literals([
  'person',
  'battle',
  'decree',
  'council',
  'invasion',
  'reign',
  'fall',
  'founding',
  'natural-sign',
  'power',
  'place',
  'other',
]);
export type HistoryKind = typeof HistoryKind.Type;

/** A year or a span of years of the era, `circa` when general history gives it only roughly. */
export const Span = Schema.Struct({
  from: EraYear,
  to: Schema.optionalKey(EraYear),
  circa: Schema.Boolean,
});
export type Span = typeof Span.Type;

const PropheticBook = Schema.Literals(['Daniel', 'Revelation']);
const Counted = Schema.Int.check(Schema.isGreaterThan(0));

/** The verses a paragraph expounds, no finer than its writer makes them: one verse, a run of verses, or only the chapter. */
export const Passage = Schema.Union([
  Schema.Struct({
    precision: Schema.Literal('verse'),
    book: PropheticBook,
    chapter: Counted,
    verse: Counted,
  }),
  Schema.Struct({
    precision: Schema.Literal('range'),
    book: PropheticBook,
    chapter: Counted,
    from: Counted,
    to: Counted,
  }),
  Schema.Struct({
    precision: Schema.Literal('chapter'),
    book: PropheticBook,
    chapter: Counted,
  }),
]);
export type Passage = typeof Passage.Type;

/** The prophecy a paragraph expounds: its verses, the symbol, and the ids of the page's records for it. */
export const Prophecy = Schema.Struct({
  verse: Passage,
  symbol: Schema.String,
  links: Schema.Array(Schema.String),
});
export type Prophecy = typeof Prophecy.Type;

/** The year a pioneer gives in a mention: the words that give it, and the year they give. */
export const Dated = Schema.Struct({ words: Schema.String, year: EraYear });
export type Dated = typeof Dated.Type;

/**
 * One paragraph of a pioneer that names a record: his words verbatim, the words in them that name it or allude to it,
 * the other records the same words name if any, the prophecy he expounds there, the year he gives there if any, and
 * the historian he quotes or cites for it there if any.
 */
export const Mention = Schema.Struct({
  quote: Quote,
  names: Schema.String.check(Schema.isMinLength(1)),
  shares: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  prophecy: Schema.optionalKey(Prophecy),
  dated: Schema.optionalKey(Dated),
  cites: Schema.optionalKey(Schema.String),
});
export type Mention = typeof Mention.Type;

/** Where a pioneer's year or claim and the reference history differ: both stated, neither corrected. */
export const Difference = Schema.Struct({ pioneer: Schema.String, reference: Schema.String });
export type Difference = typeof Difference.Type;

/**
 * A person, event, power or place of history outside the Bible's own narrative that Smith, Haskell, James White or
 * the writers White leans on name: every mention in their words, the reference span from general history, and a
 * context in our own words with the references it rests on. `landmark` is the same event among the landmarks or the
 * Bible's events, where one is.
 */
export const HistoryRecord = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  kind: HistoryKind,
  when: Span,
  mentions: Schema.Array(Mention).check(Schema.isMinLength(1)),
  context: Schema.String,
  references: Schema.Array(Reference).check(Schema.isMinLength(1)),
  differs: Schema.Array(Difference),
  landmark: Schema.optionalKey(Schema.String),
});
export type HistoryRecord = typeof HistoryRecord.Type;

/** A mention as the data files hold it: its quote as a ref and the words, with the work, the writer and the prophecy read from the ref. */
export type NamedMention = Omit<Mention, 'quote' | 'prophecy'> & {
  readonly ref: string;
  readonly text: string;
};

/** A record as the data files hold it, its mentions not yet joined to their works and prophecies. */
export type NamedRecord = Omit<HistoryRecord, 'mentions'> & {
  readonly mentions: ReadonlyArray<NamedMention>;
};

/** A prophecy and every paragraph with a mention that expounds it. */
export type ExpoundedPassage = Prophecy & { readonly refs: ReadonlyArray<string> };

/**
 * A chapter of a book mined whole, or a part of a work read for the trumpets: its paragraphs from the first ref to
 * the last, and why it holds no record when it holds none. A chapter with no range is one whose paragraphs lie among
 * the others' (the study questions after each of Haskell's chapters). `expounds` is every passage its text goes
 * through, which each of its mentions keeps inside; an introduction or an appendix goes through none.
 */
export const CoverageChapter = Schema.Struct({
  work: Schema.String,
  title: Schema.String,
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  paragraphs: Schema.Int.check(Schema.isGreaterThan(0)),
  none: Schema.optionalKey(Schema.String),
  expounds: Schema.Array(Passage),
});
export type CoverageChapter = typeof CoverageChapter.Type;

/** A writer James White names on the trumpets: where he names him, the work, where it was found, and the works of the data mined from it. */
export const NamedWriter = Schema.Struct({
  name: Schema.String,
  work: Schema.String,
  named: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  found: Schema.String,
  mined: Schema.Array(Schema.String),
});
export type NamedWriter = typeof NamedWriter.Type;

/** A piece on the trumpets the corpus holds in the Review or beside it, and how it was handled. */
export const TrumpetWriting = Schema.Struct({
  title: Schema.String,
  author: Schema.String,
  where: Schema.String,
  handled: Schema.String,
});
export type TrumpetWriting = typeof TrumpetWriting.Type;
