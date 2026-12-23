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

const workFields = {
  id: Schema.String,
  code: Schema.String,
  title: Schema.String,
  author: Schema.String,
  voice: Schema.Literals(['SOP', 'PIONEER', 'SECONDARY']),
  year: Schema.optionalKey(Schema.Int),
  yearBasis: Schema.String,
};

/** A work of the manna EGW corpus: its book there, its author, and its year (none when its copy prints none) with what the year rests on. */
export const CorpusWork = Schema.Struct({ ...workFields, bookId: Schema.Int });
export type CorpusWork = typeof CorpusWork.Type;

/** A work the corpus lacks, read from an archive.org scan: its identifier, the page a paragraph's ref names is read on its scan, and its text is the scan's OCR read against the page images. */
export const WebWork = Schema.Struct({
  ...workFields,
  archive: Schema.String,
  ocr: Schema.Literal(true),
});
export type WebWork = typeof WebWork.Type;

/** A work quoted from: a book of the corpus or a scan on archive.org. */
export const Work = Schema.Union([CorpusWork, WebWork]);
export type Work = typeof Work.Type;

/** One of the two charts: the 1843 chart of Fitch and Hale, or the 1850 chart of Otis Nichols. */
export const ChartId = Schema.Literals(['1843', '1850']);
export type ChartId = typeof ChartId.Type;

/** A band of the charts a chart element belongs to. */
export const ElementGroup = Schema.Literals([
  'empires',
  'beasts',
  'churches',
  'seals',
  'trumpets',
  'woes',
  'periods',
  'sanctuary',
  'angels',
  'other',
]);
export type ElementGroup = typeof ElementGroup.Type;

/** A year as a chart element gives it. */
export const ElementYear = Schema.Struct({
  year: Schema.Int.check(Schema.isGreaterThan(0)),
  era: Era,
});
export type ElementYear = typeof ElementYear.Type;

/** A part of a chart image, as fractions of its width and height from its top left corner. */
export const Box = Schema.Struct({
  x: Schema.Finite,
  y: Schema.Finite,
  w: Schema.Finite.check(Schema.isGreaterThan(0)),
  h: Schema.Finite.check(Schema.isGreaterThan(0)),
});
export type Box = typeof Box.Type;

/** Where an element is drawn on one chart, and the items of that chart's transcription checklist it covers. */
export const Placement = Schema.Struct({
  chart: ChartId,
  box: Box,
  items: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
});
export type Placement = typeof Placement.Type;

/**
 * A sum printed on a chart, a start and a length to an end, held to the reckoning that
 * makes it come out as printed. `parts` names the sums of the same element that add up to it; it is empty for a sum printed whole.
 */
export const ChartSum = Schema.Struct({
  id: Schema.String,
  chart: ChartId,
  printed: Schema.String,
  reckoning: Reckoning,
  start: Schema.Struct({
    year: Schema.Int.check(Schema.isGreaterThan(0)),
    era: Era,
    date: Schema.optional(Schema.String.check(Schema.isPattern(/^\d{2}-\d{2}$/))),
  }),
  years: Schema.Int.check(Schema.isGreaterThan(0)),
  days: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  end: Schema.Struct({
    year: Schema.Int.check(Schema.isGreaterThan(0)),
    era: Era,
    date: Schema.optional(Schema.String.check(Schema.isPattern(/^\d{2}-\d{2}$/))),
  }),
  parts: Schema.Array(Schema.String),
});
export type ChartSum = typeof ChartSum.Type;

/**
 * A note on an element: where a chart's figure differs from Miller's or Snow's text
 * (`differs`), what the 1850 chart changed from the 1843 (`changed`), a dating made later
 * than the charts (`later`), or what the sources in hand do not settle (`unfound`).
 */
export const ElementNote = Schema.Struct({
  kind: Schema.Literals(['differs', 'changed', 'later', 'unfound']),
  text: Schema.String,
});
export type ElementNote = typeof ElementNote.Type;

/**
 * One figure of the 1843 or the 1850 chart: what is drawn (`symbol`), where (`position` in
 * words, `placements` as boxes), over which years (`span`), the verses and the pioneers'
 * words that explain it, the sums the chart prints, and the periods of the data it is.
 * An element on neither chart (`charts` empty) is one the owner asked for that the charts
 * do not draw, kept to say so.
 */
export const ChartElement = Schema.Struct({
  id: Schema.String,
  charts: Schema.Array(ChartId),
  group: ElementGroup,
  title: Schema.String,
  scriptures: Schema.Array(Scripture),
  span: Schema.optional(Schema.Struct({ start: ElementYear, end: ElementYear })),
  symbol: Schema.String,
  position: Schema.String,
  quotes: Schema.Array(Quote),
  depth: Depth,
  placements: Schema.Array(Placement),
  sums: Schema.Array(ChartSum),
  periods: Schema.Array(Schema.String),
  notes: Schema.Array(ElementNote),
});
export type ChartElement = typeof ChartElement.Type;

/**
 * A chart image, with where it came from and on what basis it is kept. An `open` image is committed under
 * `sources/charts`; a `protected view` image is not committed: `scripts/fetch-charts.ts` fetches it from its URL into
 * the gitignored `sources/charts/local/`. `width` and `height` are the pixel size of the image the boxes are read on.
 */
export const ChartImage = Schema.Struct({
  chart: ChartId,
  file: Schema.String,
  access: Schema.Literals(['open', 'protected view']),
  transcription: Schema.String,
  title: Schema.String,
  published: Schema.String,
  url: Schema.String.check(Schema.isNonEmpty()),
  holder: Schema.String,
  retrieved: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
  basis: Schema.String,
  width: Schema.Int.check(Schema.isGreaterThan(0)),
  height: Schema.Int.check(Schema.isGreaterThan(0)),
  original: Schema.Struct({ width: Schema.Int, height: Schema.Int }),
});
export type ChartImage = typeof ChartImage.Type;

/** `sources/charts/manifest.json`: every chart image the elements are placed on. */
export const ChartManifest = Schema.fromJsonString(Schema.Array(ChartImage));

/**
 * How a pioneer places one event to come against another: `before` or `after` it, `during`
 * it, or the two told with no order between them (`order not stated`).
 */
export const Relation = Schema.Literals([
  'before',
  'after',
  'during',
  'at the same time',
  'order not stated',
]);
export type Relation = typeof Relation.Type;

const Words = Schema.String.check(Schema.isNonEmpty());

/**
 * How a bearing's quotations say its order, in their own words: `first` names the event that comes first, or that lies
 * within the other; `second` names the other; and `carries` are the words between them that carry the order.
 */
export const Reading = Schema.Struct({ first: Words, carries: Words, second: Words });
export type Reading = typeof Reading.Type;

/** The other way a bearing's own words can be read: the relation they give then, and the words of its quotations that bear it. */
export const OtherReading = Schema.Struct({ relation: Relation, words: Words });
export type OtherReading = typeof OtherReading.Type;

/**
 * What a pioneer says of where an event stands to another, in one passage: its quotations are of one paragraph, or of
 * paragraphs that adjoin. `reading` names the words in them that give the order, and only `order not stated` has none.
 * `alsoRead` is given where the words can be read two ways: the bearing then stands on both sides, and neither is preferred.
 *
 * `note` is what they say and no more: who says it is `by`, whose words he speaks of is `onWordsOf`, and the quoted work he
 * is told as saying it in is `inWork`. The page prints all three from here, so a note names no one.
 */
export const Bearing = Schema.Struct({
  relation: Relation,
  event: Schema.String,
  by: Schema.String,
  note: Words,
  onWordsOf: Schema.optionalKey(Words),
  inWork: Schema.optionalKey(Words),
  quotes: Schema.Array(Quote),
  reading: Schema.optionalKey(Reading),
  alsoRead: Schema.optionalKey(OtherReading),
});
export type Bearing = typeof Bearing.Type;

/**
 * Where the pioneers see an event to come happen: `heaven`, in the sanctuary above and before the throne; `church`,
 * among God's people; `world`, among the nations, their powers and their laws; `satan`, in Satan's own working.
 */
export const LineId = Schema.Literals(['heaven', 'church', 'world', 'satan']);
export type LineId = typeof LineId.Type;

/** A line an event runs on, held to a pioneer's words that place it there. */
export const EventLine = Schema.Struct({
  line: LineId,
  note: Schema.String.check(Schema.isNonEmpty()),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
});
export type EventLine = typeof EventLine.Type;

/** A place on the map: its name, its degrees north and east, and the page of the reference they were taken from. */
export const MapPoint = Schema.Struct({
  name: Schema.String,
  latitude: Schema.Finite,
  longitude: Schema.Finite,
  reference: Schema.String,
});
export type MapPoint = typeof MapPoint.Type;

/** A place a pioneer names for an event, in his words, with its point where it is one on a map. */
export const Place = Schema.Struct({
  note: Schema.String.check(Schema.isNonEmpty()),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
  at: Schema.optionalKey(MapPoint),
});
export type Place = typeof Place.Type;

/** One side of a difference: how the event stands to the other in one pioneer's words. */
export const DifferenceSide = Schema.Struct({ relation: Relation, quote: Quote });
export type DifferenceSide = typeof DifferenceSide.Type;

/** What one writer has of a difference: who he is, and a note that names no one, as a bearing's does. */
export const Telling = Schema.Struct({ by: Words, note: Words });
export type Telling = typeof Telling.Type;

/**
 * Another event the pioneers place differently against this one, or one pioneer in two places. Each side names its
 * relation and its quotation, and stands as a bearing of one of the two events; `says` tells what each writer has, once.
 */
export const Difference = Schema.Struct({
  event: Schema.String,
  says: Schema.Array(Telling).check(Schema.isMinLength(1)),
  sides: Schema.Array(DifferenceSide).check(Schema.isMinLength(2)),
});
export type Difference = typeof Difference.Type;

/**
 * An event the pioneers taught was still to come after 1844. It carries no year, date or
 * span: the page reckons no time after 1844. `order` is its place in the page's reading
 * order; only its bearings say what a pioneer stated of the order, and `differs` names each
 * event they place differently against it. `names` are the pioneers' own words that name the
 * event, each in one of its quotations and none another event's. `lines` are where it happens, and `places` the
 * places they name for it, if any. `growsFrom` names the periods, witnesses and chart
 * elements it grows out of.
 */
export const ToComeEvent = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  order: Schema.Int.check(Schema.isGreaterThan(0)),
  names: Schema.Array(Words).check(Schema.isMinLength(1)),
  lines: Schema.Array(EventLine).check(Schema.isMinLength(1)),
  places: Schema.optionalKey(Schema.Array(Place).check(Schema.isMinLength(1))),
  bearings: Schema.Array(Bearing),
  differs: Schema.optionalKey(Schema.Array(Difference).check(Schema.isMinLength(1))),
  scriptures: Schema.Array(Scripture),
  quotes: Schema.Array(Quote).check(Schema.isMinLength(1)),
  growsFrom: Schema.Array(Schema.String),
  standing: Schema.optional(Standing),
  depth: Depth,
});
export type ToComeEvent = typeof ToComeEvent.Type;

/**
 * What one source says to a question: it bears the premise out (`supported`), says
 * otherwise (`contradicted`), or was searched and says nothing to it (`not found`).
 * `beside` holds words near the question that neither bear it out nor deny it.
 */
export const Finding = Schema.Struct({
  by: Schema.String,
  verdict: Schema.Literals(['supported', 'contradicted', 'not found']),
  summary: Schema.String,
  for: Schema.Array(Quote),
  against: Schema.Array(Quote),
  beside: Schema.Array(Quote),
  searched: Schema.optional(Schema.String),
});
export type Finding = typeof Finding.Type;

/** A question the owner put about the events to come, answered from the sources alone. */
export const Question = Schema.Struct({
  id: Schema.String,
  question: Schema.String,
  premise: Schema.String,
  answer: Schema.String,
  scriptures: Schema.Array(Scripture),
  findings: Schema.Array(Finding).check(Schema.isMinLength(1)),
  depth: Depth,
});
export type Question = typeof Question.Type;

/**
 * One step of the story's own words: what happened or what a symbol or time stands for (`what`), or why God gave
 * it in the controversy between Christ and Satan (`why`), with the quotations and Scriptures that say so.
 */
export const StoryLine = Schema.Struct({
  kind: Schema.Literals(['what', 'why']),
  text: Schema.String.check(Schema.isNonEmpty()),
  quotes: Schema.Array(Quote),
  scriptures: Schema.Array(Scripture),
});
export type StoryLine = typeof StoryLine.Type;

/** Where a chapter of the story stands in time: the year it begins at and, for a span, the year it reaches. */
export const StoryAt = Schema.Struct({
  start: ElementYear,
  end: Schema.optionalKey(ElementYear),
});
export type StoryAt = typeof StoryAt.Type;

/**
 * A chapter of the story the page tells from oldest to youngest: its words in `lines`, the records it lights on
 * the chart (periods, witnesses, chart elements, events to come) in `lights`, and where it stands in time. A
 * chapter before the creation of the earth has no `at`: the page reckons no time before creation.
 */
export const StoryChapter = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  at: Schema.optionalKey(StoryAt),
  lights: Schema.Array(Schema.String),
  lines: Schema.Array(StoryLine).check(Schema.isMinLength(1)),
});
export type StoryChapter = typeof StoryChapter.Type;
