/**
 * The harmony of one verse as chords, and each melody note's chords: the
 * one it starts on when the harmony changes there, and any changes while it
 * is held. Two readings: `full`, every chord the four voices make that lasts
 * half a beat, and `guitar`, what a guitarist strums.
 */

import * as Chord from './chord.js';
import type { Note } from './midi.js';
import type { Score } from './score.js';

export interface Span {
  readonly start: number;
  readonly end: number;
  readonly chord: Chord.Chord;
  /** A guitar chord named by its place (`Chord.strum`), not the plain name of the chord the voices sound. */
  readonly named?: boolean;
}

export type Level = 'full' | 'guitar';

const tonicOf = (score: Score) => Chord.pitchClass(score.key.tonic);

/** A sampled chord; `pedal` when it names the upper voices over a bass outside them. */
interface Sampled extends Span {
  readonly pedal: boolean;
}

/**
 * The chord sounding at each onset in [from, to): the one its notes name, else
 * the chord above a foreign bass, else the one chord a passing tone leaves
 * (`Chord.overBass`, `Chord.withoutOne`); a set none names keeps the last
 * chord sounding.
 */
const sample = (score: Score, from: number, to: number): Sampled[] => {
  const near = score.harmony.filter((note) => note.start < to && note.end > from);
  const onsets = [
    ...new Set([from, ...near.map((n) => n.start).filter((t) => t > from && t < to)]),
  ].sort((a, b) => a - b);
  const spans: Sampled[] = [];
  onsets.forEach((tick, i) => {
    const sounding = near.filter((note) => note.start <= tick && note.end > tick);
    const end = onsets[i + 1] ?? to;
    if (sounding.length === 0) return;
    const last = spans.at(-1);
    const keys = sounding.map((note) => note.key);
    const tonic = tonicOf(score);
    const own = Chord.fromPitches(keys, Math.min(...keys), tonic);
    const over = own === undefined ? Chord.overBass(keys, tonic) : undefined;
    const chord = own ?? over ?? Chord.withoutOne(keys, tonic, last?.chord);
    if (chord === undefined) {
      if (last !== undefined) spans[spans.length - 1] = { ...last, end };
      return;
    }
    spans.push({ start: tick, end, chord, pedal: over !== undefined });
  });
  return spans;
};

const merge = <S extends Span>(spans: readonly S[]): S[] =>
  spans.reduce<S[]>((out, span) => {
    const last = out.at(-1);
    if (last !== undefined && Chord.equals(last.chord, span.chord)) {
      out[out.length - 1] =
        span.named === true ? { ...last, end: span.end, named: true } : { ...last, end: span.end };
    } else out.push(span);
    return out;
  }, []);

/**
 * Drops a chord over a foreign bass that leaves and returns to the same
 * chord, when it lasts less than `min` ticks: the upper voices moving over
 * a held bass, not a change. The full reading drops every one; the guitar
 * keeps one a beat long, the chord a guitarist strums over the held bass.
 */
const dropPedals = (spans: readonly Sampled[], min = Infinity): Span[] => {
  const out: Sampled[] = [];
  spans.forEach((span, i) => {
    const [before, after] = [out.at(-1), spans[i + 1]];
    const neighbor =
      span.pedal &&
      span.end - span.start < min &&
      before !== undefined &&
      after !== undefined &&
      Chord.equals(before.chord, after.chord);
    if (neighbor) out[out.length - 1] = { ...before, end: span.end };
    else out.push(span);
  });
  return out;
};

/** Folds spans shorter than `min` ticks into the chord before them (the first into the one after). */
const dropShort = (spans: readonly Span[], min: number): Span[] => {
  const out: Span[] = [];
  for (const span of spans) {
    const last = out.at(-1);
    if (span.end - span.start >= min || last === undefined) out.push(span);
    else out[out.length - 1] = { ...last, end: span.end };
  }
  const [first, second] = out;
  if (first !== undefined && second !== undefined && first.end - first.start < min) {
    out.splice(0, 2, { ...second, start: first.start });
  }
  return merge(out);
};

/**
 * The last span of the neighbor at `at` as the voices rock: each return to
 * the chord before it shorter than a beat and followed by the neighbor again.
 */
const rocking = (spans: readonly Span[], at: number, beat: number): number => {
  const [before, here] = [spans[at - 1], spans[at]];
  let last = at;
  for (;;) {
    const [back, again, past] = [spans[last + 1], spans[last + 2], spans[last + 3]];
    if (before === undefined || here === undefined) return last;
    if (back === undefined || again === undefined || past === undefined) return last;
    if (back.end - back.start >= beat) return last;
    if (!Chord.equals(again.chord, here.chord) || !Chord.equals(past.chord, before.chord)) {
      return last;
    }
    last += 2;
  }
};

/**
 * Drops a neighbor: a chord that leaves and returns to the same chord within
 * less than a beat. Where the voices rock between the two (`rocks`), each
 * return shorter than a beat, the neighbor lasts from its first stroke to its
 * last and is kept whole when that is a beat or more (Gb, Db, Gb over a held
 * Db, an eighth each in 9/8, is the Gb a guitarist strums for the beat).
 */
const dropNeighbors = (spans: readonly Span[], beat: number, rocks = true): Span[] => {
  const out = [...spans];
  for (let i = 1; i < out.length - 1; i++) {
    const [before, here, after] = [out[i - 1], out[i], out[i + 1]];
    if (before === undefined || here === undefined || after === undefined) continue;
    if (!Chord.equals(before.chord, after.chord)) continue;
    const last = rocks ? rocking(out, i, beat) : i;
    const end = out[last]?.end ?? here.end;
    if (end - here.start >= beat) {
      out.splice(i, last - i + 1, { ...here, end });
      continue;
    }
    out.splice(i - 1, 3, { ...before, end: after.end });
    i -= 1;
  }
  return out;
};

const mod12 = (n: number) => ((n % 12) + 12) % 12;

/**
 * A sixth chord in root position sounds the same notes as the seventh chord a
 * minor third below in first inversion (Bb6 is Gm7/Bb). It is that seventh
 * chord when the harmony goes on to the chord a fourth above its root, as
 * ii goes to V, unless it holds the chord before it with the sixth added
 * over it (Gbmaj7 to Gb6).
 */
const readSixths = (spans: readonly Span[]): Span[] =>
  spans.map((span, i) => {
    const { root, quality, bass } = span.chord;
    const seventh = quality === '6' ? 'm7' : quality === 'm6' ? 'm7b5' : undefined;
    if (seventh === undefined || bass !== undefined) return span;
    const below = mod12(root - 3);
    const next = spans[i + 1]?.chord;
    const held = spans[i - 1]?.chord.root === root;
    if (next === undefined || mod12(next.root - below) !== 5 || held) return span;
    return { ...span, chord: { root: below, quality: seventh, bass: root } };
  });

const bassOf = (chord: Chord.Chord) => chord.bass ?? chord.root;

/** The root a chord stands on: a six-four's bass, else the root the guitar names it by. */
const standsOn = (chord: Chord.Chord, named: Chord.Chord | undefined): number | undefined => {
  const sixFour =
    chord.bass !== undefined &&
    (chord.quality === '' || chord.quality === 'm') &&
    mod12(chord.bass - chord.root) === 7;
  return sixFour ? chord.bass : named?.root;
};

const overlap = (a: { start: number; end: number }, b: { start: number; end: number }) =>
  Math.min(a.end, b.end) - Math.max(a.start, b.start);

/**
 * The melody notes held half a beat or more under a guitar chord the guitar
 * named (`named`) that it sounds a semitone against, where every full chord
 * under the note, played plain, does not: clashes the music does not have.
 */
const clashing = (score: Score, full: readonly Span[], span: Span) => {
  const half = score.ticksPerBeat / 2;
  const tonic = tonicOf(score);
  if (span.named !== true) return [];
  return score.melody.filter((note) => {
    if (overlap(note, span) < half) return false;
    const sung = note.key - tonic;
    const plainFits = full
      .filter((f) => overlap(f, note) > 0)
      .every((f) => !Chord.clashes(Chord.simplify(f.chord), sung));
    return plainFits && Chord.clashes(span.chord, sung);
  });
};

/**
 * The named chords to play plain for one clash: those sounding under the
 * clashing note, else, where a named chord ran on over it (a neighbor it
 * absorbed), those under the guitar chord that clashes.
 */
const culprits = (
  strummed: readonly Span[],
  span: Span,
  note: { start: number; end: number },
): number[] => {
  const named = (under: { start: number; end: number }) =>
    strummed.flatMap((s, i) => (s.named === true && overlap(s, under) > 0 ? [i] : []));
  const atNote = named({
    start: Math.max(note.start, span.start),
    end: Math.min(note.end, span.end),
  });
  return atNote.length > 0 ? atNote : named(span);
};

/**
 * Each chord as a guitarist names it, from the chords around it (`Chord.strum`):
 * read from the last, so each chord sees the one after it already named. A
 * chord in `plain` keeps its plain name (`Chord.simplify`).
 */
const strum = (spans: readonly Span[], plain: ReadonlySet<number>): Span[] => {
  const out = [...spans];
  for (let i = spans.length - 1; i >= 0; i--) {
    const span = spans[i];
    if (span === undefined) continue;
    const bass = bassOf(span.chord);
    const [before, after] = [spans[i - 1]?.chord, spans[i + 1]?.chord];
    const at = spans.findIndex((later, j) => j > i && bassOf(later.chord) !== bass);
    const onward = at < 0 ? undefined : spans[at];
    const between = spans.slice(i + 1, at < 0 ? undefined : at);
    const named = Chord.strum(span.chord, {
      before,
      next: out[i + 1]?.chord,
      nextBass: after === undefined ? undefined : bassOf(after),
      held: [before, after].some((c) => c !== undefined && bassOf(c) === bass),
      onward: onward === undefined ? undefined : bassOf(onward.chord),
      onwardRoot: onward === undefined ? undefined : standsOn(onward.chord, out[at]?.chord),
      returns: between.some(
        (s) => s.chord.root === span.chord.root && s.chord.quality !== span.chord.quality,
      ),
    });
    const simple = Chord.simplify(span.chord);
    out[i] =
      plain.has(i) || Chord.equals(named, simple)
        ? { ...span, chord: simple }
        : { ...span, chord: named, named: true };
  }
  return out;
};

/** A guitar reading of [from, to): its chords, and which strummed chords keep their plain names. */
export interface Guitar {
  readonly spans: Span[];
  /** The strummed chords played plain, by their index among the chords the guitar names. */
  readonly plain: ReadonlySet<number>;
  /**
   * The named strummed chords to play plain when guitar chord `span` sounds
   * against `note`: those under the note, else every one under `span`, as
   * where the compiler moves or holds the chord on over a later note.
   */
  readonly culprits: (span: Span, note: { start: number; end: number }) => number[];
}

const readingsOf = (score: Score, from: number, to: number) => {
  const beat = score.ticksPerBeat;
  const sampled = merge(sample(score, from, to));
  const read = (spans: readonly Span[]) => merge(readSixths(dropShort(merge(spans), beat / 2)));
  return { full: read(dropPedals(sampled)), source: read(dropPedals(sampled, beat)) };
};

/**
 * The guitar's chords of [from, to), each strummed chord in `plain` keeping
 * its plain name; `'all'` is the guitar with none of its readings by place:
 * the full harmony played plain (`Chord.simplify`), every neighbor dropped. A guitar name that makes a
 * clash the music does not have (`clashing`) is not taken: each chord under
 * it keeps its plain name too, as a suspension the melody sings (a sung
 * fourth over G7sus4 stays G7sus4). This guards the chords as the file
 * plays them; the compiler guards them again where it places them.
 */
export const guitar = (
  score: Score,
  from: number,
  to: number,
  plain: ReadonlySet<number> | 'all' = new Set(),
): Guitar => {
  const beat = score.ticksPerBeat;
  const { full, source } = readingsOf(score, from, to);
  if (plain === 'all') {
    const spans = full.map((span) => ({ ...span, chord: Chord.simplify(span.chord) }));
    return {
      spans: dropShort(dropNeighbors(merge(spans), beat, false), beat / 2),
      plain: new Set(),
      culprits: () => [],
    };
  }
  const kept = new Set(plain);
  for (;;) {
    const strummed = strum(source, kept);
    const spans = dropShort(dropNeighbors(merge(strummed), beat), beat / 2);
    const named = spans.flatMap((span) =>
      clashing(score, full, span).flatMap((note) => culprits(strummed, span, note)),
    );
    if (named.length === 0) {
      return { spans, plain: kept, culprits: (span, note) => culprits(strummed, span, note) };
    }
    for (const i of named) kept.add(i);
  }
};

/**
 * `spans` with `plain`'s chords in their place over [from, to): the guitar
 * played plain there, its own reading on either side. A plain chord that
 * enters the span by less than `slack` ticks is left out, the one beside it
 * stretched over its time: where the two readings' changes lie a few ticks
 * apart, not a chord.
 */
export const plainOver = (
  spans: readonly Span[],
  plain: readonly Span[],
  from: number,
  to: number,
  slack = 0,
): Span[] => {
  const clip = (span: Span, start: number, end: number): Span[] =>
    Math.min(span.end, end) > Math.max(span.start, start)
      ? [{ start: Math.max(span.start, start), end: Math.min(span.end, end), chord: span.chord }]
      : [];
  const within = plain
    .flatMap((span) => clip(span, from, to))
    .filter((s) => s.end - s.start > slack);
  const filled = within.map((span, i) => ({
    ...span,
    start: i === 0 ? from : span.start,
    end: within[i + 1]?.start ?? to,
  }));
  return merge([
    ...spans.flatMap((span) => clip(span, -Infinity, from)),
    ...filled,
    ...spans.flatMap((span) => clip(span, to, Infinity)),
  ]);
};

/** The chords of [from, to) at a level: the full harmony, or the guitar's (`guitar`). */
export const chords = (score: Score, from: number, to: number, level: Level): Span[] =>
  level === 'full' ? readingsOf(score, from, to).full : guitar(score, from, to).spans;

export interface Change {
  /** Ticks after the note starts: 0 is the note's own chord. */
  readonly offset: number;
  readonly chord: Chord.Chord;
}

/**
 * Each melody note in [from, to) with the chord changes that fall on it:
 * a change belongs to the note sounding (or last sung) when it comes. The
 * first note always carries the chord sounding at its start.
 */
export const onNotes = (
  score: Score,
  from: number,
  to: number,
  level: Level,
): ReadonlyArray<{ readonly note: Note; readonly changes: readonly Change[] }> => {
  const spans = chords(score, from, to, level);
  const notes = score.melody.filter((note) => note.start >= from && note.start < to);
  return notes.map((note, i) => {
    const next = notes[i + 1]?.start ?? to;
    const changes = spans
      .filter((span) => span.start >= note.start && span.start < next)
      .map((span) => ({ offset: span.start - note.start, chord: span.chord }));
    if (i === 0 && changes[0]?.offset !== 0) {
      const sounding = spans.find((span) => span.start <= note.start && span.end > note.start);
      if (sounding !== undefined) changes.unshift({ offset: 0, chord: sounding.chord });
    }
    return { note, changes };
  });
};
