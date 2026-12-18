import { Array as Arr, Option } from 'effect';

import { questions, toCome } from '../data/index.ts';

/** A row of the procession: one event, or events the sources set with no order between them, side by side. */
export interface Row {
  readonly ids: ReadonlyArray<string>;
  readonly unordered: boolean;
}

/** A phase of the events to come, named by the event that opens it, and its rows in order. */
export interface Phase {
  readonly name: string;
  readonly rows: ReadonlyArray<Row>;
}

/** The phases, each from the event that opens it. */
const PHASES: ReadonlyArray<{ readonly name: string; readonly opens: string }> = [
  { name: 'Before probation closes', opens: 'investigative-judgment' },
  { name: 'The time of trouble and the plagues', opens: 'time-of-trouble' },
  { name: 'The advent', opens: 'special-resurrection' },
  { name: 'The thousand years', opens: 'earth-desolate' },
  { name: 'The end of sin and the earth made new', opens: 'second-resurrection' },
];

/** Each event joined to the latest event it has no stated order with, itself if none. */
const joined = (): ReadonlyMap<string, string> => {
  const orderOf = (id: string) => toCome.find((event) => event.id === id)?.order ?? 0;
  const pairs = toCome.flatMap((event) =>
    event.bearings
      .filter((bearing) => bearing.relation === 'order not stated')
      .map((bearing) => [event.id, bearing.event] as const),
  );
  return new Map(
    toCome.map((event) => {
      const partners = pairs.flatMap(([a, b]) => {
        if (a === event.id) return [b];
        if (b === event.id) return [a];
        return [];
      });
      const latest = [event.id, ...partners].toSorted((a, b) => orderOf(b) - orderOf(a))[0];
      return [event.id, latest ?? event.id] as const;
    }),
  );
};

const rowsOf = (events: typeof toCome): ReadonlyArray<Row> => {
  const anchor = joined();
  return events
    .filter((event) => anchor.get(event.id) === event.id)
    .map((event) => {
      const ids = toCome.filter((each) => anchor.get(each.id) === event.id).map((each) => each.id);
      return { ids, unordered: ids.length > 1 };
    });
};

/** The events to come as a procession: an order, not a timeline, in phases, and side by side where no order is stated. */
export const procession: ReadonlyArray<Phase> = PHASES.map((phase, index) => {
  const from = toCome.findIndex((event) => event.id === phase.opens);
  const to = Option.match(Arr.get(PHASES, index + 1), {
    onNone: () => toCome.length,
    onSome: (next) => toCome.findIndex((event) => event.id === next.opens),
  });
  return { name: phase.name, rows: rowsOf(toCome.slice(from, to)) };
});

/** Where each question the owner put is asked: from the plagues, and from the advent. */
const ASKED = new Map<string, ReadonlyArray<string>>([
  ['seven-last-plagues', ['plagues-length']],
  ['second-advent', ['tabernacles-antitype', 'day-reckoned']],
]);

/** The questions asked from an event's station, each a record of the data. */
export const questionsAt = (event: string): ReadonlyArray<string> =>
  Option.getOrElse(Option.fromUndefinedOr(ASKED.get(event)), () => []).filter((id) =>
    questions.some((question) => question.id === id),
  );
