import { Schema } from 'effect';

import { Quote, Scripture } from '../../../schema.ts';
import { AxisYear, Reading, Reference } from '../schema.ts';

/**
 * Where a reference history gives another figure than Miller's row: `axis` is his, `reads` the figure the note of
 * the record's reference titled `reference` prints.
 */
export const ReferenceReading = Schema.Struct({
  figure: Schema.String,
  axis: Schema.Int,
  reads: Schema.Int,
  reference: Schema.String,
  note: Schema.String.check(Schema.isNonEmpty()),
});
export type ReferenceReading = typeof ReferenceReading.Type;

/**
 * What places a reign on the axis: a row of Miller's table; the verse that sets it after another reign, where his
 * table has no row; or a verse that begins it in a numbered year of the other kingdom's king.
 */
export const Placing = Schema.Union([
  Schema.Struct({ by: Schema.Literal('row'), row: Schema.String }),
  Schema.Struct({ by: Schema.Literal('verse'), after: Schema.String }),
  Schema.Struct({ by: Schema.Literal('synchronism'), synchronism: Schema.String }),
]);
export type Placing = typeof Placing.Type;

/**
 * One person's rule, or one people's over Israel, between Joshua and Christ: its years on the axis, what places
 * it, and whether its length is the verse's own, a history's, or the table's alone against or without a verse
 * (`lengthBy`). `length` is the verse's own words for a reign shorter than a year, whose `years` are none.
 * `source` is the history his row names for the length, written out. `printed` is the name as Miller's table prints
 * it. A `king-of-persia-by-history` lies outside the Bible's reckoning: Miller takes the length from that history.
 */
export const Reign = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  printed: Schema.optionalKey(Schema.String),
  kind: Schema.Literals([
    'leader',
    'judge',
    'oppression',
    'king',
    'king-of-judah',
    'king-of-israel',
    'captivity',
    'king-of-persia-by-history',
  ]),
  lengthBy: Schema.Literals(['verse', 'history', 'table']),
  who: Schema.String,
  source: Schema.optionalKey(Schema.String),
  life: Schema.optionalKey(Schema.String),
  placed: Placing,
  from: AxisYear,
  to: AxisYear,
  years: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  length: Schema.optionalKey(Schema.String),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote),
  readings: Schema.Array(Reading),
  references: Schema.optionalKey(Schema.Array(Reference)),
  byReference: Schema.optionalKey(Schema.Array(ReferenceReading)),
});
export type Reign = typeof Reign.Type;

/** A row of Miller's table that is no person and no reign, and why. */
export const RowApart = Schema.Struct({
  row: Schema.String,
  printed: Schema.String,
  reason: Schema.String.check(Schema.isNonEmpty()),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote),
  readings: Schema.Array(Reading),
});
export type RowApart = typeof RowApart.Type;

/**
 * A verse that begins one reign (`begins`) in the `nth` year of another (`of`), and the year it gives on the
 * axis. Where the reign begins in another year on the axis, `differs` says so.
 */
export const Synchronism = Schema.Struct({
  id: Schema.String,
  of: Schema.String,
  nth: Schema.Int.check(Schema.isGreaterThan(0)),
  begins: Schema.String,
  gives: AxisYear,
  scripture: Scripture,
  differs: Schema.optionalKey(Schema.String),
});
export type Synchronism = typeof Synchronism.Type;

/** A reign a person is tied to: the name his verses call the king by, and the verses. */
export const Tie = Schema.Struct({
  reign: Schema.String,
  as: Schema.String,
  scriptures: Schema.Array(Scripture).check(Schema.isMinLength(1)),
});
export type Tie = typeof Tie.Type;

/**
 * A person the text gives no year: the reigns he is tied to, or why he is tied to none (`untied`). `years` is a
 * length the verse gives with no beginning. No field holds a year, so a drawing can set him in a reign and never
 * at a year.
 */
export const Undated = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  role: Schema.Literals(['prophet', 'judge', 'rival']),
  who: Schema.String,
  under: Schema.Array(Tie),
  untied: Schema.optionalKey(Schema.String),
  years: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThan(0))),
  note: Schema.optionalKey(Schema.String),
  scriptures: Schema.Array(Scripture),
});
export type Undated = typeof Undated.Type;

/** The record of a person already on the axis: a life, a reign, or the birth of Christ. */
export const PersonLink = Schema.Struct({
  to: Schema.Literals(['life', 'reign', 'birth']),
  id: Schema.String,
});
export type PersonLink = typeof PersonLink.Type;

/**
 * Who a name of the genealogies is by another book of the Bible: every way he is `called`, the other book's first,
 * and the `fathers` that book's verses can be read as giving him, as they spell them. None where no verse but the
 * genealogies names his father.
 */
export const Kin = Schema.Struct({
  id: Schema.String,
  called: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  fathers: Schema.Array(Schema.String),
  scriptures: Schema.Array(Scripture),
});
export type Kin = typeof Kin.Type;

/** A name of a genealogy as its verse spells it, who he `is` in the list of kin, and the record of the same person where there is one. */
export const Named = Schema.Struct({
  name: Schema.String,
  is: Schema.optionalKey(Schema.String),
  person: Schema.optionalKey(PersonLink),
});
export type Named = typeof Named.Type;

/** One name of a genealogy by its verse, since a name may stand in more than one. */
export const NameAt = Schema.Struct({ name: Schema.String, ref: Schema.String });
export type NameAt = typeof NameAt.Type;

/**
 * A genealogy of Christ: each verse whole, with its names in order. `divisions` is the count the text itself makes
 * and the names it runs between; `differs` is each father and son of the list, `at` one of them, whom another verse does not have as father and
 * son, with the reigns left out between them.
 */
export const Genealogy = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  by: Schema.String,
  verses: Schema.Array(
    Schema.Struct({
      scripture: Scripture,
      names: Schema.Array(Named).check(Schema.isMinLength(1)),
    }),
  ),
  divisions: Schema.optionalKey(
    Schema.Struct({
      scripture: Scripture,
      generations: Schema.Int,
      note: Schema.String,
      parts: Schema.Array(Schema.Struct({ from: NameAt, to: NameAt })),
    }),
  ),
  differs: Schema.Array(
    Schema.Struct({
      at: NameAt,
      father: Schema.String,
      son: Schema.String,
      omits: Schema.Array(Schema.String),
      note: Schema.String,
      scriptures: Schema.Array(Scripture).check(Schema.isMinLength(1)),
    }),
  ),
});
export type Genealogy = typeof Genealogy.Type;

/** The birth of Christ on the axis, with the event of the Bible that is the same. */
export const Birth = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  who: Schema.String,
  at: AxisYear,
  event: Schema.String,
  scriptures: Schema.Array(Scripture).check(Schema.isMinLength(1)),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
  readings: Schema.Array(Reading),
});
export type Birth = typeof Birth.Type;

/** How the numbered year of a reign is counted: the rule in words, and the synchronism it is shown on. */
export const Counting = Schema.Struct({
  rule: Schema.String.check(Schema.isNonEmpty()),
  shownOn: Schema.String,
});
export type Counting = typeof Counting.Type;

/**
 * A verse that speaks of a king who shares a name with another king, or who has two names: the `kings` it speaks of,
 * each by the words of the verse that name him, or that mean him where it says only "he" or "the king". `by` is the
 * verse whose words of him say which king he is, by his father, his kingdom or the son who reigned after him: the
 * verse itself, or the one his part of the narrative turns on.
 */
export const NamesakeVerse = Schema.Struct({
  ref: Schema.String,
  kings: Schema.Array(
    Schema.Struct({ reign: Schema.String, named: Schema.String, by: Schema.String }),
  ).check(Schema.isMinLength(1)),
});
export type NamesakeVerse = typeof NamesakeVerse.Type;

/** A verse that names a king of the line, the kings it tells of or dates by, and the names it prints that are not theirs. */
export const KingVerse = Schema.Struct({
  ref: Schema.String,
  kings: Schema.Array(
    Schema.Struct({ reign: Schema.String, named: Schema.String, by: Schema.String }),
  ),
  others: Schema.optionalKey(Schema.Array(Schema.String)),
});
export type KingVerse = typeof KingVerse.Type;

/** A verse in hand that prints a name two kings share and means neither: the words that say whose name it is. */
export const OtherMan = Schema.Struct({ ref: Schema.String, named: Schema.String });
export type OtherMan = typeof OtherMan.Type;

/** Words of a verse a tie quotes. */
const Words = Schema.Struct({ ref: Schema.String, words: Schema.String });

/**
 * Where the narrative sets a person beside the king he is tied to. `from` and `to` bound the one passage that tells
 * it. In it stand the words that mean the `king`, those that name the person (`named`) and those that say what is done
 * (`acts`). `says` is the part of the person's sentence that claims a meeting: he speaks to the king, is sent or comes
 * to him, anoints him, or is sought or slain by him. Without it the sentence claims only that he prophesied under him. `parallel` is the same telling in
 * the other of Kings and Chronicles, where that one names the king.
 */
export const Passage = Schema.Struct({
  person: Schema.String,
  reign: Schema.String,
  from: Schema.String,
  to: Schema.String,
  parallel: Schema.optionalKey(Schema.Struct({ from: Schema.String, to: Schema.String })),
  king: Words,
  named: Words,
  acts: Words,
  says: Schema.optionalKey(Schema.String),
});
export type Passage = typeof Passage.Type;
