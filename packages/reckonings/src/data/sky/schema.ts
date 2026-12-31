import { Schema } from 'effect';

import { Era, Quote as Cited, Scripture } from '../../schema.ts';
import { Reference } from '../lives/schema.ts';
import { WEEKDAYS } from './calendar.ts';

export const WeekdayName = Schema.Literals(WEEKDAYS);

const Clock = Schema.String.check(Schema.isPattern(/^\d{2}:\d{2}$/));

/**
 * One step by which a writer's words came down to the paragraph we quote: who prints them (`by`), and the words that
 * introduce or credit the writer (`how`), with the paragraph of the works they stand in. `names` is a paragraph of the
 * same work that names the writer where those words do not.
 */
export const Reprint = Schema.Struct({
  by: Schema.String,
  work: Schema.String,
  ref: Schema.String,
  how: Schema.String,
  names: Schema.optionalKey(Schema.Struct({ ref: Schema.String, text: Schema.String })),
});
export type Reprint = typeof Reprint.Type;

const voice = {
  by: Schema.String,
  original: Schema.optionalKey(Schema.String),
  quotedIn: Schema.optionalKey(Schema.Array(Reprint).check(Schema.isMinLength(1))),
};

/**
 * Who speaks in a quotation and who hands his words on: `by` is the writer whose words they are, `original` where or
 * when he first printed them as the reprint gives it, and `quotedIn` each writer who quotes him, the nearest first and
 * last the author of the paragraph. No `quotedIn` means the author of the paragraph speaks for himself.
 */
export const Voice = Schema.Struct(voice);
export type Voice = typeof Voice.Type;

/** A quotation with its speaker and his reprinters apart. */
export const Quote = Schema.Struct({ ...Cited.fields, ...voice });
export type Quote = typeof Quote.Type;

/** A rule every date of the sky is told by: one name, what it says, and the pioneer words that state it, where one was found. */
export const Rule = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  says: Schema.String,
  quotes: Schema.Array(Quote),
});
export type Rule = typeof Rule.Type;

/**
 * Who speaks in paragraphs that carry no mark of quotation, as we read their work: the paragraphs (`refs`), the writer,
 * and the paragraph and words that name him. `says` holds the words that are his where the paragraph is not his alone;
 * without it every word of the paragraphs is his. `same` is the paragraph of another work that prints the same words.
 */
export const Reading = Schema.Struct({
  work: Schema.String,
  refs: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  by: Schema.String,
  says: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  names: Schema.Struct({ ref: Schema.String, text: Schema.String }),
  same: Schema.optionalKey(Schema.Struct({ work: Schema.String, ref: Schema.String })),
});
export type Reading = typeof Reading.Type;

/** Evidence that a work was in print before an issue of a paper: words (`text`) of the issue's paragraph that cite the work. */
export const Cites = Schema.Struct({
  work: Schema.String,
  by: Schema.Struct({ work: Schema.String, ref: Schema.String }),
  text: Schema.String,
});
export type Cites = typeof Cites.Type;

/** A day by the page's calendar (Julian to 1582, Gregorian after), counted from midnight, with its day of the week. */
export const Day = Schema.Struct({
  year: Schema.Int.check(Schema.isGreaterThan(0)),
  era: Era,
  month: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 12 })),
  day: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 31 })),
  weekday: WeekdayName,
});
export type Day = typeof Day.Type;

/** A day and a clock time: Universal Time unless the field says it is local. */
export const Instant = Schema.Struct({ ...Day.fields, time: Clock });
export type Instant = typeof Instant.Type;

/** A place a sky was seen from: its degrees north and east. */
export const Place = Schema.Struct({
  name: Schema.String,
  latitude: Schema.Finite,
  longitude: Schema.Finite,
});
export type Place = typeof Place.Type;

/** What a place saw of an eclipse: its greatest moment by the sun's mean time there, how high the eclipsed moon or sun stood in degrees, and how much of the eclipse was above the horizon. */
export const Sight = Schema.Struct({
  place: Schema.String,
  local: Instant,
  altitude: Schema.Int,
  seen: Schema.Literals(['whole', 'part', 'none']),
});
export type Sight = typeof Sight.Type;

/**
 * The same eclipse in NASA's Five Millennium Catalog (Espenak and Meeus): its catalogue number, its date and greatest
 * instant as printed (Dynamical Time, the astronomers' year), Delta-T in seconds, that instant in Universal Time,
 * its type as printed, its magnitude, a lunar eclipse's minutes in the umbra, and the page.
 */
export const CatalogueEclipse = Schema.Struct({
  number: Schema.String,
  printed: Schema.String,
  deltaT: Schema.Int,
  greatest: Instant,
  type: Schema.String,
  magnitude: Schema.Finite,
  minutes: Schema.optionalKey(Schema.Finite),
  page: Schema.String,
});

/**
 * An eclipse as the generator computes it, beside the catalogue: its greatest instant in Universal Time, its type, a
 * lunar eclipse's minutes in the umbra, the part of the moon's or (from the place) the sun's face covered in
 * hundredths, what the place saw, Delta-T in seconds and its standard error (Morrison and Stephenson), and how many
 * minutes the two greatest instants stand apart (a solar eclipse's local greatest is not the globe's, so it has none).
 */
export const Eclipse = Schema.Struct({
  id: Schema.String,
  kind: Schema.Literals(['lunar', 'solar']),
  greatest: Instant,
  type: Schema.Literals(['total', 'partial', 'penumbral', 'annular']),
  minutes: Schema.optionalKey(Schema.Int),
  covered: Schema.Int,
  sight: Sight,
  deltaT: Schema.Int,
  deltaTError: Schema.Int,
  catalogue: CatalogueEclipse,
  apart: Schema.optionalKey(Schema.Int),
});
export type Eclipse = typeof Eclipse.Type;

/** A new or full moon computed and by NASA's table of the moon's phases, both in Universal Time, and the minutes between them. */
export const Phase = Schema.Struct({
  computed: Instant,
  catalogue: Instant,
  apart: Schema.Int,
});
export type Phase = typeof Phase.Type;

/**
 * The first evening the crescent could be seen by the bare eye (`rule`): the evening, the moon's age in hours at the
 * best moment of it, Yallop's q, and whether the sighting could as well have fallen an evening earlier or later.
 */
export const Crescent = Schema.Struct({
  evening: Day,
  hours: Schema.Int,
  q: Schema.Finite,
  doubt: Schema.Array(Schema.Literals(['earlier', 'later'])),
});
export type Crescent = typeof Crescent.Type;

/** A numbered day of a month reckoned from the crescent: it begins at sunset of `begins` and its daylight is `day`. */
export const MonthDay = Schema.Struct({
  number: Schema.Int,
  begins: Day,
  day: Day,
});
export type MonthDay = typeof MonthDay.Type;

/**
 * A moon of a year's spring, or the seventh moon counted from it. `month` says which reckoning takes it for the first
 * month: `equinox` is the first whose fourteenth day is on or after the March equinox (the rule of the Rabbinical
 * Jews as Ferguson and the Signs of the Times state it), `barley` the moon after it (the Karaite reckoning Snow
 * used), `before` and `after` the moons on either side. `fullDay` is the day the full moon falls on as the Jews count
 * days, from sunset to sunset, named by its daylight.
 */
export const Lunation = Schema.Struct({
  month: Schema.Literals(['before', 'equinox', 'barley', 'after']),
  newMoon: Phase,
  crescent: Crescent,
  fullMoon: Phase,
  fullDay: Day,
  days: Schema.Array(MonthDay).check(Schema.isMinLength(1)),
});
export type Lunation = typeof Lunation.Type;

/** A year's March equinox and its spring moons as Jerusalem saw them, with the fourteenth day of each; and the seventh moons with their tenth day where the page needs the autumn. */
export const MoonYear = Schema.Struct({
  year: Schema.Int.check(Schema.isGreaterThan(0)),
  era: Era,
  equinox: Instant,
  spring: Schema.Array(Lunation),
  autumn: Schema.Array(Lunation),
});
export type MoonYear = typeof MoonYear.Type;

/** A single moon a claim or record appeals to. */
export const LoneMoon = Schema.Struct({
  id: Schema.String,
  phase: Schema.Literals(['new', 'full']),
  moon: Phase,
  crescent: Schema.optionalKey(Crescent),
  days: Schema.Array(MonthDay),
});
export type LoneMoon = typeof LoneMoon.Type;

/** What of the page a sky record bears on: a period, a landmark or an event, by id. */
export const Bearing = Schema.Struct({
  kind: Schema.Literals(['period', 'landmark', 'event']),
  id: Schema.String,
});
export type Bearing = typeof Bearing.Type;

const MonthName = Schema.Literals(['equinox', 'barley', 'after']);
const Monthday = Schema.Struct({ month: Schema.Int, day: Schema.Int });

/** What a claim says of the sky or the calendar, as a question `answers.ts` puts to the computed tables. */
export const Question = Schema.Union([
  /** An eclipse of the table falls in the year, and on the date where one is given, at the place that saw it. */
  Schema.TaggedStruct('EclipseOn', {
    eclipse: Schema.String,
    year: Schema.Int,
    era: Era,
    date: Schema.optionalKey(Monthday),
  }),
  /** The table holds no eclipse of the sun in the year, or none total at Jerusalem. */
  Schema.TaggedStruct('NoSolarEclipse', { year: Schema.Int, total: Schema.Boolean }),
  /** The daylight of the fourteenth, counted from the crescent, falls on the weekday and date. */
  Schema.TaggedStruct('FourteenthOn', {
    year: Schema.Int,
    era: Era,
    month: MonthName,
    weekday: Schema.optionalKey(WeekdayName),
    date: Schema.optionalKey(Monthday),
  }),
  /** The full moon falls at Jerusalem on the weekday, its day counted from sunset, and on the date of the almanac; `denied` where the claim says it does not. */
  Schema.TaggedStruct('FullMoonOn', {
    year: Schema.Int,
    month: MonthName,
    weekday: Schema.optionalKey(WeekdayName),
    date: Schema.optionalKey(Monthday),
    denied: Schema.optionalKey(Schema.Literal(true)),
  }),
  /** Of the years 26 to 36 the year named alone has its fourteenth, or its full moon, after the equinox on a Friday. */
  Schema.TaggedStruct('OnlyFriday', {
    year: Schema.Int,
    of: Schema.Literals(['fourteenth', 'full moon']),
  }),
  /** A date of the era falls on the weekday. */
  Schema.TaggedStruct('DateOn', {
    year: Schema.Int,
    month: Schema.Int,
    day: Schema.Int,
    weekday: WeekdayName,
  }),
  /** The March equinox falls on the date by Jerusalem's time. */
  Schema.TaggedStruct('EquinoxOn', { year: Schema.Int, era: Era, date: Monthday }),
  /** In 1844 a month's new moon, the evening of its crescent, or the daylight of its first or tenth day falls on the date. */
  Schema.TaggedStruct('MonthOf1844', {
    season: Schema.Literals(['spring', 'autumn']),
    month: MonthName,
    at: Schema.Literals(['new moon', 'crescent', 'first', 'tenth']),
    date: Monthday,
    weekday: Schema.optionalKey(WeekdayName),
  }),
  /** The crescent of the seventh month of 1844 is seen at the age given, within two hours. */
  Schema.TaggedStruct('CrescentAge', { hours: Schema.Int }),
  /** The tenth of the seventh month falls on the date by the fixed calendar of the Rabbinical Jews. */
  Schema.TaggedStruct('FixedTenthOn', { year: Schema.Int, date: Monthday }),
  /** A single moon of the table falls on the date, by Universal Time. */
  Schema.TaggedStruct('MoonOn', { moon: Schema.String, date: Monthday }),
  /** The seventh year of Artaxerxes, or the `nth`, by a reckoning of the regnal records, begins in or takes in the year B.C. */
  Schema.TaggedStruct('SeventhYear', {
    reckoning: Schema.String,
    role: Schema.Literals(['begins', 'takes in']),
    year: Schema.Int,
    nth: Schema.optionalKey(Schema.Int),
  }),
  /** The spring in which Ezra leaves Babylon, in the seventh year by the Jewish reckoning, is that of the year B.C. */
  Schema.TaggedStruct('JourneyIn', { year: Schema.Int }),
  /** The first of Thoth of a year of Nabonassar falls on the date B.C. */
  Schema.TaggedStruct('ThothOn', { nabonassar: Schema.Int, year: Schema.Int, date: Monthday }),
]);
export type Question = typeof Question.Type;

/** Words of a claim that state a date the tables are not asked for, and why they are not. */
export const Aside = Schema.Struct({ says: Schema.String, why: Schema.String });

/** Whose figure words give for a difference's question: the claim's, the computed tables', or neither, as a third figure, a caution over both, or a bare year that could stand with either. */
export const Side = Schema.Literals(['claimed', 'computed', 'neither']);
export type Side = typeof Side.Type;

/** The kind of figure a difference asks for, by which the sources are searched for more of them. */
export const Figure = Schema.Literals(['year B.C.', 'year A.D.', 'day of a month', 'weekday']);
export type Figure = typeof Figure.Type;

/** A claim's words read as an answer to a recorded difference: which one (`to`), whose figure they give there (`side`), and the words that speak to its question (`says`). `after` is the line before them that they are read on from, `reports` names those whose figure the speaker hands on, in his words or as the speaker of the line before, and `against` is the line in which he writes against the figure he hands on. `bare` marks a man's year of which the passage says neither where it begins nor how it is counted, where the difference asks for that: it is said of his year and not of the one paragraph quoted, so a year whose count can be read in the same passage is not bare, and its answer carries the count. */
export const Reply = Schema.Struct({
  to: Schema.String,
  side: Side,
  says: Schema.String,
  after: Schema.optionalKey(Schema.Struct({ ref: Schema.String, text: Schema.String })),
  reports: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  against: Schema.optionalKey(Schema.Struct({ ref: Schema.String, text: Schema.String })),
  bare: Schema.optionalKey(Schema.Literal(true)),
});
export type Reply = typeof Reply.Type;

/** A claim read beside a difference's question and set aside: it asks the tables the same, or names the thing with a figure, and `why` tells what its words lack. */
export const Unanswering = Schema.Struct({
  claim: Schema.String,
  to: Schema.String,
  why: Schema.String.check(Schema.isMinLength(20)),
});
export type Unanswering = typeof Unanswering.Type;

/**
 * What a pioneer says of the sky as a witness to a date: who says it and who reprints him (`by`, `original` and
 * `quotedIn`, as its first quotation has them), one plain sentence of ours, his words, the date
 * or year he says it fixes, what of the page it bears on, the authorities he names, and the observations it appeals
 * to. `at` is the year of our era that date falls in, where it has one. `asks` puts it to the computed tables; `unasked` says why a claim gives them nothing to answer.
 * `asides` accounts for each date, weekday and year its quotations state that no question carries, and `replies` names
 * each difference its words answer.
 */
export const Claim = Schema.Struct({
  id: Schema.String,
  ...voice,
  topic: Schema.Literals([
    'canon',
    'reign',
    'eclipse',
    'baptism',
    'passover',
    'calendar',
    'seventh-month',
    'sign',
  ]),
  what: Schema.String,
  fixes: Schema.String,
  at: Schema.optionalKey(Schema.Struct({ year: Schema.Int, era: Era })),
  bears: Schema.Array(Bearing).check(Schema.isMinLength(1)),
  authorities: Schema.Array(Schema.String),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
  scriptures: Schema.optionalKey(Schema.Array(Scripture)),
  observations: Schema.Array(Schema.String),
  asks: Schema.Array(Question),
  unasked: Schema.optionalKey(Schema.String),
  asides: Schema.optionalKey(Schema.Array(Aside)),
  replies: Schema.optionalKey(Schema.Array(Reply)),
});
export type Claim = typeof Claim.Type;

/**
 * What an ancient or an eye witness recorded of the sky: the source and its place, the regnal year or date it gives,
 * that date in Ptolemy's Egyptian year counted from Nabonassar (`printed` is the year the modern list prints where it is
 * another), the eclipse or moon of the computed tables it is matched to, what it bears on, the verses and pioneer words
 * that tell it, and the references read for it. `digits` is how many twelfths of the moon's breadth the source says were
 * covered, and `differs` says where the computed eclipse gives it otherwise. `eclipses` is empty where no eclipse is
 * claimed.
 */
export const Observation = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  what: Schema.String,
  source: Schema.Struct({ work: Schema.String, place: Schema.String }),
  dated: Schema.String,
  egyptian: Schema.optionalKey(
    Schema.Struct({
      year: Schema.Int,
      month: Schema.Int,
      day: Schema.Int,
      printed: Schema.optionalKey(Schema.Int),
    }),
  ),
  digits: Schema.optionalKey(Schema.Int),
  differs: Schema.optionalKey(Schema.String),
  eclipses: Schema.Array(Schema.String),
  moon: Schema.optionalKey(Schema.String),
  bears: Schema.Array(Bearing).check(Schema.isMinLength(1)),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote),
  references: Schema.Array(Reference).check(Schema.isMinLength(1)),
});
export type Observation = typeof Observation.Type;

/**
 * A piece of the reckoning that puts the seventh year of Artaxerxes at 457 B.C.: what it is, what it fixes, whether
 * the pioneers had it or it came to light after them, and its verses, words and references. `seventh` gives the years
 * B.C. in which that reckoning's seventh year of Artaxerxes begins and ends.
 */
export const Regnal = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  what: Schema.String,
  fixes: Schema.String,
  known: Schema.Literals(['pioneer', 'post-pioneer']),
  seventh: Schema.optionalKey(Schema.Struct({ from: Schema.Int, to: Schema.Int })),
  bears: Schema.Array(Bearing).check(Schema.isMinLength(1)),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote),
  references: Schema.Array(Reference),
});
export type Regnal = typeof Regnal.Type;

/** Lines of a book outside the corpus that a reference's note rests on, as the book prints them: whose observation they are, the page, the file they were read from and its hash. */
export const Listed = Schema.Struct({
  observation: Schema.String,
  title: Schema.String,
  source: Schema.String,
  sha256: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)),
  page: Schema.Int,
  read: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
  lines: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
});
export type Listed = typeof Listed.Type;

/** The words by which a text gives the figure of each side of a difference. */
export const Sides = Schema.Struct({
  claimed: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  computed: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  neither: Schema.Array(Schema.String),
});
export type Sides = typeof Sides.Type;

/**
 * Where a claim and the computed tables do not meet, both kept and neither corrected: `question` is what is asked, `figures` the
 * kind of figure that answers it, `about` the words by which a text names it and `sides` those by which it gives a figure, `of` names each claim's own words
 * (`says`) and which of its questions fails, `computed` what the tables give, and `answers` and `references` a
 * pioneer's or a later history's own reply, where one was found. Each answer is a reply of the claim it stands in.
 * `reckoned` holds the words by which a text says where the year it gives begins or how it is counted, for a question a bare
 * year does not answer: a year given with none of them enters under the man who holds it, marked `bare`, with neither side.
 * `king` names the king whose year it is, and the years B.C. of his reign, by which a paragraph is known to give him one.
 */
export const Difference = Schema.Struct({
  id: Schema.String,
  question: Schema.String,
  about: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  figures: Schema.Array(Figure).check(Schema.isMinLength(1)),
  sides: Sides,
  reckoned: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  king: Schema.optionalKey(
    Schema.Struct({ name: Schema.String, from: Schema.Int, to: Schema.Int }),
  ),
  of: Schema.Array(
    Schema.Struct({ claim: Schema.String, ask: Schema.Int, says: Schema.String }),
  ).check(Schema.isMinLength(1)),
  computed: Schema.String,
  answers: Schema.Array(Quote),
  references: Schema.Array(Reference),
});
export type Difference = typeof Difference.Type;

/** A paragraph beside one the sky cites: read with it, and quoted nowhere for that. */
export const Neighbour = Schema.Struct({ work: Schema.String, ref: Schema.String });
export type Neighbour = typeof Neighbour.Type;

/** A paragraph beside one the sky cites that shares its reference with another or has none: its id in the corpus, and its words. */
export const Nameless = Schema.Struct({
  work: Schema.String,
  id: Schema.String,
  text: Schema.String,
});
export type Nameless = typeof Nameless.Type;

/** An answer whose sentence shows a sign of another holder of its figure, read and found to be the speaker's own: the claim, the difference it answers, and why. */
export const Himself = Schema.Struct({
  claim: Schema.String,
  to: Schema.String,
  says: Schema.String,
  why: Schema.String.check(Schema.isMinLength(20)),
});
export type Himself = typeof Himself.Type;

/**
 * The words by which a year given for a king's year is not one man's answer to how it is reckoned: they rest it on the
 * canon or its eclipses, there or in the paragraph they sum up (`ref`), and the canon has its own question; they ask
 * whether it is so; they count it, and it is held where it is counted; or the year is of something else.
 */
export const Ground = Schema.Union([
  Schema.TaggedStruct('Canon', { ref: Schema.String, text: Schema.String }),
  Schema.TaggedStruct('Asks', { text: Schema.String }),
  Schema.TaggedStruct('Counted', { text: Schema.String }),
  Schema.TaggedStruct('Other', { text: Schema.String }),
]);
export type Ground = typeof Ground.Type;

/**
 * A paragraph of the sources that names what a difference asks and holds a figure of its kind, read and not entered
 * there: the differences it was read for (`to`) and why. `besides` names the figures left in a paragraph whose other
 * words we do quote. `ground` holds the words by which a paragraph that gives a year for a king's year is left out where
 * the question asks how that year is reckoned.
 */
export const Unentered = Schema.Struct({
  work: Schema.String,
  ref: Schema.String,
  to: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  besides: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
  ground: Schema.optionalKey(Ground),
  why: Schema.String.check(Schema.isMinLength(20)),
});
export type Unentered = typeof Unentered.Type;

/**
 * A paragraph that gives a figure for what a difference asks (`to`) and waits to be entered there: the `figures` as the
 * paragraph prints them, whose they are (`holder`) and why they are not entered yet. It is neither quoted for them nor
 * set down as read and not entered.
 */
export const Awaiting = Schema.Struct({
  work: Schema.String,
  ref: Schema.String,
  to: Schema.String,
  figures: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  holder: Schema.String.check(Schema.isMinLength(1)),
  why: Schema.String.check(Schema.isMinLength(20)),
});
export type Awaiting = typeof Awaiting.Type;
