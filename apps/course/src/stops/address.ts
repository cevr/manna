import { decodeComponent, Place } from '@manna/url-state';
import { Option, Result, Schema } from 'effect';

import { STOP_IDS, type StopId } from '@manna/reckonings/stop-ids';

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
