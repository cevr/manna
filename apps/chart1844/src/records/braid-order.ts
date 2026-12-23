import { openingOrder, relationsOf } from '../data/to-come/order.ts';
import type { Bearing, ToComeEvent } from '../schema.ts';

/** A bearing as one for each relation its words can be read to give. */
const readings = (bearing: Bearing): ReadonlyArray<Bearing> =>
  relationsOf(bearing).map((relation) => {
    const { alsoRead: _, ...own } = bearing;
    return { ...own, relation };
  });

/**
 * What the braid takes from the bearings. `opening` is the order the events open in, which places
 * them from left to right. `within` is whether a bearing has the one lie within the other, or within
 * what lies within it. `before` is what a strand means: stated as before or after, so never
 * by an event that holds the other within it; and what comes before an event comes before all within it.
 */
export const braidOrder = (events: ReadonlyArray<ToComeEvent>) => {
  const opening = openingOrder(events);
  const holders = new Map(
    events.map((event) => [
      event.id,
      new Set(
        event.bearings
          .filter((bearing) => relationsOf(bearing).includes('during'))
          .map((bearing) => bearing.event),
      ),
    ]),
  );
  const around = (id: string, seen: ReadonlyArray<string> = []): ReadonlyArray<string> =>
    [...(holders.get(id) ?? [])]
      .filter((holder) => !seen.includes(holder))
      .flatMap((holder) => [holder, ...around(holder, [...seen, holder])]);
  const holding = new Map(events.map((event) => [event.id, new Set(around(event.id))]));
  const within = (inner: string, outer: string) => holding.get(inner)?.has(outer) === true;

  const plain = events.map((event) => ({
    ...event,
    bearings: event.bearings.flatMap(readings).filter((each) => each.relation !== 'during'),
  }));
  const stated = openingOrder(plain);
  const bears = (a: ToComeEvent, b: ToComeEvent) =>
    a.bearings.some((bearing) => bearing.event === b.id) ||
    b.bearings.some((bearing) => bearing.event === a.id);
  const strict = openingOrder(
    plain.map((event) => {
      const inherited = events
        .find((each) => each.id === event.id)
        ?.bearings.filter((bearing) => relationsOf(bearing).includes('during'))
        .flatMap((bearing) =>
          [bearing.event, ...around(bearing.event)]
            .filter((holder) => !opening.differ(event.id, holder))
            .flatMap((holder) => events.filter((each) => stated.opensFirst(each.id, holder)))
            .filter((each) => each.id !== event.id && !bears(each, event))
            .filter((each) => !within(each.id, event.id) && !within(event.id, each.id))
            .flatMap((each) =>
              readings(bearing)
                .slice(0, 1)
                .map((own) => ({ ...own, relation: 'after' as const, event: each.id })),
            ),
        );
      return { ...event, bearings: [...event.bearings, ...(inherited ?? [])] };
    }),
  );
  const before = (first: string, then: string) =>
    !within(first, then) &&
    !within(then, first) &&
    !opening.differ(first, then) &&
    strict.opensFirst(first, then);

  return {
    ...opening,
    within,
    holds: (outer: string, inner: string) => holders.get(inner)?.has(outer) === true,
    before,
  };
};
