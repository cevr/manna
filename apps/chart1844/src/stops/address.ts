import { Place } from '@manna/url-state';

import { Chart, StopPlace, type ChartState, type StopLink } from '../page/url.ts';

/** The href of a state of the page. */
export const chartHref = (state: ChartState): string =>
  Place.href(Chart, { path: {}, query: state, hash: {} });

/** The address of a stop, or of a section or quotation in it: the fragment on the stop's path. */
export const stopHref = ({ stop, to }: StopLink): string => {
  const page = Place.href(StopPlace, { path: { stop }, query: {}, hash: {} });
  if (to === '') return page;
  return `${page}#${encodeURIComponent(to)}`;
};
