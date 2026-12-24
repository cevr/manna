import { Codec, decodeComponent, Field, Place } from '@manna/url-state';
import { Option, Result, Schema } from 'effect';

import { STOP_IDS, type StopId } from '../data/stops/ids.ts';
import { entries, type Depth } from './records.ts';
import { STATION_IDS } from './story.ts';

/** The views a link can ask for; `auto` is the story when nothing else is asked, else the years across. */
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
 * step (0 off the tour, else 1 to its last), a forced drawing mode, the chart view's sheets, and the story's
 * station (`chapter`: the title when empty, a chapter, or the events to come). Every key is total:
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
    chapter: Field.key(Codec.literals(STATION_IDS), { default: '', history: 'push' }),
  }),
});

export type ChartState = Place.Type<typeof Chart>['query'];

/** The opening: the story at its title, nothing open, no step. */
export const START: ChartState = {
  view: 'auto',
  at: '',
  depth: 'line',
  step: 0,
  draw: 'auto',
  sheet: '1843',
  chapter: '',
};

/** Whether a state of the page is the story: nothing else asked, no view, record or tour step. */
export const opensStory = (state: Pick<ChartState, 'view' | 'at' | 'step'>): boolean =>
  state.view === 'auto' && state.at === '' && state.step === 0;

/** The page's state from a query string, with or without its `?`. */
export const parseChart = (search: string): ChartState =>
  Option.match(Place.decode(Chart, `/?${search.replace(/^\?/, '')}`), {
    onNone: () => START,
    onSome: (value) => value.query,
  });

/** The href of a state of the page. */
export const chartHref = (state: ChartState): string =>
  Place.href(Chart, { path: {}, query: state, hash: {} });

/** The place of a stop of the tour: a path of its own, so each can be a page of its own when shared. */
export const StopPlace = Place.make({
  path: '/stops/:stop',
  params: { stop: Schema.Literals(STOP_IDS) },
});

/** A stop, and the section or quotation in it that a link ends in: its head when empty. */
export interface StopLink {
  readonly stop: StopId;
  readonly to: string;
}

const fragmentOf = (href: string): string => {
  const at = href.indexOf('#');
  if (at === -1) return '';
  return Result.merge(decodeComponent(href.slice(at + 1)));
};

/** A stop's address without the slash a server or a hand may leave at its end. */
const unslashed = (href: string): string => href.replace(/^(\/stops\/[^/?#]+)\/(?=[?#]|$)/, '$1');

/** The stop an address opens, none for any other page or a stop the tour does not have. */
export const stopAt = (href: string): Option.Option<StopLink> =>
  Option.map(Place.decode(StopPlace, unslashed(href)), ({ path }) => ({
    stop: path.stop,
    to: fragmentOf(href),
  }));

/** The address of a stop, or of a section or quotation in it: the fragment on the stop's path. */
export const stopHref = ({ stop, to }: StopLink): string => {
  const page = Place.href(StopPlace, { path: { stop }, query: {}, hash: {} });
  if (to === '') return page;
  return `${page}#${encodeURIComponent(to)}`;
};
