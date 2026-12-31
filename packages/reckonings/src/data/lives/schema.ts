import { Schema } from 'effect';

import { Era, Quote, Scripture } from '../../schema.ts';

/**
 * A year on the page's axis by Miller's chronology: `am`, the whole years from creation as his table counts
 * them (MWV1 36-39), and the year of the era it falls in, by his own subtraction: 4157 - am before Christ,
 * am - 4157 after. The year of Christ's birth itself, 4157, has no year of the era: his subtraction
 * passes from 1 B.C. to A.D. 1 there.
 */
export const AxisYear = Schema.Struct({
  am: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  year: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThan(0))),
  era: Schema.optionalKey(Era),
});
export type AxisYear = typeof AxisYear.Type;

/** A year of the era with no year from creation: an event dated by a source that counts from the era alone. */
export const EraYear = Schema.Struct({
  year: Schema.Int.check(Schema.isGreaterThan(0)),
  era: Era,
  date: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d{2}-\d{2}$/))),
});
export type EraYear = typeof EraYear.Type;

/**
 * Where another reading of a figure differs from the one the axis follows: a plain reading of the verse, Snow,
 * Bliss or another pioneer. `axis` is the figure the data uses, `reads` the other one. `others` are the words of the note that
 * state a number of the same kind which is neither, and what each counts.
 */
export const Reading = Schema.Struct({
  figure: Schema.String,
  axis: Schema.Int,
  reads: Schema.Int,
  by: Schema.String,
  note: Schema.String,
  others: Schema.optionalKey(
    Schema.Array(Schema.Struct({ words: Schema.String, counts: Schema.String })),
  ),
  quotes: Schema.Array(Quote),
  scriptures: Schema.Array(Scripture),
});
export type Reading = typeof Reading.Type;

/**
 * A reference history, apart from the pioneers' words: a primary source, the historian a pioneer cites, or a
 * reference work, read on `read`. `source` is its URL or a citation; `note` says in one line what it backs.
 * A record's year still comes from a pioneer unless the record says it is dated by reference.
 */
export const Reference = Schema.Struct({
  title: Schema.String.check(Schema.isNonEmpty()),
  source: Schema.String.check(Schema.isNonEmpty()),
  read: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
  note: Schema.String.check(Schema.isNonEmpty()),
});
export type Reference = typeof Reference.Type;

/** How a life whose father has no year is placed: its age at the start or end of a row of Miller's table. */
export const Placed = Schema.Struct({
  step: Schema.String,
  edge: Schema.Literals(['from', 'to']),
  age: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
});
export type Placed = typeof Placed.Type;

/**
 * One life of the line from Adam: born and died on the axis, the whole life, the father and his age at the birth, the son the
 * line runs on through (or the row of Miller's table that places the life), with the verses that give each number. A life the text gives no birth year for
 * carries `unplaced`, why, and no `born` or `died`.
 */
export const Life = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  years: Schema.Int.check(Schema.isGreaterThan(0)),
  born: Schema.optionalKey(AxisYear),
  died: Schema.optionalKey(AxisYear),
  unplaced: Schema.optionalKey(Schema.String),
  father: Schema.optionalKey(Schema.String),
  fatherAge: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThan(0))),
  son: Schema.optionalKey(Schema.String),
  placedBy: Schema.optionalKey(Placed),
  scriptures: Schema.Array(Scripture).check(Schema.isMinLength(1)),
  quotes: Schema.Array(Quote),
  readings: Schema.Array(Reading),
});
export type Life = typeof Life.Type;

/**
 * A row of Miller's table of the age of the world (MWV1 36-39): a span the reckoning walks from creation to the
 * seventh year of Artaxerxes and on to the birth of Christ, its years, where it starts and ends on the axis, the
 * row as printed, and the verses it rests on.
 */
export const Step = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  years: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  from: AxisYear,
  to: AxisYear,
  row: Quote,
  scriptures: Schema.Array(Scripture),
  readings: Schema.Array(Reading),
});
export type Step = typeof Step.Type;

/** A start or end of a period of `src/data`, by id. */
export const PeriodEdge = Schema.Struct({
  period: Schema.String,
  role: Schema.Literals(['start', 'end']),
});
export type PeriodEdge = typeof PeriodEdge.Type;

/**
 * A year of a period that Miller's table also reaches: the period's start or end and the year from creation the
 * table gives it. Where the two differ, `differs` says how, with the words that show it.
 */
export const Anchor = Schema.Struct({
  edge: PeriodEdge,
  am: Schema.Int,
  differs: Schema.optionalKey(Schema.Struct({ note: Schema.String, quotes: Schema.Array(Quote) })),
});
export type Anchor = typeof Anchor.Type;

/**
 * How an event's year follows from a verse and a year already on the axis: the start or end of a row of Miller's
 * table, or an earlier event, and the years on from it.
 */
export const Reckoned = Schema.Union([
  Schema.Struct({
    step: Schema.String,
    edge: Schema.Literals(['from', 'to']),
    plus: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    why: Schema.String,
  }),
  Schema.Struct({
    event: Schema.String,
    plus: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    why: Schema.String,
  }),
]);
export type Reckoned = typeof Reckoned.Type;

/**
 * An event of the Bible on the axis: what happened in one plain sentence, its year, whose reckoning gives it, the
 * verse and the words that give the year. An event a period already draws as its start or end names it in
 * `period` and takes its year from it. `reckoned` says how a year follows from Miller's table.
 */
export const BibleEvent = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  what: Schema.String,
  at: AxisYear,
  by: Schema.String,
  scriptures: Schema.Array(Scripture).check(Schema.isMinLength(1)),
  quotes: Schema.Array(Quote),
  period: Schema.optionalKey(PeriodEdge),
  reckoned: Schema.optionalKey(Reckoned),
  readings: Schema.Array(Reading),
  references: Schema.optionalKey(Schema.Array(Reference)),
});
export type BibleEvent = typeof BibleEvent.Type;

/** A period a landmark stands at: its start, its end, or a waymark inside it. */
export const Pillar = Schema.Struct({
  period: Schema.String,
  role: Schema.Literals(['start', 'end', 'waymark']),
});
export type Pillar = typeof Pillar.Type;

/**
 * An event of history the pioneers name with its date: a pillar of the prophetic periods it starts, ends or marks
 * (`pillar`), or a landmark of the world's history a prophecy points to (`world`), with the chart elements whose
 * symbol it fulfils. The quotations name the event and its year; a landmark the pioneers name without a year
 * carries `datedBy: 'reference'`, and a reference's note gives the year. `readings` records another pioneer's
 * figure, `references` the reference histories that back its sentence.
 */
export const Landmark = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  what: Schema.String,
  at: EraYear,
  kind: Schema.Literals(['pillar', 'world']),
  pillars: Schema.Array(Pillar),
  fulfils: Schema.Array(Schema.String),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
  readings: Schema.optionalKey(Schema.Array(Reading)),
  references: Schema.optionalKey(Schema.Array(Reference)),
  datedBy: Schema.optionalKey(Schema.Literal('reference')),
});
export type Landmark = typeof Landmark.Type;
