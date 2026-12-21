import { Schema } from 'effect';

import type { Reference } from '../lives/schema.ts';

/**
 * What an address gave the day it was asked for: its status, its address after redirects, its title, and how it was
 * read. A page that refuses a program (the site answers 403) is opened and read in the browser.
 */
export const ReadPage = Schema.Struct({
  address: Schema.String,
  status: Schema.Int,
  final: Schema.String,
  title: Schema.String,
  disambiguation: Schema.Boolean,
  read: Schema.String,
  by: Schema.Literals(['script', 'browser']),
});
export type ReadPage = typeof ReadPage.Type;

/** The file scripts/history-refs.ts writes: every address the records of history cite, as it was read. */
export const ReadPages = Schema.fromJsonString(Schema.Array(ReadPage));

/** The file kjv.json, as manna gives it: every verse of Daniel and Revelation in order, by its chapter. */
export const Chapters = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Array(Schema.String)),
);

/** The address a reference gives at the end of its source. */
export const addressOf = (reference: Reference) =>
  reference.source.slice(Math.max(0, reference.source.indexOf('https://')));
