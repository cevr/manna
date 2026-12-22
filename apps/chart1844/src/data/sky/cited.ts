import { Option } from 'effect';

import type { Quote as Cited, Scripture } from '../../schema.ts';
import { claims } from './claims.ts';
import { differences } from './differences.ts';
import { observations } from './observations.ts';
import { regnals } from './regnals.ts';
import { rules } from './rules.ts';
import type { Quote, Reprint } from './schema.ts';

/** The words that introduce a writer in a reprint, and those that name him where they do not. */
const introductions = (step: Reprint): ReadonlyArray<Cited> => [
  { work: step.work, ref: step.ref, by: step.by, text: step.how },
  ...Option.toArray(Option.fromUndefinedOr(step.names)).map((names) => ({
    work: step.work,
    ref: names.ref,
    by: step.by,
    text: names.text,
  })),
];

/** Every quotation the sky cites, with the record it stands in. */
export const spoken: ReadonlyArray<readonly [id: string, quote: Quote]> = [
  ...[...claims, ...observations, ...regnals, ...rules].flatMap((record) =>
    record.quotes.map((quote) => [record.id, quote] as const),
  ),
  ...differences.flatMap((record) => record.answers.map((quote) => [record.id, quote] as const)),
];

/** Every paragraph the sky's records cite: their quotations, and the words that introduce each writer another reprints. */
export const skyQuotes: ReadonlyArray<Cited> = spoken.flatMap(([, quote]) => [
  { work: quote.work, ref: quote.ref, by: quote.by, text: quote.text },
  ...(quote.quotedIn ?? []).flatMap(introductions),
]);

/** Every verse they cite. */
export const skyScriptures: ReadonlyArray<Scripture> = [
  ...claims.flatMap((claim) => claim.scriptures ?? []),
  ...observations.flatMap((observation) => observation.scriptures),
  ...regnals.flatMap((regnal) => regnal.scriptures),
];
