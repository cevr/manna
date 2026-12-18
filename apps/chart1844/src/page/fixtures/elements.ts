import { Array as Arr, Option } from 'effect';

import { periods } from '../../data/index.ts';
import type { Period } from '../../schema.ts';
import type { ChartElement, ElementGroup } from '../elements.ts';

/** A period of the data by its id; the fixtures only borrow what the data already holds. */
const borrowed = (id: string): Period =>
  Option.getOrThrow(Arr.findFirst(periods, (period) => period.id === id));

/**
 * A DRAFT placeholder of the chart-element shape, made only from a period of the data (its
 * verses, years, quotes and depth), until the charts' own records replace it.
 */
const draft = (
  id: string,
  group: ElementGroup,
  title: string,
  from: string,
  spanned: boolean,
): ChartElement => {
  const period = borrowed(from);
  const year = (moment: Period['start']) => ({ year: moment.year, era: moment.era });
  const element: ChartElement = {
    id,
    charts: ['1843'],
    group,
    title: `${title} (draft)`,
    scriptures: period.scriptures,
    symbol: 'draft placeholder',
    position: 'draft placeholder',
    quotes: period.quotes,
    depth: period.depth,
  };
  if (!spanned) return element;
  return { ...element, span: { start: year(period.start), end: year(period.end) } };
};

/** Draft placeholders, one or two per band, until the charts' records land. */
export const draftElements: ReadonlyArray<ChartElement> = [
  draft('draft-empire-pagan-rome', 'empires', 'Pagan Rome', 'rome-666', true),
  draft('draft-beast-papal-rome', 'beasts', 'The 1260 years', '1260', true),
  draft('draft-trumpet-5', 'trumpets', 'The fifth trumpet', 'fifth-trumpet', true),
  draft('draft-trumpet-6', 'trumpets', 'The sixth trumpet', 'sixth-trumpet', true),
  draft('draft-woe-1', 'woes', 'The first woe', 'fifth-trumpet', true),
  draft('draft-woe-2', 'woes', 'The second woe', 'sixth-trumpet', true),
  draft('draft-sanctuary', 'sanctuary', 'The sanctuary cleansed', '2300-snow', false),
];
