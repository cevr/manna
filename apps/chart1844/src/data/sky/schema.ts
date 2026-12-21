import { Schema } from 'effect';

import { Era, Quote, Scripture } from '../../schema.ts';
import { Reference } from '../lives/schema.ts';
import { WEEKDAYS } from './calendar.ts';

export const WeekdayName = Schema.Literals(WEEKDAYS);

const Clock = Schema.String.check(Schema.isPattern(/^\d{2}:\d{2}$/));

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
 * used), `before` and `after` the moons on either side.
 */
export const Lunation = Schema.Struct({
  month: Schema.Literals(['before', 'equinox', 'barley', 'after']),
  newMoon: Phase,
  crescent: Crescent,
  fullMoon: Phase,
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
  /** The full moon falls, by Jerusalem's time, on the weekday and date; `denied` where the claim says it does not. */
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
  Schema.TaggedStruct('EquinoxOn', { year: Schema.Int, date: Monthday }),
  /** In 1844 a month's new moon, the evening of its crescent, or the daylight of its first or tenth day falls on the date. */
  Schema.TaggedStruct('MonthOf1844', {
    season: Schema.Literals(['spring', 'autumn']),
    month: MonthName,
    at: Schema.Literals(['new moon', 'crescent', 'first', 'tenth']),
    date: Monthday,
  }),
  /** The crescent of the seventh month of 1844 is seen at the age given, within two hours. */
  Schema.TaggedStruct('CrescentAge', { hours: Schema.Int }),
  /** The tenth of the seventh month falls on the date by the fixed calendar of the Rabbinical Jews. */
  Schema.TaggedStruct('FixedTenthOn', { year: Schema.Int, date: Monthday }),
  /** A single moon of the table falls on the date, by Universal Time. */
  Schema.TaggedStruct('MoonOn', { moon: Schema.String, date: Monthday }),
  /** The seventh year of Artaxerxes, by a reckoning of the regnal records, begins in or takes in the year B.C. */
  Schema.TaggedStruct('SeventhYear', {
    reckoning: Schema.String,
    role: Schema.Literals(['begins', 'takes in']),
    year: Schema.Int,
  }),
  /** The first of Thoth of a year of Nabonassar falls on the date B.C. */
  Schema.TaggedStruct('ThothOn', { nabonassar: Schema.Int, year: Schema.Int, date: Monthday }),
]);
export type Question = typeof Question.Type;

/**
 * What a pioneer says of the sky as a witness to a date: who says it, one plain sentence of ours, his words, the date
 * or year he says it fixes, what of the page it bears on, the authorities he names, and the observations it appeals
 * to. `at` is the year of our era that date falls in, where it has one. `asks` puts it to the computed tables; `unasked` says why a claim gives them nothing to answer.
 */
export const Claim = Schema.Struct({
  id: Schema.String,
  by: Schema.String,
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
});
export type Claim = typeof Claim.Type;

/**
 * What an ancient or an eye witness recorded of the sky: the source and its place, the regnal year or date it gives,
 * that date in Ptolemy's Egyptian year counted from Nabonassar, the eclipse or moon of the computed tables it is matched to, what it bears on, the verses and pioneer words that tell
 * it, and the references read for it. `digits` is how many twelfths of the moon's breadth
 * the source says were covered, and `differs` says where the computed eclipse gives it otherwise. `eclipses` is empty where no eclipse is claimed.
 */
export const Observation = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  what: Schema.String,
  source: Schema.Struct({ work: Schema.String, place: Schema.String }),
  dated: Schema.String,
  egyptian: Schema.optionalKey(
    Schema.Struct({ year: Schema.Int, month: Schema.Int, day: Schema.Int }),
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

/**
 * Where a claim and the computed tables do not meet, both kept and neither corrected: `of` names each claim's own
 * words (`says`) and which of its questions fails, `computed` what the tables give, and `answers` and `references`
 * a pioneer's or a later history's own reply, where one was found.
 */
export const Difference = Schema.Struct({
  id: Schema.String,
  of: Schema.Array(
    Schema.Struct({ claim: Schema.String, ask: Schema.Int, says: Schema.String }),
  ).check(Schema.isMinLength(1)),
  computed: Schema.String,
  answers: Schema.Array(Quote),
  references: Schema.Array(Reference),
});
export type Difference = typeof Difference.Type;
