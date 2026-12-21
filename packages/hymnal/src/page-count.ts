/**
 * The count the printed page gives a word at one place: how many syllables
 * the engraving sings it in there (heav-en in two, heaven under one note,
 * Is-rael in two, Is-ra-el in three). The text alone cannot say it for a word
 * sung both ways; the page's hyphens do, so each record is read off the
 * engraving it names. The compile lays the word in exactly that many
 * syllables, and refuses a record whose place is not in the text or whose
 * count the word cannot be cut into.
 */
import { Effect, Schema } from 'effect';

import * as Syllables from './syllables.js';

/** One place the page was read: hymn, part (a stanza from 1, or the refrain), line from 1, the word as the text prints it (and which of its places, when the line has it twice), its count there, the engraving. */
export const PageCount = Schema.Struct({
  hymn: Schema.Int,
  part: Schema.Union([Schema.Int, Schema.Literal('refrain')]),
  line: Schema.Int,
  word: Schema.String,
  /** Which of the word's places in the line, from 1: given only when the line has the word more than once. */
  nth: Schema.optional(Schema.Int),
  count: Schema.Int,
  page: Schema.String,
});
export type PageCount = typeof PageCount.Type;

/** The page counts file: how it was read, then its records. */
export const PageCounts = Schema.fromJsonString(
  Schema.Struct({ print: Schema.String, places: Schema.Array(PageCount) }),
);

/** Why a record is refused. */
export const PageCountReason = Schema.Literals([
  'no such part',
  'no such line',
  'the word is not in the line',
  'the word is in the line more than once',
  'the line has the word fewer times',
  'a count the word cannot be cut into',
]);

/** A record the text cannot hold. */
export class PageCountError extends Schema.TaggedError<PageCountError>()('PageCountError', {
  hymn: Schema.Int,
  part: Schema.Union([Schema.Int, Schema.Literal('refrain')]),
  line: Schema.Int,
  word: Schema.String,
  reason: PageCountReason,
}) {}

/** A word's letters, as a record and a line are matched. */
const letters = (word: string) => word.toLowerCase().replace(/[^\p{L}]/gu, '');

/**
 * Each record's place in its part: the line's index and the word's index
 * among the line's words (`words` cuts a line as the aligner does), keyed
 * `line:word`, with its count; a record the text cannot hold fails.
 */
export const placesOf = (
  records: ReadonlyArray<PageCount>,
  parts: {
    readonly stanzas: ReadonlyArray<ReadonlyArray<string>>;
    readonly refrain?: ReadonlyArray<string> | undefined;
  },
  words: (line: string) => readonly string[],
): Effect.Effect<ReadonlyArray<PageCount & { readonly at: string }>, PageCountError> =>
  Effect.forEach(records, (record) => {
    const refuse = (reason: typeof PageCountReason.Type) =>
      Effect.fail(PageCountError.make({ ...record, reason }));
    const lines = record.part === 'refrain' ? parts.refrain : parts.stanzas[record.part - 1];
    if (lines === undefined) return refuse('no such part');
    const line = lines[record.line - 1];
    if (line === undefined) return refuse('no such line');
    const all = words(line);
    const at = all.flatMap((word, w) => (letters(word) === letters(record.word) ? [w] : []));
    if (at.length === 0) return refuse('the word is not in the line');
    if (at.length > 1 && record.nth === undefined)
      return refuse('the word is in the line more than once');
    const w = at[(record.nth ?? 1) - 1];
    if (w === undefined) return refuse('the line has the word fewer times');
    const word = all[w] ?? record.word;
    if (record.count < 1 || Syllables.split(word, record.count).length !== record.count)
      return refuse('a count the word cannot be cut into');
    return Effect.succeed({ ...record, at: `${record.line - 1}:${w}` });
  });

/**
 * Stanza n's page counts as the aligner reads them, keyed `line:word` over
 * the stanza's lines with its refrain's after them when it sings the refrain.
 */
export const pagesOf = (
  places: ReadonlyArray<PageCount & { readonly at: string }>,
  n: number,
  lines: number,
  refrain: boolean,
): ReadonlyMap<string, number> =>
  new Map(
    places.flatMap((place) => {
      if (place.part === n + 1) return [[place.at, place.count] as const];
      if (place.part !== 'refrain' || !refrain) return [];
      const [line = 0, word = 0] = place.at.split(':').map(Number);
      return [[`${lines + line}:${word}`, place.count] as const];
    }),
  );
