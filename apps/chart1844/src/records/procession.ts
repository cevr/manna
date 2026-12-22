import { Option } from 'effect';

import { questions, toCome } from '../data/index.ts';
import { openingOrder, relationsOf } from '../data/to-come/order.ts';
import type { Bearing } from '../schema.ts';

/** Events read one after another. */
type Chain = ReadonlyArray<string>;

/** A step of a lane: one chain, or a marked group of chains with no agreed order between them. */
export type Step = ReadonlyArray<Chain>;

/** Two events the page has one after the other in reading, the first above. */
type Pair = readonly [string, string];

/**
 * A row of the procession: one event, or lanes side by side where the sources state no one order
 * between them. A lane is a run of steps, each after the one above it. Read lane by lane, the ids
 * keep the data's order.
 */
export interface Row {
  readonly ids: ReadonlyArray<string>;
  readonly lanes: ReadonlyArray<ReadonlyArray<string>>;
  readonly steps: ReadonlyArray<ReadonlyArray<Step>>;
  readonly unordered: boolean;
}

/** A phase of the events to come, named by the event that opens it, and its rows in order. */
export interface Phase {
  readonly name: string;
  readonly rows: ReadonlyArray<Row>;
}

const rowOf = (...steps: ReadonlyArray<ReadonlyArray<Step>>): Row => {
  const lanes = steps.map((lane) => lane.flat(2));
  return { ids: lanes.flat(), lanes, steps, unordered: lanes.length > 1 };
};

const alone = (id: string): Row => rowOf([[[id]]]);

/** The events to come as a procession: an order, not a timeline, in phases, one above another only where a pioneer states it. */
export const procession: ReadonlyArray<Phase> = [
  {
    name: 'Before probation closes',
    rows: [
      alone('investigative-judgment'),
      rowOf(
        [[['image-to-the-beast'], ['sunday-law'], ['sealing']], [['satan-personates-christ']]],
        [
          [['shaking', 'loud-cry'], ['king-of-the-north']],
          [['close-of-probation'], ['michael-stands-up']],
        ],
      ),
    ],
  },
  {
    name: 'The time of trouble and the plagues',
    rows: [
      alone('time-of-trouble'),
      alone('seven-last-plagues'),
      rowOf([[['death-decree', 'jacobs-trouble']]], [[['sixth-plague']]]),
      alone('voice-of-god'),
    ],
  },
  {
    name: 'The advent',
    rows: [alone('special-resurrection'), alone('second-advent'), alone('first-resurrection')],
  },
  {
    name: 'The thousand years',
    rows: [alone('earth-desolate'), rowOf([[['satan-bound']]], [[['millennial-judgment']]])],
  },
  {
    name: 'The end of sin and the earth made new',
    rows: [
      rowOf([[['second-resurrection']]], [[['holy-city-descends']]]),
      alone('last-assault'),
      alone('great-white-throne'),
      alone('fire-destroys-wicked'),
      alone('earth-made-new'),
    ],
  },
];

const order = openingOrder(toCome);

/** Whether the pioneers place two events differently against each other. */
export const isDiffering = (a: string, b: string): boolean => order.differ(a, b);

const pairsAcross = (groups: ReadonlyArray<ReadonlyArray<string>>): ReadonlyArray<Pair> =>
  groups.flatMap((above, index) =>
    above.flatMap((a) =>
      groups
        .slice(index + 1)
        .flat()
        .map((b): Pair => [a, b]),
    ),
  );

/** The pairs a row draws one above the other: within a chain, and from step to step of a lane. */
export const drawnIn = (row: Row): ReadonlyArray<Pair> =>
  row.steps.flatMap((lane) => [
    ...pairsAcross(lane.map((step) => step.flat())),
    ...lane.flat().flatMap((chain) => pairsAcross(chain.map((id) => [id]))),
  ]);

const rows = procession.flatMap((phase) => phase.rows);

/** The pairs drawn one above the other, row above row, that no bearing sets in that order. */
const unstatedAcross = pairsAcross(rows.map((row) => row.ids)).filter(
  ([a, b]) => !order.opensFirst(a, b),
);

const titleOf = (id: string) => toCome.find((event) => event.id === id)?.title ?? id;

/** What a row's place does not say: the events drawn below it that no pioneer sets after it, and the pairs in it the pioneers place differently. */
export const notesOf = (row: Row): ReadonlyArray<string> => [
  ...row.ids.flatMap((id) => {
    const below = unstatedAcross.filter(([a]) => a === id).map(([, b]) => b);
    const unstated = below.filter((b) => !order.together(id, b)).map(titleOf);
    const beside = below.filter((b) => order.together(id, b)).map(titleOf);
    return [
      ...beside.map((title) => `${titleOf(id)}: at the same time as ${title}.`),
      ...unstated
        .slice(0, 1)
        .map(() => `${titleOf(id)}: no order is stated to ${unstated.join('; ')}.`),
    ];
  }),
  ...drawnIn(row)
    .filter(([a, b]) => order.differ(a, b))
    .map(([a, b]) => `${titleOf(a)}, and ${titleOf(b)}: the pioneers differ on the order.`),
];

/** How groups of events side by side stand to each other: at the same time, where a pioneer states it of every pair, or in no one stated order. */
export const besideName = (groups: ReadonlyArray<Chain>): string => {
  if (pairsAcross(groups).every(([a, b]) => order.together(a, b))) return 'at the same time';
  return 'side by side, in no one stated order';
};

/** How a bearing's relation is told: both, where its words can be read two ways. */
export const relationSaid = (bearing: Bearing): string => relationsOf(bearing).join(', or ');

/** What the pioneers place differently against an event, whichever of the two records it, with the other event's title. */
export const differencesOf = (
  id: string,
): ReadonlyArray<{ readonly title: string; readonly note: string }> =>
  toCome.flatMap((event) =>
    (event.differs ?? [])
      .filter((difference) => event.id === id || difference.event === id)
      .map((difference) => ({
        title: titleOf([difference.event, event.id].find((other) => other !== id) ?? event.id),
        note: difference.note,
      })),
  );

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
