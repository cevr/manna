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
 * what lies within it, and the pioneers do not differ on it; `holds` is each such bearing alone, differed on or not.
 * `inside` is what a bar may stand beside: what is within the one, and what opens after it and comes before, or is
 * at the same time as, something within it. `before` is what a strand means: stated as before or after, so never
 * by an event that holds the other within it; and what comes before an event comes before all within it.
 */
export const braidOrder = (events: ReadonlyArray<ToComeEvent>) => {
  const opening = openingOrder(events);
  const stated = new Map(
    events.map((event) => [
      event.id,
      new Set(
        event.bearings
          .filter((bearing) => relationsOf(bearing).includes('during'))
          .map((bearing) => bearing.event),
      ),
    ]),
  );
  const agreed = (id: string) =>
    [...(stated.get(id) ?? [])].filter((holder) => !opening.differ(id, holder));
  const around = (id: string, seen: ReadonlyArray<string> = []): ReadonlyArray<string> =>
    agreed(id)
      .filter((holder) => !seen.includes(holder))
      .flatMap((holder) => [holder, ...around(holder, [...seen, holder])]);
  const holding = new Map(events.map((event) => [event.id, new Set(around(event.id))]));
  const within = (inner: string, outer: string) => holding.get(inner)?.has(outer) === true;

  const plain = events.map((event) => ({
    ...event,
    bearings: event.bearings.flatMap(readings).filter((each) => each.relation !== 'during'),
  }));
  const apart = openingOrder(plain);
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
            .flatMap((holder) => events.filter((each) => apart.opensFirst(each.id, holder)))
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

  const insides = new Map(
    events.map(({ id: outer }) => {
      const held = events.filter(({ id }) => within(id, outer)).map(({ id }) => id);
      const beside = events
        .map(({ id }) => id)
        .filter((id) => held.length > 0 && !held.includes(id) && opening.opensFirst(outer, id))
        .filter((id) => held.some((each) => before(id, each) || opening.together(id, each)));
      return [outer, new Set([...held, ...beside])];
    }),
  );
  const inside = (inner: string, outer: string) => insides.get(outer)?.has(inner) === true;

  return {
    ...opening,
    within,
    inside,
    holds: (outer: string, inner: string) => stated.get(inner)?.has(outer) === true,
    before,
  };
};
