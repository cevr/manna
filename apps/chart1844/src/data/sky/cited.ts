import type { Quote, Scripture } from '../../schema.ts';
import { claims } from './claims.ts';
import { differences } from './differences.ts';
import { observations } from './observations.ts';
import { regnals } from './regnals.ts';

/** Every quotation the sky's claims, observations, regnal records and differences cite. */
export const skyQuotes: ReadonlyArray<Quote> = [
  ...claims.flatMap((claim) => claim.quotes),
  ...observations.flatMap((observation) => observation.quotes),
  ...regnals.flatMap((regnal) => regnal.quotes),
  ...differences.flatMap((difference) => difference.answers),
];

/** Every verse they cite. */
export const skyScriptures: ReadonlyArray<Scripture> = [
  ...claims.flatMap((claim) => claim.scriptures ?? []),
  ...observations.flatMap((observation) => observation.scriptures),
  ...regnals.flatMap((regnal) => regnal.scriptures),
];
