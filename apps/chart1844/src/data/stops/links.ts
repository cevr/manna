import { Array as Arr, Schema, type Option } from 'effect';

import { WORDS_QUOTED, type StopId } from './ids.ts';
import first from './links/first.json' with { type: 'json' };
import long from './links/long.json' with { type: 'json' };
import middle from './links/middle.json' with { type: 'json' };
import last from './links/to-come.json' with { type: 'json' };
import { quotationsOf } from './read.ts';
import type { Stop } from './stop.ts';

/**
 * What a stop's links have ended in, for good: every section and quotation id ever shipped, and for
 * one that has left the stop, the one that took its place. The list only grows.
 */
const Shipped = Schema.Struct({
  stop: Schema.String,
  ids: Schema.Array(Schema.String),
  moved: Schema.Array(Schema.Struct({ from: Schema.String, to: Schema.String })),
});
export type Shipped = typeof Shipped.Type;

/** Every stop's shipped ids, from the file of each group. */
export const shipped: ReadonlyArray<Shipped> = Schema.decodeSync(Schema.Array(Shipped))([
  ...first,
  ...middle,
  ...long,
  ...last,
]);

/** The shipped ids of the stop `id`: none for a stop not shipped yet. */
export const shippedOf = (id: StopId): Option.Option<Shipped> =>
  Arr.findFirst(shipped, ({ stop }) => stop === id);

/** The quotations a stop shows, in reading order, each once: a quotation's number is its place here. */
export const numbered = (stop: Stop): ReadonlyArray<string> =>
  Arr.dedupe(stop.sections.flatMap((section) => section.blocks.flatMap(quotationsOf)));

/** What a link into a stop can end in: its sections, the list of its quotations, and each quotation. */
export const targetsOf = (stop: Stop): ReadonlyArray<string> => [
  ...stop.sections.map((section) => section.id),
  WORDS_QUOTED,
  ...numbered(stop),
];
