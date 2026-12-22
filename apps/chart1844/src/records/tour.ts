import { Array as Arr, Option } from 'effect';

import { chartElements } from '../data/charts/index.ts';
import { periods, witnesses } from '../data/index.ts';
import type { Box, Period, Quote, Scripture, Witness } from '../schema.ts';
import { CREATION, END, instant, yearLabel } from '../page/time.ts';

/** A row of arithmetic as the page performs it: the figure, and what it counts. */
export interface CalcRow {
  readonly figure: string;
  readonly says: string;
  readonly at: Option.Option<number>;
}

/** A sum performed on screen, row by row, then its result. */
export interface Calc {
  readonly rows: ReadonlyArray<CalcRow>;
  readonly result: CalcRow;
}

/** What a step of the tour shows beside the chart. */
export type Block =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'quote'; readonly quote: Quote }
  | { readonly kind: 'scripture'; readonly scripture: Scripture }
  | { readonly kind: 'calc'; readonly calc: Calc }
  | { readonly kind: 'ends'; readonly ids: ReadonlyArray<string> };

/** A step of the guided path: what it is called, the record it opens, where the camera looks, what it lights. */
export interface Step {
  readonly id: string;
  readonly heading: string;
  readonly record: string;
  readonly from: number;
  readonly to: number;
  readonly highlight: ReadonlyArray<string>;
  readonly blocks: ReadonlyArray<Block>;
  readonly end: boolean;
}

const period = (id: string): Period =>
  Option.getOrThrow(Arr.findFirst(periods, (each) => each.id === id));

const witness = (id: string): Witness =>
  Option.getOrThrow(Arr.findFirst(witnesses, (each) => each.id === id));

const era = (year: number, of: 'BC' | 'AD') => {
  if (of === 'BC') return `${String(year)} B.C.`;
  return `A.D. ${String(year)}`;
};

/**
 * A period's sum as its author did it: Miller's subtraction,
 * an A.D. year plus the length, or Snow's whole years across the join of the eras, with no year zero.
 */
export const calcOf = (of: Period): ReadonlyArray<Calc> => {
  const { start, end, length } = of;
  if (of.reckoning === 'subtract') {
    return [
      {
        rows: [
          { figure: String(length.years), says: `years, ${length.stated}`, at: Option.none() },
          {
            figure: `− ${String(start.year)}`,
            says: `years before Christ, from ${era(start.year, start.era)}`,
            at: Option.some(instant(start)),
          },
        ],
        result: {
          figure: `= ${String(end.year)}`,
          says: era(end.year, end.era),
          at: Option.some(instant(end)),
        },
      },
    ];
  }
  if (of.reckoning === 'add') {
    return [
      {
        rows: [
          {
            figure: String(start.year),
            says: era(start.year, start.era),
            at: Option.some(instant(start)),
          },
          { figure: `+ ${String(length.years)}`, says: length.stated, at: Option.none() },
        ],
        result: {
          figure: `= ${String(end.year)}`,
          says: era(end.year, end.era),
          at: Option.some(instant(end)),
        },
      },
    ];
  }
  if (of.reckoning === 'full-years') {
    const from = instant(start);
    const to = instant(end);
    const before = Math.floor(1 - from);
    const after = Math.floor(to - 1);
    const at = (season: Option.Option<string>) =>
      Option.match(season, { onNone: () => '', onSome: (named) => `${named} ` });
    return [
      {
        rows: [
          {
            figure: `${String(before)} and a part`,
            says: `${at(Option.fromUndefinedOr(start.season))}${era(start.year, start.era)} to the end of 1 B.C.`,
            at: Option.some(from),
          },
          {
            figure: '0',
            says: 'no year 0: 1 B.C. is followed by A.D. 1',
            at: Option.some(instant({ year: 1, era: 'AD', date: '01-01' })),
          },
          {
            figure: `+ ${String(after)} and the same part`,
            says: `A.D. 1 to ${at(Option.fromUndefinedOr(end.season))}${era(end.year, end.era)}`,
            at: Option.some(to),
          },
        ],
        result: {
          figure: `= ${String(length.years)}`,
          says: `whole years, ${length.stated}`,
          at: Option.some(to),
        },
      },
    ];
  }
  return [
    {
      rows: [{ figure: of.arithmetic.shown, says: '', at: Option.some(instant(start)) }],
      result: {
        figure: `= ${yearLabel(instant(end))}`,
        says: end.event,
        at: Option.some(instant(end)),
      },
    },
  ];
};

const text = (value: string): Block => ({ kind: 'text', text: value });
const quote = (value: Quote): Block => ({ kind: 'quote', quote: value });
const scripture = (value: Scripture): Block => ({ kind: 'scripture', scripture: value });
const calcs = (of: Period): ReadonlyArray<Block> =>
  calcOf(of).map((calc) => ({ kind: 'calc', calc }));

const firstScripture = (of: Period, ref: string): ReadonlyArray<Block> =>
  Option.match(Option.fromUndefinedOr(of.scriptures.find((each) => each.ref === ref)), {
    onNone: () => [],
    onSome: (found) => [scripture(found)],
  });

const at = (year: number, of: 'BC' | 'AD', date = '01-01') => instant({ year, era: of, date });

/** The ids of the periods drawn in a hand. */
const endingIn = (year: number) =>
  periods.filter((each) => each.end.era === 'AD' && each.end.year === year).map((each) => each.id);

const miller6000 = period('6000-miller');
const miller2300 = period('2300-miller');
const miller70 = period('70-weeks-miller');
const miller2520 = period('2520-miller');
const millerJubilee = period('jubilee-miller');
const miller1335 = period('1335-miller');
const sixth = period('sixth-trumpet');
const snow2300 = period('2300-snow');
const snow70 = period('70-weeks-snow');
const edson = period('2520-edson');
const moves = witness('snow-moves');
const after = witness('after-1844');

/** The guided path through the reckonings, in order: Miller's 1843, Snow's correction, a later hand, and the end of time. */
export const tour: ReadonlyArray<Step> = [
  {
    id: 'frame',
    heading: 'Six thousand years',
    record: miller6000.id,
    from: CREATION,
    to: END,
    highlight: ['6000-miller'],
    blocks: [text(miller6000.depth.line), ...calcs(miller6000), quote(miller6000.arithmetic.quote)],
    end: false,
  },
  {
    id: '2300',
    heading: 'The 2300 days',
    record: miller2300.id,
    from: at(480, 'BC'),
    to: END,
    highlight: ['2300-miller', '70-weeks-miller'],
    blocks: [
      ...firstScripture(miller2300, 'Daniel 8:14'),
      text(miller2300.depth.line),
      ...calcs(miller2300),
      quote(miller2300.arithmetic.quote),
    ],
    end: false,
  },
  {
    id: 'weeks',
    heading: 'Seventy weeks to the cross',
    record: miller70.id,
    from: at(470, 'BC'),
    to: at(60, 'AD'),
    highlight: ['70-weeks-miller', '2300-miller'],
    blocks: [text(miller70.depth.line), ...calcs(miller70), quote(miller70.arithmetic.quote)],
    end: false,
  },
  {
    id: '2520',
    heading: 'Seven times',
    record: miller2520.id,
    from: at(700, 'BC'),
    to: END,
    highlight: ['2520-miller'],
    blocks: [text(miller2520.depth.line), ...calcs(miller2520), quote(miller2520.arithmetic.quote)],
    end: false,
  },
  {
    id: 'jubilee',
    heading: 'The great jubilee',
    record: millerJubilee.id,
    from: at(630, 'BC'),
    to: END,
    highlight: ['jubilee-miller'],
    blocks: [
      text(millerJubilee.depth.line),
      ...calcs(millerJubilee),
      quote(millerJubilee.arithmetic.quote),
    ],
    end: false,
  },
  {
    id: 'daniel-12',
    heading: 'The 1260, 1290 and 1335',
    record: miller1335.id,
    from: at(480, 'AD'),
    to: END,
    highlight: ['1260', '1290-miller', '1335-miller'],
    blocks: [text(miller1335.depth.line), ...calcs(miller1335), quote(miller1335.arithmetic.quote)],
    end: false,
  },
  {
    id: 'trumpets',
    heading: 'The fifth and sixth trumpets',
    record: sixth.id,
    from: at(1280, 'AD'),
    to: END,
    highlight: ['fifth-trumpet', 'sixth-trumpet'],
    blocks: [text(sixth.depth.line), text(sixth.arithmetic.shown), quote(sixth.arithmetic.quote)],
    end: false,
  },
  {
    id: '1843',
    heading: 'All meet in 1843',
    record: moves.id,
    from: at(1836, 'AD'),
    to: END,
    highlight: endingIn(1843),
    blocks: [
      { kind: 'ends', ids: endingIn(1843) },
      text(moves.depth.line),
      ...moves.quotes
        .filter((each) => each.ref.includes('68.24') || each.ref.includes('68.26'))
        .map(quote),
    ],
    end: false,
  },
  {
    id: 'autumn-decree',
    heading: 'The decree in the autumn',
    record: snow2300.id,
    from: at(459, 'BC'),
    to: at(454, 'BC'),
    highlight: ['2300-snow', '69-weeks-snow', '70-weeks-snow'],
    blocks: [
      text(snow2300.start.event),
      ...Option.match(Option.fromUndefinedOr(snow2300.start.why), {
        onNone: () => [],
        onSome: (why) => [text(why)],
      }),
      ...firstScripture(snow2300, 'Daniel 9:25'),
    ],
    end: false,
  },
  {
    id: 'no-year-zero',
    heading: 'Whole years, and no year zero',
    record: snow2300.id,
    from: at(4, 'BC'),
    to: at(4, 'AD'),
    highlight: ['2300-snow'],
    blocks: [text(snow2300.depth.line), ...calcs(snow2300), quote(snow2300.arithmetic.quote)],
    end: false,
  },
  {
    id: 'types',
    heading: 'The types of the first and seventh months',
    record: snow70.id,
    from: at(24, 'AD'),
    to: at(37, 'AD'),
    highlight: ['70-weeks-snow', '69-weeks-snow'],
    blocks: [
      text(snow70.depth.line),
      ...moves.quotes.filter((each) => each.ref.includes('85.20')).map(quote),
      ...moves.quotes.filter((each) => each.ref.endsWith('page 4.1')).map(quote),
    ],
    end: false,
  },
  {
    id: 'tenth-day',
    heading: 'The tenth day of the seventh month',
    record: snow2300.id,
    from: at(1842, 'AD', '06-01'),
    to: END,
    highlight: endingIn(1844),
    blocks: [
      ...firstScripture(snow2300, 'Leviticus 23:27'),
      text(snow2300.end.event),
      ...moves.quotes
        .filter((each) => each.ref.endsWith('page 4.3') || each.ref.endsWith('page 2.3'))
        .map(quote),
    ],
    end: false,
  },
  {
    id: '1844',
    heading: 'Every reckoning carried to the autumn of 1844',
    record: moves.id,
    from: CREATION,
    to: END,
    highlight: endingIn(1844),
    blocks: [{ kind: 'ends', ids: endingIn(1844) }, text(moves.depth.paragraph)],
    end: false,
  },
  {
    id: 'later-hand',
    heading: 'After 1844: Edson, 1856',
    record: edson.id,
    from: at(740, 'BC'),
    to: END,
    highlight: ['2520-edson', '2520-miller', '2520-snow'],
    blocks: [text(edson.depth.line), ...calcs(edson), ...edson.quotes.slice(0, 2).map(quote)],
    end: false,
  },
  {
    id: 'time-no-longer',
    heading: 'Time no longer',
    record: after.id,
    from: at(1560, 'AD'),
    to: END,
    highlight: [...endingIn(1843), ...endingIn(1844)],
    blocks: [...after.scriptures.slice(0, 1).map(scripture), text(after.depth.line)],
    end: true,
  },
];

/** The pioneers' own words on no time after 1844, for the epilogue. */
export const epilogue: ReadonlyArray<Quote> = after.quotes;

/** The verse written past the rule at 1844. */
export const pastTheRule: Scripture = after.scriptures[0] ?? { ref: 'Revelation 10:6', text: '' };

/** The question the chart answers, and its answer in Daniel 8:14. */
export const answer: Scripture = miller2300.scriptures[0] ?? { ref: 'Daniel 8:14', text: '' };

/** Where a step's reckoning is printed on the 1843 chart: the element and its box there, if the chart prints it. */
export const detailOf = (
  step: Step,
): Option.Option<{ readonly element: string; readonly title: string; readonly box: Box }> => {
  const on1843 = chartElements
    .filter((element) => element.placements.some((placement) => placement.chart === '1843'))
    .toSorted((a, b) => a.periods.length - b.periods.length);
  const ids = [step.record, ...step.highlight];
  if (step.end) return Option.none();
  return Option.flatMap(
    Arr.findFirst(
      ids.flatMap((id) => on1843.filter((element) => element.periods.includes(id))),
      () => true,
    ),
    (element) =>
      Option.map(
        Arr.findFirst(element.placements, (placement) => placement.chart === '1843'),
        (placement) => ({ element: element.id, title: element.title, box: placement.box }),
      ),
  );
};
