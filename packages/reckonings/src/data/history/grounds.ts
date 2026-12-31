import { Schema } from 'effect';

/** The words of a page that carry a sentence of a context: the address of the reference, or `KJV` and the chapter where the ground is Scripture, and a short span of its text, kept as evidence and never shown or printed as ours. */
export const Ground = Schema.Struct({ page: Schema.String, words: Schema.String });
export type Ground = typeof Ground.Type;

/** One sentence of a context, every span that carries a claim in it, and the digest of the two as they stood when they were last read against each other. */
export const Grounded = Schema.Struct({
  says: Schema.String,
  grounds: Schema.Array(Ground).check(Schema.isMinLength(1)),
  digest: Schema.String,
});
export type Grounded = typeof Grounded.Type;

/** The digest of a sentence and its spans. `scripts/history-refs.ts --read` alone writes it, for a record whose sentences were read again. */
export const digestOf = ({ says, grounds }: Omit<Grounded, 'digest'>): string =>
  new Bun.CryptoHasher('sha256')
    .update([says, ...grounds.flatMap(({ page, words }) => [page, words])].join('\n'))
    .digest('hex')
    .slice(0, 16);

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

/**
 * The file years.json, which scripts/history-refs.ts alone writes: by the record's id, every year a context of the
 * record has ever given that stands on one of its present pages.
 */
export const YearsFile = Schema.fromJsonString(
  Schema.Record(Schema.String, Schema.Array(Schema.String)),
);
