import { Array as Arr, Option } from 'effect';

import { drawn } from '@manna/reckonings/drawn';
import type { DrawnRecord, DrawnStep, Hand } from '@manna/reckonings/drawn-types';

export { shortName, wordsFileOf, type Hand } from '@manna/reckonings/drawn-types';

/** How deep a record is read: its line, its paragraph, its whole argument, its source paragraphs. */
export type Depth = 'line' | 'paragraph' | 'argument' | 'source';

/** Any record the page draws: its name, its place and its links. Its words are its body, fetched when it is opened. */
export interface Entry extends Omit<DrawnRecord, 'span' | 'scripture' | 'element'> {
  readonly span: Option.Option<NonNullable<DrawnRecord['span']>>;
  readonly scripture: Option.Option<string>;
  readonly element: Option.Option<NonNullable<DrawnRecord['element']>>;
  readonly group: Option.Option<NonNullable<DrawnRecord['element']>['group']>;
}

/** Every record the page draws: the periods, the witnesses, the chart elements, the events to come and the questions. */
export const entries: ReadonlyArray<Entry> = drawn.records.map((record) => ({
  ...record,
  span: Option.fromUndefinedOr(record.span),
  scripture: Option.fromUndefinedOr(record.scripture),
  element: Option.fromUndefinedOr(record.element),
  group: Option.map(Option.fromUndefinedOr(record.element), (element) => element.group),
}));

/** The steps of the guided path through the reckonings, in order. */
export const steps: ReadonlyArray<DrawnStep> = drawn.steps;

/** The verse written past the rule at 1844. */
export const pastTheRule = drawn.pastTheRule;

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

/** A record by its id. */
export const entryById = (id: string): Option.Option<Entry> =>
  Option.fromUndefinedOr(entries.find((entry) => entry.id === id));

/** The names of the hands, as the legend gives them. */
export const HANDS: Record<Hand, { readonly name: string; readonly note: string }> = {
  miller: {
    name: 'Miller, 1843',
    note: 'reckoned to 1843 by Miller and those who counted with him',
  },
  snow: { name: 'Snow, 1844', note: 'counted in whole years to the autumn of 1844' },
  later: { name: 'After 1844', note: 'first printed after 1844' },
};
