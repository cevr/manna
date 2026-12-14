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

/**
 * Whether the voices sound every tone of a guitar chord with the sung note
 * (`sung`), in one full chord over it: the semitone the guitar sounds
 * against the note is the voices' own, and the guitar adds no tone the music
 * lacks (G under the tune's F# where alto, tenor and bass sing G, B and D).
 */
const voiced = (chord: Chord.Chord, under: readonly Chord.Chord[], sung: number) =>
  under.some((full) => {
    const tones = tonesOf(full);
    return tones.includes(mod12(sung)) && tonesOf(chord).every((tone) => tones.includes(tone));
  });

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
const clashesOf = (hymn: Hymn, melody: readonly Note[]): Clash[] => {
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
      const voices = under.map((f) => f.chord);
      const against = guitar.filter(
        (g) =>
          overlap(g, note) >= half && clashes(g.chord, degree) && !voiced(g.chord, voices, degree),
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

/** Adds one hymn's clashes to the tally: those a rename makes, and those the plain guitar makes too. */
const tallyHymn = (
  row: Parameters<typeof sourceOf>[0],
  orders: Parameters<typeof sourceOf>[2],
  tally: Tally,
) =>
  Effect.gen(function* () {
    const bytes = readFileSync(`${data}midi/${padded(row.number)}.mid`);
    const source = yield* sourceOf(row, bytes, orders);
    const shown = yield* decode(read(`sdah-1985/${padded(row.number)}.json`));
    const modes = yield* compilePlacements(source);
    const plain = yield* compilePlacements(source, 'plain');
    const { score } = Sung.of(yield* Midi.parse(bytes), shown.verses.text);
    const scale = (tick: number) => Math.round((tick * PER_BEAT) / score.ticksPerBeat);
    const melody = score.melody.map((note) => ({
      start: scale(note.start),
      end: scale(note.end),
      key: note.key,
    }));
    countLines(shown, tally);
    for (const [reading, hymn, against] of [
      ['beat', shown, plain.beat],
      ['simpler', modes.simpler, plain.simpler],
      ['file', modes.file, plain.file],
    ] as const) {
      tallyReading(reading, clashesOf(hymn, melody), clashesOf(against, melody), tally);
    }
  });

/**
 * Each range with the most clashes its shown reading may keep, each one the
 * plain guitar makes with the same chord at the same note: the placement's
 * own (it moves a chord the voices play there to the strong beat), counted
 * where a change first stayed put rather than leave the chord before it
 * clashing with a held note (`Placement.leavesClash`). The ceiling only falls.
 */
const RANGES = [
  [1, 175, 149],
  [176, 350, 273],
  [351, 520, 233],
  [521, 695, 88],
] as const;

it.effect(
  'takes no guitar chord the voices sound with the sung note for a clash, and keeps one that adds a tone',
  () =>
    Effect.sync(() => {
      const G: Chord.Chord = { root: 0, quality: '' };
      expect(voiced(G, [{ root: 0, quality: 'maj7', bass: 4 }], 11)).toBe(true);
      expect(voiced(G, [{ root: 5, quality: '', bass: 0 }], 5)).toBe(false);
      expect(voiced({ root: 2, quality: 'm' }, [{ root: 5, quality: 'maj7', bass: 9 }], 4)).toBe(
        false,
      );
      expect(voiced(G, [{ root: 0, quality: 'dim' }], 6)).toBe(false);
      expect(voiced(G, [G], 11)).toBe(false);
      expect(
        voiced(
          G,
          [
            { root: 0, quality: 'maj7' },
            { root: 7, quality: '' },
          ],
          11,
        ),
      ).toBe(true);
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
