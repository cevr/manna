/**
 * A hymn's MIDI file read as music: which tracks hold the harmony, the
 * melody, the meter and key, and where the intro ends and each verse begins.
 *
 * The hymnal's files play an intro (some bars of the tune) and then every
 * verse in full. The tracks and the tune come from `melody.ts`.
 */

import * as Chord from './chord.js';
import { harmonyTracks, melodyOf } from './melody.js';
import type { Midi, Note, TimeSignature } from './midi.js';

export { harmonyTracks, melodyOf, topVoice } from './melody.js';

/** Where one verse is played, in ticks: from its first note to the next verse's first note. */
export interface Span {
  readonly start: number;
  readonly end: number;
}

export interface Verses {
  /**
   * Each verse's span; the intro is everything before the first. Where the
   * page's record names an Amen the words do not sing, the last ends as it
   * starts (`tune.ts`).
   */
  readonly spans: readonly Span[];
  /** True when every verse's melody repeats the first exactly. */
  readonly exact: boolean;
  /**
   * Where the tune's closing Amen starts, in ticks: read only where an intro
   * plays the tune's last phrase and the file sings two notes more after it.
   * The words may not sing it.
   */
  readonly amen?: number;
}

export interface Score {
  readonly ticksPerBeat: number;
  /** Quarter-note beats in a bar: 3 for 3/4, 3 for 6/8. */
  readonly beatsPerBar: number;
  readonly meter: { readonly numerator: number; readonly denominator: number };
  /** Every meter from the tick it starts, the opening one at tick 0; bars count from each. */
  readonly meters: readonly TimeSignature[];
  readonly key: Chord.Key;
  readonly harmony: readonly Note[];
  /** The tune's notes, one per sung note, start to end of the file. */
  readonly melody: readonly Note[];
  readonly verses: Verses;
}

/** The key the closing chord's bass names, for files with no key signature. */
const closingKey = (harmony: readonly Note[]): Chord.Key => {
  const end = Math.max(...harmony.map((note) => note.end));
  const last = harmony.filter((note) => note.end === end);
  const bass = Math.min(...last.map((note) => note.key)) % 12;
  const minor = last.some((note) => (note.key - bass + 12) % 12 === 3);
  return Chord.keyOnPitch(bass, minor);
};

/**
 * Splits the melody into an intro and verses. Where the tune repeats note
 * for note, the verses are equal: `expected` (the text's verse count) is
 * tried first, then the most verses that repeat exactly. A verse sung in its
 * own rhythm, a note split or joined for its words, breaks the repeat: when
 * fewer verses repeat exactly than the text has, the missing ones are found
 * beside them (`fewer`). Where the verses repeat exactly but for the Amen the
 * last one ends on, they start as the repeat says (`beforeTail`). With no
 * exact repeat, the expected count's closest
 * equal split only places each verse near its start. A text of one stanza
 * is read as one verse, after the intro that plays the tune's closing phrase
 * when the file opens with one (`closingIntro`). Verse 1 starts on note
 * 0 or at least two bars (`bar`, in ticks) in: where a note nearby follows
 * the tune's last keys, the intro ends there, else after the longest pause.
 * Each later verse starts on the note nearby that most follows the tune's
 * last keys and opens as verse 1 does, ties to the longest pause (the end of
 * a phrase), then to the nearest. When some later start found so neither
 * follows the tune's last keys nor opens as verse 1 does, in full, the
 * verses differ by more than a note
 * near their starts, but they still play equal bars: the first verse 1 whose
 * equal split in ticks puts every later verse after the tune's last keys and
 * on verse 1's opening keys, in full, gives the read.
 */
export const findVerses = (
  melody: readonly Note[],
  expected: number,
  bar: number,
  syllables?: number,
): Verses => {
  const keys = melody.map((note) => note.key);
  const end = melody.at(-1)?.end ?? 0;
  const pause = (i: number) => {
    const [before, note] = [melody[i - 1], melody[i]];
    if (note === undefined) return Number.NEGATIVE_INFINITY;
    return before === undefined ? 0 : note.start - before.start;
  };
  /** The `count` equal verses, after an intro and before the last `tail` notes, that repeat best. */
  const split = (count: number, tail = 0) => {
    let best: { intro: number; length: number; share: number } | undefined;
    for (let intro = 0; intro <= keys.length / 2; intro++) {
      const length = (keys.length - tail - intro) / count;
      if (!Number.isInteger(length) || length < 8) continue;
      let same = 0;
      for (let i = 0; i < length; i++) {
        const first = keys[intro + i];
        let all = true;
        for (let k = 1; k < count && all; k++) all = keys[intro + k * length + i] === first;
        if (all) same++;
      }
      const share = same / length;
      if (best === undefined || share > best.share) best = { intro, length, share };
      if (share === 1) break;
    }
    return best;
  };
  const spans = (starts: readonly number[]): Verses['spans'] =>
    starts.map((i, k) => ({
      start: melody[i]?.start ?? end,
      end: melody[starts[k + 1] ?? melody.length]?.start ?? end,
    }));
  const equal = (count: number, intro: number, length: number) =>
    spans(Array.from({ length: count }, (_, k) => intro + k * length));
  const REACH = 4;
  const OPENING = 8;
  /** The run of the tune's last keys that marks an intro's end. */
  const ENDING = 4;
  /** The notes of a closing Amen, one a syllable, the tune may sing after its last phrase. */
  const AMEN = 2;
  /** The most notes a closing Amen runs its two syllables over, in a tail the last verse alone sings. */
  const TAIL = 5;
  /**
   * The bar's share the organ lifts, at least, between an intro's last note and verse 1's
   * first: a sixth of a beat in 4/4. Over the hymnal's files an intro's lift is 84 to 168
   * ticks of 384 a beat, the breath after a verse's own opening phrase at most 44.
   */
  const LIFT = 1 / 24;
  /** The notes within `REACH` of `center`, after note `after` and before note `before`. */
  const nearby = (center: number, after: number, before = keys.length) =>
    Array.from({ length: 2 * REACH + 1 }, (_, d) => center - REACH + d).filter(
      (i) => i > after && i < before,
    );
  const best = (candidates: readonly number[], score: (i: number) => number, center: number) =>
    candidates.reduce((a, b) => {
      const [sa, sb] = [score(a), score(b)];
      return sb > sa || (sb === sa && Math.abs(b - center) < Math.abs(a - center)) ? b : a;
    }, candidates[0] ?? center);

  /**
   * `count` verses of `length` notes repeat exactly after `intro` notes, fewer than the text's
   * stanzas: the missing stanzas are sung in their own rhythm, or the file plays fewer verses.
   * Each verse found here starts on the note nearby that opens on the exact verses' first key,
   * after the longest pause.
   * - When the intro has room for the missing verses, they come first, each about a verse
   *   before the next. The first exact verse may itself be the one in its own rhythm, its
   *   opening key sung once more, so the keys repeat from a note late: it starts nearby too.
   * - Else, when the text's count is a multiple of `count`, each exact span holds that many
   *   stanzas, the alternate ones in a second rhythm.
   * - Else the file plays `count` verses.
   */
  const fewer = (count: number, intro: number, length: number): Verses => {
    const exact = Array.from({ length: count }, (_, k) => intro + k * length);
    const missing = expected - count;
    const opening = keys[intro];
    const ranked = (i: number) => (keys[i] === opening ? end : 0) + Math.min(pause(i), end - 1);
    const near = (center: number, after: number, before: number) =>
      best(nearby(center, after, before), ranked, center);
    if (missing > 0 && intro >= missing * length - REACH) {
      const starts = [near(intro, -1, intro + length), ...exact.slice(1)];
      for (let k = 0; k < missing; k++) {
        const next = starts[0] ?? intro;
        starts.unshift(near(next - length, -1, next));
      }
      return { spans: spans(starts), exact: false };
    }
    if (missing > 0 && expected % count === 0) {
      const each = expected / count;
      const starts: number[] = [];
      for (const start of exact) {
        starts.push(start);
        for (let j = 1; j < each; j++)
          starts.push(
            near(Math.round(start + (j * length) / each), starts.at(-1) ?? start, start + length),
          );
      }
      return { spans: spans(starts), exact: false };
    }
    return { spans: equal(count, intro, length), exact: true };
  };

  /**
   * Where verse 1 starts in a file read as one verse from its first note: an
   * organ intro playing the tune's closing phrase comes first. The intro ends
   * at a note `i` at least two bars in, before the half (the tune after an
   * intro holds the phrase it plays and more), after the organ's `LIFT` (a
   * verse's own opening phrase, repeated as its close, runs on with a breath),
   * when the notes from it on are enough for verse 1's `syllables` where the
   * words are known (an intro is notes beyond the verse; a verse's own opening
   * phrase cut leaves too few for its words),
   * when the `OPENING` or more keys before it are the tune's last keys, or its
   * last keys before a closing Amen of `AMEN` notes, and every note before
   * that run is a pickup, played before the first bar line after the file's
   * first note.
   * Of these the one after the longest pause ends the intro, ties to the
   * longest run; with none, verse 1 starts on note 0. Where the run is the
   * tune's last keys before an Amen, the Amen's start comes back too.
   */
  const closingIntro = (): Verses => {
    const pickup = Math.floor((melody[0]?.start ?? 0) / bar + 1) * bar;
    const runs = (i: number) =>
      [0, AMEN].map((skip) => {
        let k = 0;
        while (k < i && keys[i - 1 - k] === keys[keys.length - skip - 1 - k]) k++;
        return k;
      });
    const run = (i: number) => Math.max(...runs(i));
    const ends = Array.from({ length: Math.floor(keys.length / 2) }, (_, d) => d + 1).filter(
      (i) =>
        (melody[i]?.start ?? 0) >= 2 * bar &&
        2 * i < keys.length &&
        keys.length - i >= (syllables ?? 0) &&
        (melody[i]?.start ?? 0) - (melody[i - 1]?.end ?? 0) >= LIFT * bar &&
        run(i) >= OPENING &&
        (melody[i - run(i)]?.start ?? 0) <= pickup,
    );
    if (ends.length === 0) return { spans: spans([0]), exact: true };
    const first = best(ends, (i) => pause(i) * keys.length + run(i), 0);
    const [plain = 0, before = 0] = runs(first);
    const amen = melody[keys.length - AMEN]?.start;
    return before > plain && amen !== undefined
      ? { spans: spans([first]), exact: true, amen }
      : { spans: spans([first]), exact: true };
  };

  /**
   * The starts of `expected` verses that repeat exactly up to a tail of at most `TAIL` notes
   * the last verse alone goes on to, a closing Amen. A tail that opens on verse 1's own keys
   * leaves several starts that repeat so: the one after the longest pause is verse 1's.
   */
  const beforeTail = (): readonly number[] | undefined => {
    const reads = Array.from({ length: TAIL - AMEN + 1 }, (_, d) => {
      const read = expected > 1 ? split(expected, AMEN + d) : undefined;
      return read?.share === 1 && read.intro > 0 ? [read] : [];
    }).flat();
    const first = reads.reduce<(typeof reads)[number] | undefined>(
      (a, b) => (a === undefined || pause(b.intro) > pause(a.intro) ? b : a),
      undefined,
    );
    return first === undefined
      ? undefined
      : Array.from({ length: expected }, (_, k) => first.intro + k * first.length);
  };

  const wanted = split(expected);
  if (wanted?.share === 1 && expected === 1) return closingIntro();
  if (wanted?.share === 1)
    return { spans: equal(expected, wanted.intro, wanted.length), exact: true };
  for (let count = 8; count >= 2; count--) {
    const found = count === expected ? undefined : split(count);
    if (found?.share === 1) return fewer(count, found.intro, found.length);
  }
  const tailed = beforeTail();
  if (tailed !== undefined) return { spans: spans(tailed), exact: false };
  if (wanted === undefined) return { spans: [{ start: 0, end }], exact: false };

  /** The candidate whose ranks, compared in order, are highest; ties to the nearest `center`. */
  const top = (
    candidates: readonly number[],
    ranks: (i: number) => readonly number[],
    center: number,
  ) => {
    const ranked = (i: number) => [...ranks(i), -Math.abs(i - center)];
    return candidates.reduce((a, b) => {
      const [ra, rb] = [ranked(a), ranked(b)];
      const d = rb.findIndex((r, k) => r !== ra[k]);
      return d >= 0 && (rb[d] ?? 0) > (ra[d] ?? 0) ? b : a;
    }, candidates[0] ?? center);
  };
  const ends = (i: number) => {
    let k = 0;
    while (k < OPENING && i - 1 - k >= 0 && keys[i - 1 - k] === keys[keys.length - 1 - k]) k++;
    return k;
  };
  const firsts = [...new Set([0, ...nearby(wanted.intro, -1)])].filter(
    (i) => i === 0 || (melody[i]?.start ?? 0) >= 2 * bar,
  );
  const ended = Math.max(...firsts.map(ends)) >= ENDING;
  const first = top(firsts, (i) => (ended ? [ends(i), pause(i)] : [pause(i)]), wanted.intro);
  const opens = (i: number, from = first) => {
    let k = 0;
    while (k < OPENING && keys[i + k] !== undefined && keys[i + k] === keys[from + k]) k++;
    return k;
  };
  const starts = [first];
  for (let k = 1; k < expected; k++) {
    const after = starts.at(-1) ?? first;
    const center = after + wanted.length;
    starts.push(top(nearby(center, after), (i) => [ends(i) + opens(i), pause(i)], center));
  }
  const placed = (i: number) => ends(i) >= OPENING || opens(i) >= OPENING;
  if (starts.slice(1).every(placed)) return { spans: spans(starts), exact: false };
  const nearest = (tick: number) => {
    const next = melody.findIndex((note) => note.start >= tick);
    if (next === -1) return melody.length - 1;
    const before = melody[next - 1];
    const after = melody[next]?.start ?? tick;
    return before !== undefined && tick - before.start < after - tick ? next - 1 : next;
  };
  const timed = (from: number) => {
    const tick = melody[from]?.start ?? end;
    if (from > 0 && tick < 2 * bar) return undefined;
    const length = (end - tick) / expected;
    const read = [from];
    for (let k = 1; k < expected; k++) {
      const i = nearest(tick + k * length);
      if (i <= (read.at(-1) ?? from) || ends(i) < OPENING || opens(i, from) < OPENING) return;
      read.push(i);
    }
    return read;
  };
  for (let from = 0; from <= keys.length / 2; from++) {
    const read = timed(from);
    if (read !== undefined) return { spans: spans(read), exact: false };
  }
  return { spans: spans(starts), exact: false };
};

/**
 * Reads a hymn's file; `expectedVerses` is the number of verses its text has,
 * `syllables` the fewest notes verse 1's words are sung on, where known.
 */
export const fromMidi = (midi: Midi, expectedVerses: number, syllables?: number): Score => {
  const tracks = harmonyTracks(midi);
  const harmony = tracks.flatMap((track) => track.notes).sort((a, b) => a.start - b.start);
  const melody = melodyOf(midi, tracks);
  const meter = midi.timeSignatures[0] ?? { numerator: 4, denominator: 4 };
  const signature = midi.keySignatures[0];
  const beatsPerBar = (meter.numerator * 4) / meter.denominator;
  return {
    ticksPerBeat: midi.ticksPerBeat,
    beatsPerBar,
    meter: { numerator: meter.numerator, denominator: meter.denominator },
    meters: [{ ...meter, tick: 0 }, ...midi.timeSignatures.slice(1)],
    key:
      signature === undefined
        ? closingKey(harmony)
        : Chord.keyFromSignature(signature.fifths, signature.minor),
    harmony,
    melody,
    verses: findVerses(melody, expectedVerses, beatsPerBar * midi.ticksPerBeat, syllables),
  };
};
