import { Codec, Field, Place } from '@manna/url-state';
import { Option, Schema } from 'effect';

import { entries, type Depth } from './records.ts';

/** The views a link can ask for; `auto` is the scroll on a wide screen and the plumb lines on a narrow one. */
export const VIEWS = ['auto', 'scroll', 'plumb', 'chart'] as const;

/** Which sheets the chart view lays out: the 1843 scan, the 1850 redrawing, or both side by side. */
export const SHEETS = ['1843', '1850', 'both'] as const;

/** The depths a record is read at, shallow to deep. */
export const DEPTHS: ReadonlyArray<Depth> = ['line', 'paragraph', 'argument', 'source'];

/** How the chart is drawn: the best the device offers (`auto`), or one mode forced. */
export const DRAWS = ['auto', 'webgpu', 'webgl2', '2d'] as const;
export type Draw = (typeof DRAWS)[number];

const ids = ['', ...entries.map((entry) => entry.id)];

/**
 * The page's place: the view, the record open (`at`) and how deep it is read, the tour's
 * step (0 off the tour, else 1 to its last), a forced drawing mode, and the chart view's sheets. Every key is total:
 * a broken value reads as its default.
 */
export const Chart = Place.make({
  path: '/',
  query: Field.struct({
    view: Field.key(Codec.literals(VIEWS), { default: 'auto', history: 'push' }),
    at: Field.key(Codec.literals(ids), { default: '', history: 'push' }),
    depth: Field.key(Codec.literals(DEPTHS), { default: 'line' }),
    step: Field.key(Codec.Int.check(Schema.isGreaterThanOrEqualTo(0)), { default: 0 }),
    draw: Field.key(Codec.literals(DRAWS), { default: 'auto' }),
    sheet: Field.key(Codec.literals(SHEETS), { default: '1843' }),
  }),
});

export type ChartState = Place.Type<typeof Chart>['query'];

/** The opening: nothing open, no step, the view chosen by the screen. */
export const START: ChartState = {
  view: 'auto',
  at: '',
  depth: 'line',
  step: 0,
  draw: 'auto',
  sheet: '1843',
};

/** The page's state from a query string, with or without its `?`. */
export const parseChart = (search: string): ChartState =>
  Option.match(Place.decode(Chart, `/?${search.replace(/^\?/, '')}`), {
    onNone: () => START,
    onSome: (value) => value.query,
  });

/** The href of a state of the page. */
export const chartHref = (state: ChartState): string =>
  Place.href(Chart, { path: {}, query: state, hash: {} });
