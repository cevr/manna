/**
 * The tune where the reader does not give the page's: at one place in a hymn's
 * verses, the notes the reader gives and the notes the page prints. The MIDI
 * file plays a held note struck twice or a note too short, or its keyboard
 * part hides the sung voice under another; each record is read off the page
 * it names. The compile lays the words on the page's notes. The harmony, and
 * the recordings rendered from the file, stay as the file plays them.
 */
import { Effect, Schema } from 'effect';

import tunesFile from '../data/fixes/tunes.json' with { type: 'json' };
import * as Chord from './chord.js';
import { PER_BEAT } from './hymn.js';
import type { Note } from './midi.js';
import { Pitch } from './page-slur.js';
import type { Score, Span } from './score.js';

/** A pitch with its octave, C4 the middle C. */
const Key = Schema.TemplateLiteral([Pitch, Schema.Literals(['2', '3', '4', '5', '6'])]);

/** A note: its pitch, its start from the verse's first note and its length, both in `PER_BEAT` units. */
const TuneNote = Schema.Tuple([Key, Schema.Int, Schema.Int]);
type TuneNote = typeof TuneNote.Type;

/** One place the page was read at: the stanzas it corrects (every one when none is named), the notes the reader gives there, the notes the page prints there, and the page. */
const PageTune = Schema.Struct({
  hymn: Schema.Int,
  stanzas: Schema.optional(Schema.NonEmptyArray(Schema.Int)),
  reads: Schema.NonEmptyArray(TuneNote),
  prints: Schema.NonEmptyArray(TuneNote),
  page: Schema.String,
});
export type PageTune = typeof PageTune.Type;

/** The page tunes file: how it was read, then its records. */
const PageTunes = Schema.Struct({ print: Schema.String, places: Schema.Array(PageTune) });

/** Every record of `data/fixes/tunes.json`, by hymn. */
export const PAGE_TUNES: ReadonlyMap<number, ReadonlyArray<PageTune>> = Map.groupBy(
  Schema.decodeUnknownSync(PageTunes)(tunesFile).places,
  (place) => place.hymn,
);

/** Why a record is refused. */
const TuneReason = Schema.Literals([
  'a page not listed for its hymn',
  'a stanza the hymn does not have',
  'printed notes that do not follow one another',
  'another record corrects the same notes',
  'the reader does not give these notes',
]);

/** A record the page list, the hymn or its tune cannot hold: `at` is its first note's start in the verse. */
export class TuneError extends Schema.TaggedError<TuneError>()('TuneError', {
  hymn: Schema.Int,
  at: Schema.Int,
  reason: TuneReason,
}) {}

/** A pitch's MIDI key. */
const keyOf = (pitch: TuneNote[0]): number => {
  const shift = pitch.includes('#') ? 1 : pitch.includes('b') ? -1 : 0;
  return 12 * (Number(pitch.slice(-1)) + 1) + Chord.pitchClass(pitch.charAt(0)) + shift;
};

/** The stretch of a verse a record corrects: from its first note to the end of its last, read or printed. */
const stretchOf = ({ reads, prints }: PageTune): Span => {
  const notes = [...reads, ...prints];
  return {
    start: Math.min(...notes.map(([, at]) => at)),
    end: Math.max(...notes.map(([, at, length]) => at + length)),
  };
};

/** Whether each note starts as the one before it ends, or later, and lasts. */
const follows = (notes: ReadonlyArray<TuneNote>): boolean =>
  notes.every(([, at, length], i) => {
    const [, before = 0, held = 0] = notes[i - 1] ?? [];
    return length > 0 && at >= before + held;
  });

/** Whether two records correct a stretch of one stanza both hold. */
const meets = (a: PageTune, b: PageTune): boolean => {
  const [one, other] = [stretchOf(a), stretchOf(b)];
  const shared =
    a.stanzas === undefined ||
    b.stanzas === undefined ||
    a.stanzas.some((stanza) => b.stanzas?.includes(stanza));
  return shared && one.start < other.end && other.start < one.end;
};

/** Holds a hymn's records to its pages and its stanzas, and each stretch of a verse to one record. */
export const check = (
  records: ReadonlyArray<PageTune>,
  stanzas: number,
  pages: ReadonlyArray<string>,
): Effect.Effect<void, TuneError> =>
  Effect.forEach(
    records,
    (record, i) => {
      const refuse = (reason: typeof TuneReason.Type) =>
        Effect.fail(TuneError.make({ hymn: record.hymn, at: stretchOf(record).start, reason }));
      if (!pages.includes(record.page)) return refuse('a page not listed for its hymn');
      if (record.stanzas?.some((stanza) => stanza < 1 || stanza > stanzas) === true)
        return refuse('a stanza the hymn does not have');
      if (!follows(record.prints)) return refuse('printed notes that do not follow one another');
      return records.slice(0, i).some((other) => meets(other, record))
        ? refuse('another record corrects the same notes')
        : Effect.void;
    },
    { discard: true },
  );

/**
 * The score with the page's notes in its melody: each record's, in every verse
 * it names. Its verses are already split, so a record for some stanzas leaves
 * the split as the file's own notes give it. A record fails when the notes the
 * reader gives in its stretch are not the ones it names.
 */
export const correct = (
  score: Score,
  records: ReadonlyArray<PageTune>,
): Effect.Effect<Score, TuneError> =>
  Effect.gen(function* () {
    const units = (tick: number) => Math.round((tick * PER_BEAT) / score.ticksPerBeat);
    const ticks = (unit: number) => (unit * score.ticksPerBeat) / PER_BEAT;
    let melody = score.melody;
    for (const record of records) {
      const stretch = stretchOf(record);
      for (const [n, span] of score.verses.spans.entries()) {
        if (record.stanzas?.includes(n + 1) === false) continue;
        const inside = ({ start }: Note) =>
          start >= span.start + ticks(stretch.start) && start < span.start + ticks(stretch.end);
        const given = melody.filter(inside);
        const same =
          given.length === record.reads.length &&
          record.reads.every(([pitch, at, length], i) => {
            const note = given[i];
            return (
              note !== undefined &&
              note.key === keyOf(pitch) &&
              units(note.start - span.start) === at &&
              units(note.end - note.start) === length
            );
          });
        if (!same)
          return yield* TuneError.make({
            hymn: record.hymn,
            at: stretch.start,
            reason: 'the reader does not give these notes',
          });
        const channel = given[0]?.channel ?? 0;
        const printed = record.prints.map(([pitch, at, length]): Note => ({
          start: span.start + ticks(at),
          end: span.start + ticks(at + length),
          key: keyOf(pitch),
          channel,
        }));
        melody = [...melody.filter((note) => !inside(note)), ...printed].sort(
          (a, b) => a.start - b.start,
        );
      }
    }
    return records.length === 0 ? score : { ...score, melody };
  });
