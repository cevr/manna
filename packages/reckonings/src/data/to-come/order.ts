import { Option } from 'effect';

import type { Bearing, Relation, ToComeEvent } from '../../schema.ts';

/** Every relation a bearing's words can be read to give: its own, and the other where they are read two ways. */
export const relationsOf = (bearing: Bearing): ReadonlyArray<Relation> => [
  bearing.relation,
  ...Option.toArray(Option.fromUndefinedOr(bearing.alsoRead)).map((other) => other.relation),
];

/** How one bearing sets a pair of events: which of the two it has open first, that both go together, that one lies within the other, or that no order is stated. */
type Side =
  | { readonly kind: 'before' | 'within'; readonly first: string }
  | { readonly kind: 'together' | 'unstated' };

/** A bearing on a pair, named the same from either event. */
interface Stated {
  readonly pair: string;
  readonly events: readonly [string, string];
  readonly side: Side;
}

const pairOf = (a: string, b: string) => [a, b].toSorted().join(' ');

const statedIn = (events: ReadonlyArray<ToComeEvent>): ReadonlyArray<Stated> =>
  events.flatMap((event) =>
    event.bearings.flatMap((bearing): ReadonlyArray<Stated> => {
      const pair = pairOf(event.id, bearing.event);
      const of = (side: Side): ReadonlyArray<Stated> => [
        { pair, events: [event.id, bearing.event], side },
      ];
      return relationsOf(bearing).flatMap((relation) => {
        switch (relation) {
          case 'before':
            return of({ kind: 'before', first: event.id });
          case 'after':
            return of({ kind: 'before', first: bearing.event });
          case 'during':
            return of({ kind: 'within', first: bearing.event });
          case 'at the same time':
            return of({ kind: 'together' });
          case 'order not stated':
            return of({ kind: 'unstated' });
        }
      });
    }),
  );

const nameOf = (side: Side) => {
  if (side.kind === 'before' || side.kind === 'within') return `${side.kind} ${side.first}`;
  return side.kind;
};

/** Whether a side has `first` open before the other, or hold it. */
const opens = (side: Side, first: string) =>
  (side.kind === 'before' || side.kind === 'within') && side.first === first;

/**
 * What the bearings state of the order the events open in. An event before another, or that holds another within it,
 * opens first, and so does all that opens before it. A pair with bearings of its own is read from those alone.
 */
export const openingOrder = (events: ReadonlyArray<ToComeEvent>) => {
  const sides = new Map<string, ReadonlyArray<Side>>();
  const stated = statedIn(events);
  for (const { pair, side } of stated) sides.set(pair, [...(sides.get(pair) ?? []), side]);

  /** Whether the pair's own bearings all let `first` open no later than the other, and one has it open before. */
  const leads = (pair: string, first: string) => {
    const own = sides.get(pair) ?? [];
    return (
      own.some((side) => opens(side, first)) &&
      own.every((side) => side.kind === 'together' || opens(side, first))
    );
  };

  const next = new Map<string, Set<string>>();
  for (const {
    pair,
    events: [a, b],
  } of stated) {
    for (const [from, to] of [
      [a, b],
      [b, a],
    ] as const) {
      if (leads(pair, from)) next.set(from, (next.get(from) ?? new Set<string>()).add(to));
    }
  }
  const reached = new Map<string, ReadonlySet<string>>();

  /** Whether the pioneers place the two differently against each other. */
  const differ = (a: string, b: string) =>
    new Set((sides.get(pairOf(a, b)) ?? []).map(nameOf)).size > 1;

  /** All that opens after `start` by way of `id`, with nothing read through an event the pioneers place differently against `start`. */
  const reach = (start: string, id: string, seen: Set<string>): ReadonlySet<string> => {
    for (const then of next.get(id) ?? []) {
      if (seen.has(then)) continue;
      if (differ(start, then) && !leads(pairOf(start, then), start)) continue;
      seen.add(then);
      reach(start, then, seen);
    }
    return seen;
  };
  for (const event of events) reached.set(event.id, reach(event.id, event.id, new Set()));

  /** Whether the bearings state that `first` opens before `then`. */
  const opensFirst = (first: string, then: string) => {
    const own = sides.get(pairOf(first, then));
    if (own) return own.every((side) => opens(side, first));
    return Boolean(reached.get(first)?.has(then)) && !reached.get(then)?.has(first);
  };

  /** Whether every bearing on the pair sets the two at the same time. */
  const together = (a: string, b: string) => {
    const own = sides.get(pairOf(a, b)) ?? [];
    return own.length > 0 && own.every((side) => side.kind === 'together');
  };

  return { differ, opensFirst, together };
};
