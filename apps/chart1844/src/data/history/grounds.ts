import { Schema } from 'effect';

/** The words of a page that carry a sentence of a context: the address of the reference and a short span of its text, kept as evidence and never shown or printed as ours. */
export const Ground = Schema.Struct({ page: Schema.String, words: Schema.String });
export type Ground = typeof Ground.Type;

/** One sentence of a context and every span that carries a claim in it. */
export const Grounded = Schema.Struct({
  says: Schema.String,
  grounds: Schema.Array(Ground).check(Schema.isMinLength(1)),
});
export type Grounded = typeof Grounded.Type;

/** The file grounds.json: the sentences of every record's context in order, by the record's id. */
export const GroundsFile = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Array(Grounded).check(Schema.isMinLength(1))),
);

/**
 * The file pages.json, which scripts/history-refs.ts alone writes: by address, the passages of the page's own text
 * in which the script found the spans of grounds.json. The whole text stays out of the repository.
 */
export const PagesFile = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Array(Schema.String)),
);
