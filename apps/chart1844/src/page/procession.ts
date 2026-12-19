import { Array as Arr, Option } from 'effect';

import { questions, toCome } from '../data/index.ts';

/**
 * A row of the procession: one event, or, where the sources state no order between two events,
 * lanes side by side: the first event alone, beside the events that follow it in the data's order
 * up to its partner. Read lane by lane, the ids keep the data's order.
 */
export interface Row {
  readonly ids: ReadonlyArray<string>;
  readonly lanes: ReadonlyArray<ReadonlyArray<string>>;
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

const orderOf = (id: string) => toCome.find((event) => event.id === id)?.order ?? 0;

/** The partner after an event that the sources set with no order to it, if any. */
const partnerAfter = (id: string): Option.Option<string> =>
  Arr.head(
    toCome
      .flatMap((event) =>
        event.bearings
          .filter((bearing) => bearing.relation === 'order not stated')
          .flatMap((bearing) => [
            [event.id, bearing.event] as const,
            [bearing.event, event.id] as const,
          ]),
      )
      .filter(([a, b]) => a === id && orderOf(b) > orderOf(id))
      .map(([, b]) => b),
  );

const rowsOf = (events: typeof toCome): ReadonlyArray<Row> => {
  const rows: Row[] = [];
  let next = 0;
  for (const [index, event] of events.entries()) {
    if (index < next) continue;
    const reach = Option.match(partnerAfter(event.id), {
      onNone: () => index,
      onSome: (partner) => events.findIndex((each) => each.id === partner),
    });
    const lanes = [[event.id], events.slice(index + 1, reach + 1).map((each) => each.id)].filter(
      (lane) => lane.length > 0,
    );
    rows.push({ ids: lanes.flat(), lanes, unordered: lanes.length > 1 });
    next = Math.max(index, reach) + 1;
  }
  return rows;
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
