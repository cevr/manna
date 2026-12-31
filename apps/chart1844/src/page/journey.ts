import { Array as Arr, Option } from 'effect';

import type { DrawnStep } from '@manna/reckonings/drawn-types';
import { entries, entryById, steps as tour } from './records.ts';
import { CREATION, END, instant, scale, yearLabel } from '@manna/reckonings/time';

/** The station past the rule, where the axis ends and the events to come stand in their order. */
export const TO_COME = 'to-come' as const;

/** What a station of the journey is: the whole span, the start of periods and kingdoms, a step of the reckoning, or the events to come. */
export type StationKind = 'whole' | 'begins' | 'step' | typeof TO_COME;

/** The stretch of years the camera frames. */
export interface Span {
  readonly from: number;
  readonly to: number;
}

/**
 * A stop on the scroll through time: the year it stands at (`t`), the records it
 * announces or lights, where the camera looks, and where it lies on the scroll (`at`, in
 * screens) and how long it holds there (`hold`).
 */
export interface Station {
  readonly id: string;
  readonly kind: StationKind;
  readonly t: number;
  readonly ids: ReadonlyArray<string>;
  readonly step: Option.Option<DrawnStep>;
  readonly frame: Span;
  readonly highlight: ReadonlyArray<string>;
  readonly at: number;
  readonly hold: number;
}

const axis = scale();

const startOf = (id: string) =>
  Option.getOrThrow(Option.flatMap(entryById(id), (entry) => entry.span)).start;
const endOf = (id: string) =>
  Option.getOrThrow(Option.flatMap(entryById(id), (entry) => entry.span)).end;
const year = (of: number, era: 'BC' | 'AD', date = '01-01') => instant({ year: of, era, date });

/** Where each step of the reckoning belongs in time: its sum is performed as the journey passes that year. */
const STEP_AT = new Map<string, () => number>([
  ['frame', () => Math.max(startOf('6000-miller'), startOf('6000-snow'))],
  ['2300', () => startOf('2300-miller')],
  ['weeks', () => endOf('70-weeks-miller')],
  ['2520', () => startOf('2520-miller')],
  ['jubilee', () => startOf('jubilee-miller')],
  ['daniel-12', () => startOf('1335-miller')],
  ['trumpets', () => startOf('fifth-trumpet')],
  ['1843', () => year(1843, 'AD')],
  ['autumn-decree', () => startOf('2300-snow')],
  ['no-year-zero', () => year(1, 'AD')],
  ['types', () => endOf('69-weeks-snow')],
  ['tenth-day', () => year(1844, 'AD', '07-01')],
  ['1844', () => END],
  ['later-hand', () => startOf('2520-miller')],
  ['time-no-longer', () => END],
]);

/** One of two values: the first when `on`, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** How much of the axis (a share of its length) the camera frames when time stands at `u`: the whole at creation, a generation by 1844. */
export const spanAt = (u: number): number =>
  Math.min(1, Math.max(0.009, 1.1 * Math.max(0, 1 - u) ** 1.35));

/** The frame around a year as the journey passes it: a little behind, the most of it ahead. */
export const nowFrame = (t: number): Span => {
  const u = axis.u(t);
  const s = spanAt(u);
  const u0 = Math.min(Math.max(0, u - s * 0.3), 1 - s);
  return { from: axis.t(u0), to: Math.min(END, axis.t(u0 + s)) };
};

const WHOLE: Span = { from: CREATION, to: END };

interface Draft {
  readonly id: string;
  readonly kind: StationKind;
  readonly t: number;
  readonly rank: number;
  readonly ids: ReadonlyArray<string>;
  readonly step: Option.Option<DrawnStep>;
}

const begins: ReadonlyArray<Draft> = Object.values(
  Arr.groupBy(
    entries.flatMap((entry) =>
      Option.match(entry.span, {
        onNone: () => [],
        onSome: (span) => [{ id: entry.id, start: span.start }],
      }),
    ),
    (each) => String(Math.floor(each.start)),
  ),
).map((group) => {
  const sorted = group.toSorted((a, b) => a.start - b.start);
  const t = sorted[0]?.start ?? CREATION;
  return {
    id: `begins-${yearLabel(t).replaceAll(/\W+/g, '-')}`,
    kind: 'begins' as const,
    t,
    rank: 0,
    ids: sorted.map((each) => each.id),
    step: Option.none(),
  };
});

const steps: ReadonlyArray<Draft> = tour.map((step, index) => ({
  id: `step-${step.id}`,
  kind: 'step' as const,
  t: Option.getOrElse(Option.fromUndefinedOr(STEP_AT.get(step.id)), () => () => step.from)(),
  rank: 1 + index / 100,
  ids: step.highlight,
  step: Option.some(step),
}));

const HOLD_STEP = 1.4;
const HOLD_WHOLE = 1;
const HOLD_TO_COME = 1;
const TRAVEL = 6;
const HUSH = 2.4;

const holdOf = (draft: Draft): number => {
  if (draft.kind === 'step') return HOLD_STEP;
  if (draft.kind === 'begins') return Math.min(1.3, 0.75 + 0.12 * (draft.ids.length - 1));
  if (draft.kind === 'whole') return HOLD_WHOLE;
  return HOLD_TO_COME;
};

const frameOf = (draft: Draft): Span => {
  if (draft.kind === 'begins') return nowFrame(draft.t);
  return Option.match(draft.step, {
    onNone: () => WHOLE,
    onSome: (step) => ({ from: step.from, to: Math.min(END, step.to) }),
  });
};

const travelOf = (from: Draft, to: Draft): number => {
  if (Option.exists(to.step, (step) => step.id === '1844')) return HUSH;
  return Math.max(0.3, TRAVEL * Math.abs(axis.u(to.t) - axis.u(from.t)));
};

const drafts: ReadonlyArray<Draft> = [
  { id: 'whole', kind: 'whole', t: CREATION, rank: -1, ids: [], step: Option.none() },
  ...[...begins, ...steps].toSorted((a, b) => a.t - b.t || a.rank - b.rank),
  { id: TO_COME, kind: TO_COME, t: END, rank: 9, ids: [], step: Option.none() },
];

const placed = drafts.reduce<{ readonly at: number; readonly out: ReadonlyArray<Station> }>(
  (acc, draft, index) => {
    const at =
      acc.at +
      Option.match(Arr.get(drafts, index - 1), {
        onNone: () => 0,
        onSome: (previous) => travelOf(previous, draft),
      });
    const hold = holdOf(draft);
    const station: Station = {
      id: draft.id,
      kind: draft.kind,
      t: draft.t,
      ids: draft.ids,
      step: draft.step,
      frame: frameOf(draft),
      highlight: draft.ids,
      at,
      hold,
    };
    return { at: at + hold, out: [...acc.out, station] };
  },
  { at: 0, out: [] },
);

/** A journey: its stations in order, and its length in screens. */
export interface Journey {
  readonly stations: ReadonlyArray<Station>;
  readonly length: number;
}

/** The journey from creation to 1844 and past the rule: its stations, and its length in screens. */
export const journey: Journey = {
  stations: placed.out,
  length: placed.at,
};

const smooth = (k: number) => k * k * (3 - 2 * k);

/** Where a scroll position stands between two stations. */
export interface Place {
  readonly index: number;
  readonly next: number;
  readonly k: number;
}

/**
 * Where a scroll position (`p`, in screens) stands: the station it has reached, the next,
 * and how far the camera has travelled between them (`k`, eased; under reduced motion a step).
 */
export const placeAt = (p: number, reduced = false): Place => {
  const stations = journey.stations;
  const index = Math.max(
    0,
    stations.findLastIndex((station) => station.at <= p),
  );
  return Option.match(Option.all([Arr.get(stations, index), Arr.get(stations, index + 1)]), {
    onNone: (): Place => ({ index, next: index, k: 0 }),
    onSome: ([here, there]): Place => {
      const leave = here.at + here.hold;
      if (p <= leave) return { index, next: index + 1, k: 0 };
      const raw = Math.min(1, (p - leave) / Math.max(1e-9, there.at - leave));
      return { index, next: index + 1, k: choose(reduced, Number(raw >= 0.5), smooth(raw)) };
    },
  });
};

/** The station a scroll position shows: the one held, or the nearer of the two travelled between. */
export const stationAt = (p: number, reduced = false): number => {
  const { index, next, k } = placeAt(p, reduced);
  return choose(k < 0.5, index, next);
};

const stationOf = (index: number): Station =>
  Option.getOrThrow(Arr.get(journey.stations, Math.min(journey.stations.length - 1, index)));

/** The frame the camera holds at a scroll position: along the axis evenly, its span by ratio. */
export const frameAt = (p: number, reduced = false): Span => {
  const { index, next, k } = placeAt(p, reduced);
  const a = stationOf(index).frame;
  const b = stationOf(next).frame;
  if (k <= 0) return a;
  if (k >= 1) return b;
  const a0 = axis.u(a.from);
  const as = axis.u(a.to) - a0;
  const b0 = axis.u(b.from);
  const bs = axis.u(b.to) - b0;
  const s = as * (bs / as) ** k;
  const u0 = Math.min(Math.max(0, a0 + (b0 - a0) * k), 1 - s);
  return { from: axis.t(u0), to: Math.min(END, axis.t(u0 + s)) };
};

/** The year time has reached at a scroll position. */
export const nowAt = (p: number, reduced = false): number => {
  const { index, next, k } = placeAt(p, reduced);
  const a = stationOf(index).t;
  const b = stationOf(next).t;
  return axis.t(axis.u(a) + (axis.u(b) - axis.u(a)) * k);
};

/** The year as the readout names it, with its era and never a year zero. */
export const readout = (t: number): string => yearLabel(Math.min(t, END));

/** The kingdom of the charts the year lies in: the narrowest empire or beast whose span holds it. */
export const eraAt = (t: number): Option.Option<string> =>
  Option.map(
    Arr.head(
      entries
        .filter((entry) =>
          Option.exists(entry.group, (group) => group === 'empires' || group === 'beasts'),
        )
        .flatMap((entry) =>
          Option.match(entry.span, {
            onNone: () => [],
            onSome: (span) =>
              [{ title: entry.title, long: span.end - span.start }].filter(
                () => span.start <= t && t < span.end,
              ),
          }),
        )
        .toSorted((a, b) => a.long - b.long),
    ),
    (found) => found.title,
  );
