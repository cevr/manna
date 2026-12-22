import { Array as Arr, Option } from 'effect';

import { periods, questions, toCome, witnesses, works } from '../data/index.ts';
import { chartElements } from '../data/charts/index.ts';
import type {
  Bearing,
  ChartElement,
  Finding,
  Question,
  ToComeEvent,
  ElementGroup,
  ElementNote,
  Period,
  Quote,
  Scripture,
  Witness,
} from '../schema.ts';
import { END, instant, yearLabel } from './time.ts';

/**
 * Whose hand a record is drawn in, by the year it was first printed: Miller's reckoning and
 * those who counted with him before 1844, the seventh-month reckoning printed in 1844, or a
 * hand after 1844.
 */
export type Hand = 'miller' | 'snow' | 'later';

/** How deep a record is read: its line, its paragraph, its whole argument, its source paragraphs. */
export type Depth = 'line' | 'paragraph' | 'argument' | 'source';

/** Where a reckoning was first printed. */
export interface Printed {
  readonly by: string;
  readonly work: string;
  readonly ref: string;
  readonly year: number;
  readonly note: Option.Option<string>;
}

/** A source paragraph a record cites: the work and its refcode. */
export interface Cited {
  readonly work: string;
  readonly ref: string;
}

/** Any record the page shows, read the same way at every depth. */
export interface Entry {
  readonly id: string;
  readonly kind: 'period' | 'witness' | 'element' | 'event' | 'question';
  readonly title: string;
  readonly hand: Hand;
  readonly family: string;
  readonly familyLabel: string;
  readonly mark: string;
  readonly group: Option.Option<ElementGroup>;
  readonly span: Option.Option<{ readonly start: number; readonly end: number }>;
  readonly from: string;
  readonly to: string;
  readonly line: string;
  readonly paragraph: string;
  readonly argument: ReadonlyArray<string>;
  readonly quotes: ReadonlyArray<Quote>;
  readonly scriptures: ReadonlyArray<Scripture>;
  readonly who: string;
  readonly printed: Option.Option<Printed>;
  readonly standing: Option.Option<Period['standing']>;
  readonly arithmetic: Option.Option<Period['arithmetic']>;
  readonly period: Option.Option<Period>;
  readonly cited: ReadonlyArray<Cited>;
  readonly element: Option.Option<ChartElement>;
  readonly notes: ReadonlyArray<ElementNote>;
  /** Where the pioneers place an event to come against another. */
  readonly bearings: ReadonlyArray<Bearing>;
  /** What each source says to a question. */
  readonly findings: ReadonlyArray<Finding>;
}

/** The name a reckoner goes by on the chart: a surname, or initials signed as initials. */
export const shortName = (who: string): string => {
  const name = who.split(' (')[0] ?? who;
  if (/^([A-Z]\. ?)+$/.test(name)) return name;
  return name.split(' ').at(-1) ?? name;
};

/** An element on the 1843 chart is drawn in Miller's hand; one only on the 1850 chart in a later hand. */
const handOfCharts = (charts: ChartElement['charts']): Hand => {
  if (charts.includes('1843')) return 'miller';
  return 'later';
};

const handOfYear = (year: number): Hand => {
  if (year > 1844) return 'later';
  if (year === 1844) return 'snow';
  return 'miller';
};

const UNIT: Record<Period['length']['unit'], string> = {
  days: 'days',
  weeks: 'weeks',
  months: 'months',
  times: 'times',
  jubilees: 'jubilees',
  'thousand-year-days': 'days',
  'hour-day-month-year': '',
  years: 'years',
};

/** A period's length as the chart heads its line: the count and unit, and the years when they differ. */
const lengthLabel = (period: Period): string => {
  const { count, unit, years, days } = period.length;
  if (unit === 'hour-day-month-year')
    return `an hour, a day, a month and a year · ${String(years)} years ${String(days)} days`;
  const stated = `${String(count)} ${UNIT[unit]}`;
  if (years === count) return stated;
  return `${stated} · ${String(years)} years`;
};

/** Every source paragraph a set of quotes and a first printing cite, once each, in order. */
const citedOf = (
  quotes: ReadonlyArray<Quote>,
  printed: Option.Option<Printed>,
): ReadonlyArray<Cited> => {
  const all = [
    ...Option.match(printed, { onNone: () => [], onSome: (p) => [{ work: p.work, ref: p.ref }] }),
    ...quotes.map((quote) => ({ work: quote.work, ref: quote.ref })),
  ];
  return all.filter(
    (each, index) =>
      all.findIndex((other) => other.work === each.work && other.ref === each.ref) === index,
  );
};

/** The quotations a record makes from one source paragraph, once each, in the order the record gives them. */
export const quotesFrom = (entry: Entry, cited: Cited): ReadonlyArray<Quote> => {
  const all = [
    ...entry.quotes,
    ...entry.bearings.flatMap((bearing) => bearing.quotes),
    ...entry.findings.flatMap((finding) => [...finding.for, ...finding.against, ...finding.beside]),
  ].filter((quote) => quote.work === cited.work && quote.ref === cited.ref);
  return all.filter(
    (quote, index) => all.findIndex((other) => other.text === quote.text) === index,
  );
};

const fromPeriod = (period: Period): Entry => {
  const printed: Printed = {
    by: period.firstPrinted.by,
    work: period.firstPrinted.work,
    ref: period.firstPrinted.ref,
    year: period.firstPrinted.year,
    note: Option.fromUndefinedOr(period.firstPrinted.note),
  };
  const quotes = [period.arithmetic.quote, ...period.quotes, ...period.standing.quotes];
  const start = instant(period.start);
  const end = instant(period.end);
  return {
    id: period.id,
    kind: 'period',
    title: period.title,
    hand: handOfYear(period.firstPrinted.year),
    family: period.id.replace(/-(miller|snow|edson|1844)$/, ''),
    familyLabel: lengthLabel(period),
    mark: `${shortName(period.reckonedBy)} ${String(period.firstPrinted.year)}`,
    group: Option.none(),
    span: Option.some({ start, end }),
    from: yearLabel(start),
    to: yearLabel(end),
    line: period.depth.line,
    paragraph: period.depth.paragraph,
    argument: period.depth.argument,
    quotes,
    scriptures: period.scriptures,
    who: period.reckonedBy,
    printed: Option.some(printed),
    standing: Option.some(period.standing),
    arithmetic: Option.some(period.arithmetic),
    period: Option.some(period),
    cited: citedOf(quotes, Option.some(printed)),
    element: Option.none(),
    notes: [],
    bearings: [],
    findings: [],
  };
};

const fromWitness = (witness: Witness): Entry => ({
  id: witness.id,
  kind: 'witness',
  title: witness.title,
  hand: handOfYear(witness.year),
  family: witness.id,
  familyLabel: witness.title,
  mark: String(witness.year),
  group: Option.none(),
  span: Option.none(),
  from: String(witness.year),
  to: String(witness.year),
  line: witness.depth.line,
  paragraph: witness.depth.paragraph,
  argument: witness.depth.argument,
  quotes: witness.quotes,
  scriptures: witness.scriptures,
  who: [...new Set(witness.quotes.map((quote) => quote.by))].join('; '),
  printed: Option.none(),
  standing: Option.none(),
  arithmetic: Option.none(),
  period: Option.none(),
  cited: citedOf(witness.quotes, Option.none()),
  element: Option.none(),
  notes: [],
  bearings: [],
  findings: [],
});

/** Who an element is: the charts that draw it, or, on neither chart, whose dating it gives. */
const whoOf = (element: ChartElement): string => {
  if (element.charts.length > 0)
    return element.charts.map((chart) => `the ${chart} chart`).join(' and ');
  return Option.match(
    Arr.findFirst(element.notes, (note) => note.kind === 'later'),
    {
      onSome: (later) => `On neither chart. ${later.text}`,
      onNone: () =>
        `On neither chart; dated by ${[...new Set(element.quotes.map((quote) => quote.by))].join('; ')}`,
    },
  );
};

const markOf = (element: ChartElement): string => {
  if (element.charts.length === 0) return 'on neither chart';
  return element.charts.join(' · ');
};

const fromElement = (element: ChartElement): Entry => {
  const span = Option.map(Option.fromUndefinedOr(element.span), ({ start, end }) => ({
    start: instant(start),
    end: Math.min(END, instant(end)),
  }));
  return {
    id: element.id,
    kind: 'element',
    title: element.title,
    hand: handOfCharts(element.charts),
    family: element.id,
    familyLabel: element.title,
    mark: markOf(element),
    group: Option.some(element.group),
    span,
    from: Option.match(span, { onNone: () => '', onSome: (s) => yearLabel(s.start) }),
    to: Option.match(span, { onNone: () => '', onSome: (s) => yearLabel(s.end) }),
    line: element.depth.line,
    paragraph: element.depth.paragraph,
    argument: element.depth.argument,
    quotes: element.quotes,
    scriptures: element.scriptures,
    who: whoOf(element),
    printed: Option.none(),
    standing: Option.none(),
    arithmetic: Option.none(),
    period: Option.none(),
    cited: citedOf(element.quotes, Option.none()),
    element: Option.some(element),
    notes: element.notes,
    bearings: [],
    findings: [],
  };
};

const named = (names: ReadonlyArray<string>) => [...new Set(names)].join('; ');

const fromEvent = (event: ToComeEvent): Entry => ({
  id: event.id,
  kind: 'event',
  title: event.title,
  hand: 'later',
  family: event.id,
  familyLabel: event.title,
  mark: '',
  group: Option.none(),
  span: Option.none(),
  from: '',
  to: '',
  line: event.depth.line,
  paragraph: event.depth.paragraph,
  argument: event.depth.argument,
  quotes: event.quotes,
  scriptures: event.scriptures,
  who: named([...event.quotes.map((quote) => quote.by), ...event.bearings.map((b) => b.by)]),
  printed: Option.none(),
  standing: Option.fromUndefinedOr(event.standing),
  arithmetic: Option.none(),
  period: Option.none(),
  cited: citedOf(
    [...event.quotes, ...event.bearings.flatMap((bearing) => bearing.quotes)],
    Option.none(),
  ),
  element: Option.none(),
  notes: [],
  bearings: event.bearings,
  findings: [],
});

const fromQuestion = (question: Question): Entry => {
  const quotes = question.findings.flatMap((finding) => [
    ...finding.for,
    ...finding.against,
    ...finding.beside,
  ]);
  return {
    id: question.id,
    kind: 'question',
    title: question.question,
    hand: 'later',
    family: question.id,
    familyLabel: question.question,
    mark: '',
    group: Option.none(),
    span: Option.none(),
    from: '',
    to: '',
    line: question.depth.line,
    paragraph: question.depth.paragraph,
    argument: question.depth.argument,
    quotes: [],
    scriptures: question.scriptures,
    who: named(question.findings.map((finding) => finding.by)),
    printed: Option.none(),
    standing: Option.none(),
    arithmetic: Option.none(),
    period: Option.none(),
    cited: citedOf(quotes, Option.none()),
    element: Option.none(),
    notes: [],
    bearings: [],
    findings: question.findings,
  };
};

/** Every record the page shows: the periods, the witnesses and the chart elements. */
export const entries: ReadonlyArray<Entry> = [
  ...periods.map(fromPeriod),
  ...witnesses.map(fromWitness),
  ...chartElements.map(fromElement),
  ...toCome.map(fromEvent),
  ...questions.map(fromQuestion),
];

/**
 * The period line a chart element draws again: an element whose own periods (the data's tie)
 * include one that starts in its first year and one that ends in its last. Such an element is
 * read from that period's box, not drawn as a row of its own.
 */
export const twinOf = (entry: Entry): Option.Option<string> => {
  const linked = Option.match(entry.element, {
    onNone: () => [],
    onSome: (element) => entries.filter((each) => element.periods.includes(each.id)),
  });
  const same =
    linked.some((each) => each.from === entry.from) && linked.some((each) => each.to === entry.to);
  return Option.filter(
    Option.map(Arr.head(linked), (each) => each.family),
    () => same,
  );
};

/** Whether a record stands as a row of its own: a period, or a chart element that is a span of time the periods do not already draw (not the chart itself, not a period's twin). */
export const drawnApart = (entry: Entry): boolean =>
  !Option.exists(entry.group, (group) => group === 'other') && Option.isNone(twinOf(entry));

/** The chart elements that stand for a period, as the 1843 and 1850 charts print it: read from its box. */
export const elementsOf = (entry: Entry): ReadonlyArray<Entry> => {
  if (entry.kind !== 'period') return [];
  const family = new Set(
    entries.filter((each) => each.family === entry.family).map((each) => each.id),
  );
  return entries.filter((each) =>
    Option.exists(each.element, (element) => element.periods.some((id) => family.has(id))),
  );
};

/** A record by its id. */
export const entryById = (id: string): Option.Option<Entry> =>
  Option.fromUndefinedOr(entries.find((entry) => entry.id === id));

/** A work's code and author, for a citation line. */
export const workOf = (id: string) => Option.fromUndefinedOr(works.find((work) => work.id === id));

/** The names of the hands, as the legend gives them. */
export const HANDS: Record<Hand, { readonly name: string; readonly note: string }> = {
  miller: {
    name: 'Miller, 1843',
    note: 'reckoned to 1843 by Miller and those who counted with him',
  },
  snow: { name: 'Snow, 1844', note: 'counted in whole years to the autumn of 1844' },
  later: { name: 'After 1844', note: 'first printed after 1844' },
};

const HAND_ORDER: Record<Hand, number> = { miller: 0, snow: 1, later: 2 };

/** One reckoner's count of a period, as the reader compares them. */
export interface Reckoning {
  readonly id: string;
  readonly who: string;
  readonly hand: Hand;
  readonly from: string;
  readonly to: string;
  readonly printed: string;
  readonly sum: string;
}

/**
 * Every reckoning of the period a record belongs to, Miller's first, then Snow's, then those
 * printed after 1844: the one line on the chart opens them all. Nothing for a record that is
 * not a period.
 */
export const reckoningsOf = (entry: Entry): ReadonlyArray<Reckoning> => {
  if (entry.kind !== 'period') return [];
  return entries
    .filter((each) => each.kind === 'period' && each.family === entry.family)
    .toSorted((a, b) => HAND_ORDER[a.hand] - HAND_ORDER[b.hand])
    .map((each) => ({
      id: each.id,
      who: each.who,
      hand: each.hand,
      from: each.from,
      to: each.to,
      printed: Option.match(each.printed, {
        onNone: () => '',
        onSome: (printed) => String(printed.year),
      }),
      sum: Option.match(each.arithmetic, { onNone: () => '', onSome: (sum) => sum.shown }),
    }));
};
