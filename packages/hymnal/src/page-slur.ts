/**
 * The notes the printed page gives one syllable at one place: a slur, a beam
 * or a run of hyphens holds it over several, and a syllable with none has
 * one. The MIDI file marks none of these, so a slur's last note at a line's
 * end and the next line's first note look alike; each record is read off the
 * page it names. The compile lays the syllable on exactly those notes, and
 * refuses a record whose place is not in the text or whose notes the tune
 * does not play.
 */
import { Effect, Schema } from 'effect';

import * as PageCount from './page-count.js';

/** A pitch as the page prints it, its octave left out. */
export const Pitch = Schema.Literals([
  ...['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  ...['C#', 'D#', 'F#', 'G#', 'A#'],
  ...['Db', 'Eb', 'Gb', 'Ab', 'Bb', 'Cb', 'Fb'],
] as const);

/** What the page prints over the notes: a slur, a beam, hyphens or a line drawn on under them, or nothing over one note. */
export const Mark = Schema.Literals(['slur', 'beam', 'extender', 'note']);

/** One syllable the page was read at: its word as `PageCount` places it, its place in the word (from 1) of how many the page prints, the notes it is sung on in order, and the page. */
export const PageSlur = Schema.Struct({
  hymn: Schema.Int,
  part: Schema.Union([Schema.Int, Schema.Literal('refrain')]),
  line: Schema.Int,
  word: Schema.String,
  /** Which of the word's places in the line, from 1: given only when the line has the word more than once. */
  nth: Schema.optional(Schema.Int),
  syllable: Schema.Int,
  of: Schema.Int,
  mark: Mark,
  notes: Schema.NonEmptyArray(Pitch),
  page: Schema.String,
});
export type PageSlur = typeof PageSlur.Type;

/** The page slurs file: how it was read, then its records. */
export const PageSlurs = Schema.fromJsonString(
  Schema.Struct({ print: Schema.String, places: Schema.Array(PageSlur) }),
);

/** Why a record is refused: a place the text lacks, as a page count's is, a page `data/pages.json` does not list for the hymn, or notes that cannot be laid there. */
export const PageSlurReason = Schema.Union([
  PageCount.PageCountReason,
  Schema.Literals([
    'a page not listed for its hymn',
    'a syllable the word does not have',
    'another record counts the word otherwise',
    'the tune does not play these notes',
    'no laying gives every record its notes',
  ]),
]);

/** A record the text or the tune cannot hold. */
export class PageSlurError extends Schema.TaggedError<PageSlurError>()('PageSlurError', {
  hymn: Schema.Int,
  part: Schema.Union([Schema.Int, Schema.Literal('refrain')]),
  line: Schema.Int,
  word: Schema.String,
  reason: PageSlurReason,
}) {}

/** A record with its word's place, `line:word`, in its part. */
export type Placed = PageSlur & { readonly at: string };

const refuse = (record: PageSlur, reason: typeof PageSlurReason.Type) =>
  Effect.fail(PageSlurError.make({ ...record, reason }));

/** Each record at its word's place in its part; a record read off a page not among the hymn's (`pages`) fails, as does one the text, or the page's own count of its word (`counts`, and the records beside it), cannot hold. */
export const placesOf = (
  records: ReadonlyArray<PageSlur>,
  counts: ReadonlyArray<PageCount.PageCount & { readonly at: string }>,
  parts: Parameters<typeof PageCount.placesOf>[1],
  words: (line: string) => readonly string[],
  pages: ReadonlyArray<string>,
): Effect.Effect<ReadonlyArray<Placed>, PageSlurError> =>
  Effect.gen(function* () {
    const unlisted = records.find((record) => !pages.includes(record.page));
    if (unlisted !== undefined) return yield* refuse(unlisted, 'a page not listed for its hymn');
    const placed = yield* Effect.forEach(records, (record) =>
      PageCount.placesOf([{ ...record, count: record.of }], parts, words).pipe(
        Effect.mapError((error) => PageSlurError.make({ ...record, reason: error.reason })),
        Effect.map(([place]) => ({ ...record, at: place?.at ?? '' })),
      ),
    );
    const said = [...counts, ...placed.map((place) => ({ ...place, count: place.of }))];
    return yield* Effect.forEach(placed, (place) => {
      if (place.syllable < 1 || place.syllable > place.of)
        return refuse(place, 'a syllable the word does not have');
      const same = said.filter((other) => other.part === place.part && other.at === place.at);
      return same.some((other) => other.count !== place.of)
        ? refuse(place, 'another record counts the word otherwise')
        : Effect.succeed(place);
    });
  });

const NATURAL = new Map([
  ['C', 0],
  ['D', 2],
  ['E', 4],
  ['F', 5],
  ['G', 7],
  ['A', 9],
  ['B', 11],
]);

/** A printed pitch's class, 0 for C. */
const classOf = (pitch: typeof Pitch.Type): number => {
  const shift = pitch.endsWith('#') ? 1 : pitch.endsWith('b') ? 11 : 0;
  return ((NATURAL.get(pitch.charAt(0)) ?? 0) + shift) % 12;
};

/** What the page tells of one stanza as sung, for the aligner: its words' counts, keyed `line:word`, and its syllables' pitch classes, keyed `line:word:syllable` with the syllable from 0. */
export interface Sung {
  readonly counts: ReadonlyMap<string, number>;
  readonly slurs: ReadonlyMap<string, readonly number[]>;
}

/** Stanza n's records as sung, its refrain's lines after its own when it sings the refrain. */
export const sungOf = (
  places: ReadonlyArray<Placed>,
  counts: ReadonlyArray<PageCount.PageCount & { readonly at: string }>,
  n: number,
  lines: number,
  refrain: boolean,
): Sung => {
  const own = places.flatMap((place) => {
    if (place.part === n + 1) return [place];
    if (place.part !== 'refrain' || !refrain) return [];
    const [line = 0, word = 0] = place.at.split(':').map(Number);
    return [{ ...place, at: `${lines + line}:${word}` }];
  });
  return {
    counts: new Map([
      ...PageCount.pagesOf(counts, n, lines, refrain),
      ...own.map((place) => [place.at, place.of] as const),
    ]),
    slurs: new Map(
      own.map((place) => [`${place.at}:${place.syllable - 1}`, place.notes.map(classOf)] as const),
    ),
  };
};

/** The refusal of a stanza's records when no laying of its words on `melody` (its notes' keys) keeps them all: the first record whose notes the tune never plays in a row, else the first record. */
export const refusal = (
  places: ReadonlyArray<Placed>,
  n: number,
  refrain: boolean,
  melody: readonly number[],
): PageSlurError | undefined => {
  const own = places.filter(
    (place) => place.part === n + 1 || (refrain && place.part === 'refrain'),
  );
  const classes = melody.map((key) => key % 12);
  const plays = (place: Placed) =>
    classes.some((_, j) => place.notes.every((pitch, k) => classes[j + k] === classOf(pitch)));
  const absent = own.find((place) => !plays(place));
  if (absent !== undefined)
    return PageSlurError.make({ ...absent, reason: 'the tune does not play these notes' });
  const [first] = own;
  return first === undefined
    ? undefined
    : PageSlurError.make({ ...first, reason: 'no laying gives every record its notes' });
};
