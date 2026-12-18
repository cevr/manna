import { Schema } from 'effect';

/** Which side of the Christian era a year lies on; the era has no year zero. */
export const Era = Schema.Literals(['BC', 'AD']);
export type Era = typeof Era.Type;

export const Season = Schema.Literals(['spring', 'summer', 'autumn', 'winter']);

/**
 * How an author turned a start and a length into an end:
 * - `subtract`: the BC year is taken from the length, and the remainder is the AD year
 *   the period ends in (Miller: "take 457 from 2300, and it will leave A. D. 1843").
 * - `full-years`: whole years from a point in the start year to the same point in the
 *   end year, with no year zero between 1 BC and AD 1 (Snow: "677 full years on one hand,
 *   and 1843 on the other, make 2520 complete years").
 * - `add`: an AD year plus the length.
 * - `calendar`: a day of a year plus whole years and then days (Litch's 391 years 15 days).
 */
export const Reckoning = Schema.Literals(['subtract', 'full-years', 'add', 'calendar']);
export type Reckoning = typeof Reckoning.Type;

/** A point in time as the author gave it: the year, the season or day if he gave one, and the event. */
export const Moment = Schema.Struct({
  year: Schema.Int.check(Schema.isGreaterThan(0)),
  era: Era,
  season: Schema.optional(Season),
  date: Schema.optional(Schema.String.check(Schema.isPattern(/^\d{2}-\d{2}$/))),
  event: Schema.String,
  why: Schema.optional(Schema.String),
});
export type Moment = typeof Moment.Type;

/** The unit a prophecy states its length in, and how many years (and days) one of it is worth. */
export const Unit = Schema.Literals([
  'days',
  'weeks',
  'months',
  'times',
  'jubilees',
  'thousand-year-days',
  'hour-day-month-year',
  'years',
]);
export type Unit = typeof Unit.Type;

export const Length = Schema.Struct({
  stated: Schema.String,
  unit: Unit,
  count: Schema.Int.check(Schema.isGreaterThan(0)),
  years: Schema.Int.check(Schema.isGreaterThan(0)),
  days: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
});
export type Length = typeof Length.Type;

/** A quotation: one unspliced clause of a paragraph, the paragraph named by its corpus refcode. */
export const Quote = Schema.Struct({
  work: Schema.String,
  ref: Schema.String,
  by: Schema.String,
  text: Schema.String,
});
export type Quote = typeof Quote.Type;

/** A Bible verse and the words quoted from it. */
export const Scripture = Schema.Struct({
  ref: Schema.String,
  text: Schema.String.check(Schema.isNonEmpty()),
});
export type Scripture = typeof Scripture.Type;

/** Where a reckoning was first printed, as far as the sources in hand show. */
export const Printed = Schema.Struct({
  by: Schema.String,
  work: Schema.String,
  ref: Schema.String,
  year: Schema.Int,
  note: Schema.optional(Schema.String),
});

/** Progressive disclosure: one line, one paragraph, then the whole argument. */
export const Depth = Schema.Struct({
  line: Schema.String,
  paragraph: Schema.String,
  argument: Schema.Array(Schema.String),
});

/**
 * What became of a reckoning in the sources in hand: affirmed later (`held`), moved by
 * its own camp (`revised`), argued against (`disputed`), given up (`dropped`), or never
 * taken up again (`unrevisited`).
 */
export const Standing = Schema.Struct({
  verdict: Schema.Literals(['held', 'revised', 'disputed', 'dropped', 'unrevisited']),
  summary: Schema.String,
  quotes: Schema.Array(Quote),
});

export const Period = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  scriptures: Schema.Array(Scripture),
  length: Length,
  reckoning: Reckoning,
  start: Moment,
  end: Moment,
  arithmetic: Schema.Struct({ shown: Schema.String, quote: Quote }),
  reckonedBy: Schema.String,
  firstPrinted: Printed,
  quotes: Schema.Array(Quote),
  leansOn: Schema.Array(Schema.String),
  standing: Standing,
  depth: Depth,
});
export type Period = typeof Period.Type;

/** A record that is not a period: a turn in the reckoning, a chart, or a testimony after 1844. */
export const Witness = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  kind: Schema.Literals(['turn', 'chart', 'testimony']),
  year: Schema.Int,
  date: Schema.optional(Schema.String),
  quotes: Schema.Array(Quote),
  scriptures: Schema.Array(Scripture),
  leansOn: Schema.Array(Schema.String),
  depth: Depth,
});
export type Witness = typeof Witness.Type;

/** A work quoted from: its corpus book, its author, and its year (none when its copy prints none) with what the year rests on. */
export const Work = Schema.Struct({
  id: Schema.String,
  code: Schema.String,
  bookId: Schema.Int,
  title: Schema.String,
  author: Schema.String,
  voice: Schema.Literals(['SOP', 'PIONEER', 'SECONDARY']),
  year: Schema.optionalKey(Schema.Int),
  yearBasis: Schema.String,
});
export type Work = typeof Work.Type;
