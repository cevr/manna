/* oxlint-disable effect/noNodeBuiltinImport -- read-only corpus and MIDI test boundary. */
/**
 * The guitar's names fit the melody where the hymnal places them: over every
 * sung line of every hymn, each guitar chord sounding from where the compiled
 * hymn places it to the next one, no chord sounds a semitone against a melody
 * note held half a beat or more, where no full chord over the note does, unless
 * the voices sound it too (`voiced`: every tone of the guitar's chord sounds in
 * a full chord over the note that holds the sung note, as the tenor's G under
 * the tune's F# in Gmaj7/B), or unless the plain guitar (`compilePlacements(source, 'plain')`: the full harmony
 * played plain, no chord named by its place) sounds the same chord there too.
 * A rename may not make a clash the music does not have. The shown reading is
 * read from the compiled data, the simpler and the file's from the compiler.
 * The clashes the shown reading keeps (the placement's own) are counted,
 * printed and held under a ceiling.
 */
import { readFileSync } from 'node:fs';
import { Console, Effect, Schema } from 'effect';
import { expect, it } from 'effect-bun-test';

import { decodeOrders, sourceOf } from '../scripts/sources.js';
import { decodeSourceText } from '../scripts/source-text.js';
import * as Chord from './chord.js';
import { compilePlacements } from './compile.js';
import { Hymn, PER_BEAT, sung } from './hymn.js';
import * as Midi from './midi.js';
import * as Sung from './sung.js';

/** Each quality's tones above its root, written out here apart from the module. */
const TONES: Record<Chord.Quality, ReadonlyArray<number>> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  maj7: [0, 4, 7, 11],
  '6': [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
  dim: [0, 3, 6],
  dim7: [0, 3, 6, 9],
  m7b5: [0, 3, 6, 10],
  aug: [0, 4, 8],
  sus4: [0, 5, 7],
  sus2: [0, 2, 7],
  '7sus4': [0, 5, 7, 10],
};
const mod12 = (n: number) => ((n % 12) + 12) % 12;

/** A chord's pitch classes, its bass among them, as degrees above the tonic. */
const tonesOf = (chord: Chord.Chord) => [
  ...TONES[chord.quality].map((i) => mod12(chord.root + i)),
  ...(chord.bass === undefined ? [] : [mod12(chord.bass)]),
];

/** A chord, its bass among its notes, a semitone from a sung note it does not hold. */
const clashes = (chord: Chord.Chord, sung: number) => {
  const tones = tonesOf(chord);
  const at = mod12(sung);
  return !tones.includes(at) && (tones.includes(mod12(at + 1)) || tones.includes(mod12(at - 1)));
};

/** The slices shorter than this are a file's few ticks off the grid, not a chord the voices hold. */
const SLACK = PER_BEAT / 16;

/**
 * Whether the voices (`voices`, each key a degree above the tonic) sound every
 * tone of a guitar chord through [from, to), at each slice between their
 * onsets and releases: the semitone the guitar sounds against the sung note
 * is the voices' own, and the guitar adds no tone the music lacks (G under
 * the tune's F# where alto, tenor and bass sing G, B and D). A chord name
 * over the note is not enough: the voices may have moved on under it.
 */
const voiced = (chord: Chord.Chord, voices: readonly Note[], from: number, to: number) => {
  const cuts = [
    ...new Set([
      from,
      to,
      ...voices.flatMap((v) => [v.start, v.end]).filter((t) => t > from && t < to),
    ]),
  ].toSorted((a, b) => a - b);
  const tones = tonesOf(chord);
  return cuts.slice(1).every((end, k) => {
    const start = cuts[k] ?? from;
    if (end - start < SLACK) return true;
    const sounding = new Set(
      voices.filter((v) => v.start <= start && v.end >= end).map((v) => mod12(v.key)),
    );
    return tones.every((tone) => sounding.has(tone));
  });
};

interface Sounding {
  readonly start: number;
  readonly end: number;
  readonly chord: Chord.Chord;
}

interface Note {
  readonly start: number;
  readonly end: number;
  readonly key: number;
}

const overlap = (a: { start: number; end: number }, b: { start: number; end: number }) =>
  Math.min(a.end, b.end) - Math.max(a.start, b.start);

/**
 * The lines of `sung(hymn)` with their times, every one the hymnal shows with
 * chords: those laid on their notes, those whose times are even shares of
 * their line, and those the file does not play (a refrain sung first, in the
 * intro). A chord is read against the melody notes the file sounds while the
 * hymnal shows it, whichever times the line has: those are what a singer
 * hears under it.
 */
const timedLines = (hymn: Hymn) => {
  const timing = hymn.timing;
  return sung(hymn).map((line, i) => {
    const time = timing?.lines[i];
    const syllables = line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : [];
    const timed =
      time !== undefined && syllables.length > 0 && syllables.length === time.syllables.length;
    return { line, time: timed ? time : undefined, syllables };
  });
};

/**
 * Each chord of a level as the reader shows it: from where it is placed to the
 * next one, held over a line's opening syllables until the line's own first
 * chord, across the sung lines whose times run on from the line before.
 */
const soundingOf = (hymn: Hymn, level: 'guitar' | 'full'): Sounding[] => {
  const out: Sounding[] = [];
  let open: { start: number; chord: Chord.Chord } | undefined;
  let until = 0;
  const close = (end: number) => {
    if (open !== undefined && end > open.start) out.push({ ...open, end });
    open = undefined;
  };
  for (const { time, syllables } of timedLines(hymn)) {
    if (time === undefined) {
      close(until);
      continue;
    }
    if (open !== undefined && time.start !== until) {
      const { chord } = open;
      close(until);
      open = { start: time.start, chord };
    }
    syllables.forEach((syllable, k) => {
      for (const placed of syllable[level] ?? []) {
        const at = (time.syllables[k] ?? 0) + Math.round(placed.at * PER_BEAT);
        close(at);
        open = { start: at, chord: placed.chord };
      }
    });
    until = time.until;
  }
  close(until);
  return out;
};

interface Clash {
  /** The sung line and note: the same in every reading of the hymn. */
  readonly at: string;
  /** The note's place in its line, the same for every stanza that sings it there. */
  readonly place: string;
  readonly text: string;
  /** On a line whose times are even shares, or one the file does not play. */
  readonly off: boolean;
}

/** The guitar's clashes with held notes that no full chord over them has. */
const clashesOf = (hymn: Hymn, melody: readonly Note[], voices: readonly Note[]): Clash[] => {
  const guitar = soundingOf(hymn, 'guitar');
  const full = soundingOf(hymn, 'full');
  const tonic = Chord.pitchClass(hymn.key.tonic);
  const half = PER_BEAT / 2;
  return timedLines(hymn).flatMap(({ line, time, syllables }, i) => {
    if (time === undefined) return [];
    const notes = melody.filter(
      (note) =>
        note.start >= time.start && note.start < time.until && note.end - note.start >= half,
    );
    return notes.flatMap((note): Clash[] => {
      const degree = note.key - tonic;
      const under = full.filter((f) => overlap(f, note) > 0);
      if (under.some((f) => clashes(f.chord, degree))) return [];
      const heard = voices.map((v) => ({ ...v, key: v.key - tonic }));
      const against = guitar.filter(
        (g) =>
          overlap(g, note) >= half &&
          clashes(g.chord, degree) &&
          !voiced(g.chord, heard, Math.max(g.start, note.start), Math.min(g.end, note.end)),
      );
      if (against.length === 0) return [];
      const k = time.syllables.findLastIndex((start) => start <= note.start);
      const name = (chords: readonly Sounding[]) =>
        chords.map((s) => Chord.format(s.chord, hymn.key)).join(' ');
      const part = line.verse === 'refrain' ? 'R' : 'S';
      const place = `${hymn.number} ${part} L${line.line + 1} +${note.start - time.start}`;
      return [
        {
          at: `${i}:${note.start}:${name(against)}`,
          place,
          off: time.even || !time.played,
          text: `${hymn.number} ${part}${line.verse === 'refrain' ? '' : line.verse} L${line.line + 1} "${syllables[k]?.text ?? ''}" sung ${Chord.format({ root: mod12(degree), quality: '' }, hymn.key)} ${((note.end - note.start) / PER_BEAT).toFixed(2)}b guitar ${name(against)} full ${name(under)}`,
        },
      ];
    });
  });
};

const data = new URL('../data/', import.meta.url).pathname;
const read = (path: string) => readFileSync(`${data}${path}`, 'utf8');
const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));
const padded = (n: number) => String(n).padStart(3, '0');

interface Tally {
  readonly made: string[];
  readonly places: Set<string>;
  kept: number;
  plain: number;
  /** The shown lines with chords whose times are even shares, and those the file does not play. */
  even: number;
  unplayed: number;
  /** The kept clashes on those lines. */
  keptOff: number;
}

/** Adds one reading's clashes to the tally, against the plain guitar's in the same reading. */
const tallyReading = (
  reading: 'beat' | 'simpler' | 'file',
  clashes: readonly Clash[],
  plain: readonly Clash[],
  tally: Tally,
) => {
  const base = new Set(plain.map((clash) => clash.at));
  const beat = reading === 'beat';
  if (beat) tally.plain += base.size;
  for (const clash of clashes) {
    if (!base.has(clash.at)) {
      tally.made.push(`${reading} ${clash.text}`);
      if (beat) tally.places.add(clash.place);
    } else if (beat) {
      tally.kept++;
      if (clash.off) tally.keptOff++;
    }
  }
};

/** Counts the hymn's shown lines with chords that are evenly timed, or that the file does not play. */
const countLines = (hymn: Hymn, tally: Tally) => {
  for (const { time, syllables } of timedLines(hymn)) {
    if (time === undefined || !syllables.some((s) => s.guitar !== undefined)) continue;
    if (time.even) tally.even++;
    if (!time.played) tally.unplayed++;
  }
};

/** One hymn's readings, each its clashes and the plain guitar's in the same reading. */
const readingsOf = (row: Parameters<typeof sourceOf>[0], orders: Parameters<typeof sourceOf>[2]) =>
  Effect.gen(function* () {
    const bytes = readFileSync(`${data}midi/${padded(row.number)}.mid`);
    const source = yield* sourceOf(row, bytes, orders);
    const shown = yield* decode(read(`sdah-1985/${padded(row.number)}.json`));
    const modes = yield* compilePlacements(source);
    const plain = yield* compilePlacements(source, 'plain');
    const { score } = Sung.of(yield* Midi.parse(bytes), shown.verses.text);
    const scale = (tick: number) => Math.round((tick * PER_BEAT) / score.ticksPerBeat);
    const scaled = (notes: readonly Note[]) =>
      notes.map((note) => ({ start: scale(note.start), end: scale(note.end), key: note.key }));
    const melody = scaled(score.melody);
    const voices = [...melody, ...scaled(score.harmony)];
    const of = (hymn: Hymn, against: Hymn) => ({
      clashes: clashesOf(hymn, melody, voices),
      plain: clashesOf(against, melody, voices),
    });
    const beat = of(shown, plain.beat);
    return {
      shown,
      beat,
      readings: [
        ['beat', beat],
        ['simpler', of(modes.simpler, plain.simpler)],
        ['file', of(modes.file, plain.file)],
      ] as const,
    };
  });

/** The clashes the shown reading keeps: those the plain guitar makes with the same chord at the same note. */
const keptOf = (row: Parameters<typeof sourceOf>[0], orders: Parameters<typeof sourceOf>[2]) =>
  Effect.map(readingsOf(row, orders), ({ beat: { clashes, plain } }) => {
    const base = new Set(plain.map((clash) => clash.at));
    return clashes.filter((clash) => base.has(clash.at)).map((clash) => clash.text);
  });

/** Adds one hymn's clashes to the tally: those a rename makes, and those the plain guitar makes too. */
const tallyHymn = (
  row: Parameters<typeof sourceOf>[0],
  orders: Parameters<typeof sourceOf>[2],
  tally: Tally,
) =>
  Effect.gen(function* () {
    const { shown, readings } = yield* readingsOf(row, orders);
    countLines(shown, tally);
    for (const [reading, { clashes, plain }] of readings)
      tallyReading(reading, clashes, plain, tally);
  });

/**
 * Each range with the most clashes its shown reading may keep, each one the
 * plain guitar makes with the same chord at the same note: the placement's
 * own (it moves a chord the voices play there to the strong beat), counted
 * where a change first stayed put rather than leave the chord before it
 * clashing with a held note (`Placement.leavesClash`). The ceiling only falls.
 */
const RANGES = [
  [1, 175, 164],
  [176, 350, 280],
  [351, 520, 235],
  [521, 695, 108],
] as const;

const held = (keys: readonly number[], start: number, end: number): Note[] =>
  keys.map((key) => ({ start, end, key }));

it.effect(
  'takes no guitar chord for a clash while the voices sound each of its tones, and keeps one once they move on',
  () =>
    Effect.sync(() => {
      const G: Chord.Chord = { root: 0, quality: '' };
      expect(voiced(G, held([4, 0, 7, 11], 0, 96), 0, 96)).toBe(true);
      expect(
        voiced(G, [...held([4, 0, 7, 11], 0, 48), ...held([5, 9, 0, 11], 48, 96)], 0, 96),
      ).toBe(false);
      expect(voiced(G, held([4, 0, 7, 11], 0, 93), 0, 96)).toBe(true);
      expect(voiced(G, held([0, 5, 9, 5], 0, 96), 0, 96)).toBe(false);
      expect(voiced({ root: 2, quality: 'm' }, held([9, 5, 0, 4], 0, 96), 0, 96)).toBe(false);
    }),
);

/** Places where the voices move on under a held chord name: the guitar's tone is not sung there, so the clash stays counted. */
const COUNTED = [
  '122 R L2 "ry"',
  '309 R L3 "Sav"',
  '315 S4 L1 "I" sung E 2.00b guitar F',
  '423 S2 L7 "er,"',
  '532 S1 L5 "meas"',
  '574 S1 L3 "help"',
  '611 S4 L1 "duced"',
  '656 S1 L1 "cend"',
];

/** Places where the voices sound every tone of the guitar's chord through the sung note. */
const CLEARED = ['47 S4 L1 "ly"', '221 S3 L2 "He"', '474 R L3 "how"'];

it.effect(
  "counts a clash where the voices move on under a held chord name, and none where they sound the guitar's chord",
  () =>
    Effect.gen(function* () {
      const sources = yield* decodeSourceText(read('source-text.json'));
      const orders = yield* decodeOrders(read('fixes/refrains.json'));
      const numbers = new Set([...COUNTED, ...CLEARED].map((place) => Number(place.split(' ')[0])));
      const kept: string[] = [];
      for (const row of sources.hymns.filter((h) => numbers.has(h.number))) {
        kept.push(...(yield* keptOf({ ...row, name: row.title }, orders)));
      }
      const found = (place: string) => kept.some((text) => text.startsWith(`${place} `));
      expect(COUNTED.filter((place) => !found(place))).toEqual([]);
      expect(CLEARED.filter(found)).toEqual([]);
    }),
);

for (const [from, to, ceiling] of RANGES)
  it.effect(
    `no guitar name clashes where it is placed with a held note that no full chord clashes with: ${from}-${to}`,
    () =>
      Effect.gen(function* () {
        const sources = yield* decodeSourceText(read('source-text.json'));
        const orders = yield* decodeOrders(read('fixes/refrains.json'));
        const tally: Tally = {
          made: [],
          places: new Set(),
          kept: 0,
          plain: 0,
          even: 0,
          unplayed: 0,
          keptOff: 0,
        };
        for (const row of sources.hymns.filter((h) => h.number >= from && h.number <= to)) {
          yield* tallyHymn({ ...row, name: row.title }, orders, tally);
        }
        yield* Console.log(
          `guitar-fit ${from}-${to}: ${tally.made.length} clashes a rename makes (${tally.places.size} places shown); ${tally.kept} kept that the plain names make too (${tally.keptOff} on evenly timed or unplayed lines), of the ${tally.plain} they make; ${tally.even} evenly timed and ${tally.unplayed} unplayed lines read`,
        );
        expect(tally.made).toEqual([]);
        expect(tally.kept).toBeLessThanOrEqual(ceiling);
      }),
  );
