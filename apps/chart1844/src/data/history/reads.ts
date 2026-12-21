import { Schema } from 'effect';

import type { Reference } from '../lives/schema.ts';

/** What an address gave the day it was asked for: its status, its address after redirects, and its title. */
export const ReadPage = Schema.Struct({
  address: Schema.String,
  status: Schema.Int,
  final: Schema.String,
  title: Schema.String,
  disambiguation: Schema.Boolean,
  read: Schema.String,
});
export type ReadPage = typeof ReadPage.Type;

/** The file scripts/history-refs.ts writes: every address the records of history cite, as it was read. */
export const ReadPages = Schema.fromJsonString(Schema.Array(ReadPage));

/** The address a reference gives at the end of its source. */
export const addressOf = (reference: Reference) =>
  reference.source.slice(Math.max(0, reference.source.indexOf('https://')));
