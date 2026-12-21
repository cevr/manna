import { Option } from 'effect';

import type { Moment } from '../schema.ts';

/** A point as a record gives it: a year of an era, and its season or day if given. */
export type When = Pick<Moment, 'year' | 'era'> & Partial<Pick<Moment, 'season' | 'date'>>;

const leap = (year: number) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** How far through its year a day `MM-DD` lies, from 0 at January 1. */
const dayFraction = (date: string, year: number): number => {
  const [month = 1, day = 1] = date.split('-').map(Number);
  const extra = Number(leap(year));
  const days = MONTH_DAYS.map((count, index) => count + Number(index === 1) * extra);
  const before = days.slice(0, month - 1).reduce((sum, count) => sum + count, 0);
  return (before + day - 1) / (365 + extra);
};

/**
 * Where in its year a season falls. Autumn is the tenth day of the seventh month as Snow
 * fixed it for 1844 (October 22), so every autumn-to-autumn count meets the end of the axis.
 */
const SEASON = {
  spring: 0.25,
  summer: 0.5,
  autumn: dayFraction('10-22', 1844),
  winter: 0.95,
} as const;

/** Where a year begins on the line with no year zero. */
const yearStart = (when: Pick<When, 'year' | 'era'>) => {
  if (when.era === 'AD') return when.year;
  return 1 - when.year;
};

/**
 * A moment as a number of years on one line with no year zero: A.D. 1 begins at 1,
 * and 1 B.C. begins at 0, the year before it. A year given alone stands at its middle.
 */
export const instant = (when: When): number => {
  const base = yearStart(when);
  return Option.match(Option.fromUndefinedOr(when.date), {
    onSome: (date) => base + dayFraction(date, base),
    onNone: () =>
      Option.match(Option.fromUndefinedOr(when.season), {
        onSome: (season) => base + SEASON[season],
        onNone: () => base + 0.5,
      }),
  });
};

/** The year a point on the axis lies in, named with its era and never as year zero. */
export const yearLabel = (t: number): string => {
  const year = Math.floor(t + 1e-9);
  if (year <= 0) return `${String(1 - year)} B.C.`;
  if (year < 1000) return `A.D. ${String(year)}`;
  return String(year);
};

/** The year number alone, as the chart prints it beside a line. */
export const yearFigure = (t: number): string => {
  const year = Math.floor(t + 1e-9);
  if (year <= 0) return String(1 - year);
  return String(year);
};

/** The start of 4157 B.C., the year of creation by Miller's and Snow's chronology: where the axis begins. */
export const CREATION = instant({ year: 4157, era: 'BC', date: '01-01' });

/** The tenth day of the seventh month, October 22, 1844: where the axis stops. */
export const END = instant({ year: 1844, era: 'AD', date: '10-22' });

/** The start of A.D. 1, where the years turn from B.C. to A.D. with no year zero between. */
export const TURN = instant({ year: 1, era: 'AD', date: '01-01' });

/** The start of 800 B.C.: the years before it are drawn squeezed. */
export const BREAK = instant({ year: 800, era: 'BC', date: '01-01' });

/** A map between years on the axis (`t`) and the share of its length (`u`, 0 at creation, 1 at 1844). */
export interface Scale {
  readonly u: (t: number) => number;
  readonly t: (u: number) => number;
  readonly squeeze: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** The axis with the years before 800 B.C. given `squeeze` of its length, the rest evenly. */
export const scale = (squeeze = 0.16): Scale => ({
  squeeze,
  u: (t) => {
    if (t <= BREAK) return clamp01(((t - CREATION) / (BREAK - CREATION)) * squeeze);
    return clamp01(squeeze + ((t - BREAK) / (END - BREAK)) * (1 - squeeze));
  },
  t: (u) => {
    const at = clamp01(u);
    if (at <= squeeze) return CREATION + (at / squeeze) * (BREAK - CREATION);
    return BREAK + ((at - squeeze) / (1 - squeeze)) * (END - BREAK);
  },
});

/** A tick on the axis: where, and the year it names. */
export interface Tick {
  readonly t: number;
  readonly label: string;
  readonly major: boolean;
}

const STEPS = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];

/** The start of a year counted in its era. */
const startOf = (year: number, era: 'BC' | 'AD') => instant({ year, era, date: '01-01' });

/**
 * The ticks for the stretch `from`..`to` (shares of the axis) drawn `px` long for the whole
 * axis: whole years of each era, a step apart by their own numbers, so the step from 100 B.C. to
 * A.D. 100 is 199 years; a thousand years apart in the squeezed span; none past 1844, and none
 * closer than `gap` pixels to the one before it.
 */
export const ticks = (
  axis: Scale,
  px: number,
  from: number,
  to: number,
  gap = 52,
): ReadonlyArray<Tick> => {
  const late = (1 - axis.squeeze) * px;
  const perYear = late / (END - BREAK);
  const step = STEPS.findLast((each) => each * perYear >= 48) ?? 1000;
  const lo = axis.t(from);
  const hi = Math.min(axis.t(to), END);
  const marks: Tick[] = [];
  const push = (year: number, era: 'BC' | 'AD', every: number) => {
    const t = startOf(year, era);
    if (t < lo || t > hi) return;
    marks.push({ t, label: yearLabel(t), major: year % (every * 5) === 0 || every >= 500 });
  };
  for (let year = 4000; year >= 1000; year -= 1000) {
    if (startOf(year, 'BC') < BREAK) push(year, 'BC', 1000);
  }
  const firstBC = Math.floor(800 / step) * step;
  for (let year = firstBC; year >= step; year -= step) push(year, 'BC', step);
  marks.push({ t: TURN, label: yearLabel(TURN), major: true });
  for (let year = step; year <= 1844; year += step) push(year, 'AD', step);
  const kept: Tick[] = [];
  for (const mark of marks.toSorted((a, b) => a.t - b.t)) {
    const roomy = Option.match(Option.fromUndefinedOr(kept.at(-1)), {
      onNone: () => true,
      onSome: (previous) => (axis.u(mark.t) - axis.u(previous.t)) * px >= gap,
    });
    if (roomy) kept.push(mark);
  }
  return kept;
};
