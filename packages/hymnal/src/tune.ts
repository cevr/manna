/**
 * The tune where the reader does not give the page's: at one place in a hymn's
 * verses, the notes the reader gives and the notes the page prints. The MIDI
 * file plays a held note struck twice or a note too short, or its keyboard
 * part hides the sung voice under another; each record is read off the page
 * it names. The compile lays the words on the page's notes. A file can also
 * play an Amen after the last stanza that the hymn's words do not sing: a
 * record of its notes ends that verse where they start, refused when the words
 * sing the Amen or the tune does not end there. The harmony's notes,
 * and the recordings rendered from the file, stay as the file plays them.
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

/** An Amen the file plays after the last stanza and the hymn's words do not sing: the last notes the reader gives there, and the page. */
const PageAmen = Schema.Struct({
  hymn: Schema.Int,
  amen: Schema.NonEmptyArray(TuneNote),
  page: Schema.String,
});
export type PageAmen = typeof PageAmen.Type;

const Record = Schema.Union([PageTune, PageAmen]);
export type Record = typeof Record.Type;

/** The page tunes file: how it was read, then its records. */
const PageTunes = Schema.Struct({ print: Schema.String, places: Schema.Array(Record) });

/** Every record of `data/fixes/tunes.json`, by hymn. */
export const PAGE_TUNES: ReadonlyMap<number, ReadonlyArray<Record>> = Map.groupBy(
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
  'the words sing the Amen',
  'the Amen does not start where the tune ends',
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
const stretchOf = (record: Record): Span => {
  const notes = 'amen' in record ? record.amen : [...record.reads, ...record.prints];
  return {
    start: Math.min(...notes.map(([, at]) => at)),
    end: Math.max(...notes.map(([, at, length]) => at + length)),
  };
};

/** Whether a record corrects stanza n (from 1) of `stanzas`: an Amen follows the last alone. */
const corrects = (record: Record, n: number, stanzas: number): boolean =>
  'amen' in record ? n === stanzas : record.stanzas?.includes(n) !== false;

/** Whether each note starts as the one before it ends, or later, and lasts. */
const follows = (notes: ReadonlyArray<TuneNote>): boolean =>
  notes.every(([, at, length], i) => {
    const [, before = 0, held = 0] = notes[i - 1] ?? [];
    return length > 0 && at >= before + held;
  });

/** Whether two records correct a stretch of one stanza both hold. */
const meets = (a: Record, b: Record, stanzas: number): boolean => {
  const [one, other] = [stretchOf(a), stretchOf(b)];
  const shared = Array.from({ length: stanzas }, (_, i) => i + 1).some(
    (n) => corrects(a, n, stanzas) && corrects(b, n, stanzas),
  );
  return shared && one.start < other.end && other.start < one.end;
};

/** Whether the words end on "Amen", whole or broken for singing ("A-men."). */
const singsAmen = (lines: ReadonlyArray<string>): boolean =>
  /(?<!\p{L})a\P{L}*men\P{L}*$/iu.test(lines.join(' '));

/**
 * Holds a hymn's records to its pages and its stanzas, each stretch of a verse
 * to one record, and an Amen's to a hymn whose last stanza, its lines `last`
 * with the refrain sung after it, does not sing one.
 */
export const check = (
  records: ReadonlyArray<Record>,
  stanzas: number,
  pages: ReadonlyArray<string>,
  last: ReadonlyArray<string>,
): Effect.Effect<void, TuneError> =>
  Effect.forEach(
    records,
    (record, i) => {
      const refuse = (reason: typeof TuneReason.Type) =>
        Effect.fail(TuneError.make({ hymn: record.hymn, at: stretchOf(record).start, reason }));
      if (!pages.includes(record.page)) return refuse('a page not listed for its hymn');
      if ('amen' in record) {
        if (singsAmen(last)) return refuse('the words sing the Amen');
      } else {
        if (record.stanzas?.some((stanza) => stanza < 1 || stanza > stanzas) === true)
          return refuse('a stanza the hymn does not have');
        if (!follows(record.prints)) return refuse('printed notes that do not follow one another');
      }
      return records.slice(0, i).some((other) => meets(other, record, stanzas))
        ? refuse('another record corrects the same notes')
        : Effect.void;
    },
    { discard: true },
  );

/**
 * Whether the last verse's tune ends at tick `at`, by the file's own notes: up
 * to there it has the keys of each verse before it, no fewer and no more. The
 * one verse of a file has none before it, so its tune ends at the closing Amen
 * the reader finds (`Score.Verses.amen`), or nowhere.
 */
const tuneEnds = ({ melody, verses }: Score, at: number): boolean => {
  const last = verses.spans.at(-1);
  const before = verses.spans.slice(0, -1);
  if (last === undefined || before.length === 0) return verses.amen === at;
  const keysOf = (span: Span) =>
    melody.filter(({ start }) => start >= span.start && start < span.end).map(({ key }) => key);
  const keys = keysOf({ start: last.start, end: at });
  return before.every((span) => {
    const sung = keysOf(span);
    return sung.length === keys.length && sung.every((key, i) => key === keys[i]);
  });
};

/** Why the notes `given` where a record corrects the verse that starts at tick `from` are not what it names, if they are not. */
const faultOf = (
  score: Score,
  record: Record,
  given: ReadonlyArray<Note>,
  from: number,
): typeof TuneReason.Type | undefined => {
  const units = (tick: number) => Math.round((tick * PER_BEAT) / score.ticksPerBeat);
  const named = 'amen' in record ? record.amen : record.reads;
  const same =
    given.length === named.length &&
    named.every(([pitch, at, length], i) => {
      const note = given[i];
      return (
        note !== undefined &&
        note.key === keyOf(pitch) &&
        units(note.start - from) === at &&
        units(note.end - note.start) === length
      );
    });
  if (!same) return 'the reader does not give these notes';
  const amen = 'amen' in record ? given[0]?.start : undefined;
  return amen === undefined || tuneEnds(score, amen)
    ? undefined
    : 'the Amen does not start where the tune ends';
};

/**
 * The score with the page's notes in its melody: each record's, in every verse
 * it names. Its verses are already split, so a record for some stanzas leaves
 * the split as the file's own notes give it. An Amen's record ends the last
 * verse where the Amen starts, so neither its notes nor its chords reach the
 * words. A record fails when the notes the reader gives in its stretch, or an
 * Amen's to the verse's end, are not the ones it names, or when an Amen does
 * not start where the tune ends (`tuneEnds`).
 */
export const correct = (
  score: Score,
  records: ReadonlyArray<Record>,
): Effect.Effect<Score, TuneError> =>
  Effect.gen(function* () {
    const ticks = (unit: number) => (unit * score.ticksPerBeat) / PER_BEAT;
    const count = score.verses.spans.length;
    let melody = score.melody;
    let spans = score.verses.spans;
    for (const record of records) {
      const stretch = stretchOf(record);
      for (const [n, span] of score.verses.spans.entries()) {
        if (!corrects(record, n + 1, count)) continue;
        const until = 'amen' in record ? span.end : span.start + ticks(stretch.end);
        const inside = ({ start }: Note) =>
          start >= span.start + ticks(stretch.start) && start < until;
        const given = melody.filter(inside);
        const reason = faultOf(score, record, given, span.start);
        if (reason !== undefined)
          return yield* TuneError.make({ hymn: record.hymn, at: stretch.start, reason });
        if ('amen' in record) {
          spans = spans.with(n, { ...span, end: given[0]?.start ?? span.end });
          continue;
        }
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
    return records.length === 0 ? score : { ...score, melody, verses: { ...score.verses, spans } };
  });
