import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import * as Chord from './chord.js';
import { compiled } from './compiled-fixture.js';
import { type Hymn, PER_BEAT, type Syllable, sung, type Timing } from './hymn.js';
import * as Midi from './midi.js';
import * as Placement from './placement.js';
import * as Sung from './sung.js';
import * as Tune from './tune.js';

/** A fixed-seed source of numbers in [0, 1) (mulberry32), so each run draws the same lines. */
const seeded = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Every meter the hymnal's files carry. */
const METERS = [
  [4, 4],
  [3, 4],
  [2, 4],
  [2, 2],
  [6, 8],
  [9, 8],
  [12, 8],
  [4, 8],
  [3, 8],
  [3, 2],
  [4, 2],
  [1, 2],
  [6, 4],
  [9, 4],
] as const;

const QUALITIES: readonly Chord.Quality[] = ['', 'm', '7', 'sus4', 'dim'];

/** Eight ticks a quarter, so a bar is at most 64 ticks and every tick can be looked at. */
const TPB = 8;
const SLACK = TPB / 16;

interface Drawn {
  readonly line: Placement.Line;
  readonly grid: Placement.Grid;
}

/** One line on one or two meters: syllables on eighths, changes on syllables or between. */
const draw = (random: () => number): Drawn => {
  const int = (n: number) => Math.floor(random() * n);
  const pick = <A>(items: readonly A[]): A => items[int(items.length)] as A;
  const meter = (tick: number) => {
    const [numerator, denominator] = pick(METERS);
    return { tick, numerator, denominator };
  };
  const meters = random() < 0.2 ? [meter(0), meter(TPB * (2 + int(8)))] : [meter(0)];
  const grid: Placement.Grid = { ticksPerBeat: TPB, meters, tonic: int(12) };
  const syllables: Placement.Syllable[] = [];
  let tick = (TPB / 2) * int(8);
  for (let k = 0, count = 1 + int(10); k < count; k++) {
    const gap = (TPB / 2) * (1 + int(4));
    syllables.push({
      start: tick,
      length: gap - (random() < 0.3 ? TPB / 2 : 0),
      key: 60 + int(12),
    });
    tick += gap;
  }
  const until = tick;
  const chord = () => ({ root: int(12), quality: pick(QUALITIES) });
  const changes: Placement.Change[] = [];
  syllables.forEach((s, k) => {
    const next = syllables[k + 1]?.start ?? until;
    if (k > 0 && random() < 0.5) return;
    changes.push({ syllable: k, at: 0, chord: chord() });
    if (random() < 0.3 && next - s.start > TPB / 2)
      changes.push({ syllable: k, at: TPB / 2, chord: chord() });
  });
  const before = random() < 0.7 ? chord() : undefined;
  const held = syllables.flatMap((s) =>
    s.length >= TPB / 2 && s.key !== undefined && random() < 0.6
      ? [{ start: s.start, end: s.start + s.length, key: s.key }]
      : [],
  );
  return { line: { syllables, changes, until, before, held }, grid };
};

/**
 * Whether a change's move from `from` to `to` leaves the chord before it
 * sounding a semitone against a held note for half a beat or more, where its
 * own chord would not: found note by note, apart from the module.
 */
const leftClashing = (
  line: Placement.Line,
  grid: Placement.Grid,
  i: number,
  from: number,
  to: number,
) => {
  const left = i === 0 ? line.before : line.changes[i - 1]?.chord;
  const own = line.changes[i]?.chord;
  if (left === undefined || own === undefined) return false;
  return (line.held ?? []).some((note) => {
    let over = 0;
    for (let t = Math.max(from, note.start); t < Math.min(to, note.end); t++) over++;
    const degree = note.key - grid.tonic;
    return (
      over >= TPB / 2 && Chord.clashesVoiced(left, degree) && !Chord.clashesVoiced(own, degree)
    );
  });
};

/** Every strong beat's tick strictly between `from` and `to`, found tick by tick with `beatAt`. */
const strongBetween = (grid: Placement.Grid, from: number, to: number) => {
  const out: number[] = [];
  for (let t = Math.ceil(from + SLACK + 1e-9); t < to - SLACK; t++)
    if (Placement.beatAt(grid, t).strong) out.push(t);
  return out;
};

/** A change kept where it was: a line's opening chord with nothing different sounding before it. */
const opensHeld = (line: Placement.Line, change: Placement.Change) =>
  change.syllable === 0 &&
  change.at === 0 &&
  (line.before === undefined || Chord.equals(line.before, change.chord));

/** Why a line's placed changes break R1, or nothing. */
const breaches = (line: Placement.Line, grid: Placement.Grid): string[] => {
  const placed = Placement.apply('strong', line, grid);
  const out: string[] = [];
  if (placed.length !== line.changes.length)
    return [`${placed.length} changes for ${line.changes.length}`];
  placed.forEach((change, i) => {
    const was = line.changes[i];
    if (was === undefined) return;
    const at = `change ${i}`;
    if (!Chord.equals(change.chord, was.chord)) out.push(`${at}: another chord`);
    if (line.syllables[change.syllable] === undefined || change.at < 0)
      out.push(`${at}: off the line`);
    const from = Placement.tickOf(line, was);
    const to = Placement.tickOf(line, change);
    const next = line.changes[i + 1];
    const limit = Math.min(
      next === undefined ? line.until : Placement.tickOf(line, next),
      line.until,
    );
    if (to < from - SLACK) out.push(`${at}: moved earlier`);
    if (to > from + SLACK && to >= limit - SLACK) out.push(`${at}: moved onto or past its limit`);
    if (opensHeld(line, was)) {
      if (to !== from) out.push(`${at}: a held opening moved`);
      return;
    }
    out.push(...struck(line, grid, i, from, to, limit).map((why) => `${at}: ${why}`));
  });
  return out;
};

/** Why a change moved from `from` to `to` breaks R1's strong beat, or nothing. */
const struck = (
  line: Placement.Line,
  grid: Placement.Grid,
  i: number,
  from: number,
  to: number,
  limit: number,
): string[] => {
  const first = strongBetween(grid, from, limit)[0];
  const fromStrong = Placement.beatAt(grid, from).strong;
  if (!fromStrong && first !== undefined && leftClashing(line, grid, i, from, first))
    return to === from ? [] : ['moved, leaving the chord before it clashing'];
  const out: string[] = [];
  if (!fromStrong && first !== undefined && Math.abs(to - first) > SLACK)
    out.push(`at ${to}, not the strong beat at ${first}`);
  if (first === undefined && !fromStrong && to !== from)
    out.push('moved with no strong beat before its limit');
  if (to !== from && !Placement.beatAt(grid, to).strong) out.push('moved off a strong beat');
  if (fromStrong && to !== from) out.push('moved from a strong beat');
  return out;
};

/**
 * A melody that leans on a one-meter grid's strong beats: from each strong
 * beat to the next, one held note or a run of eighths, and each line ends on
 * a held note, so every syllable held two beats or more and every line's
 * last starts on a strong beat. The first line is one held note, so the
 * melody leans on two strong beats at least. With the first beat off the
 * strong beats in ticks (half a beat in a bar of one beat, each beat strong).
 */
const leaning = (grid: Placement.Grid, random: () => number) => {
  const strong: number[] = [];
  for (let t = 0; strong.length < 3 + Math.floor(random() * 9); t++)
    if (Placement.beatAt(grid, t).strong) strong.push(t);
  let beat = 1;
  while (!Placement.beatAt(grid, beat).on) beat++;
  const off = Placement.beatAt(grid, beat).strong ? beat / 2 : beat;
  const lines: Placement.Syllable[][] = [[]];
  strong.slice(0, -1).forEach((from, i) => {
    const to = strong[i + 1] ?? from;
    const line = lines.at(-1) ?? [];
    const ends = i === 0 || i === strong.length - 2 || random() < 0.3;
    if (ends || random() < 0.5) line.push({ start: from, length: to - from, key: undefined });
    else
      for (let t = from; t < to; t += TPB / 2)
        line.push({ start: t, length: TPB / 2, key: undefined });
    if (ends && i < strong.length - 2) lines.push([]);
  });
  return { lines, off };
};

describe('R1 over drawn lines', () => {
  it.effect(
    "keeps each line's chords in order, each moved to the first strong beat before its limit",
    () =>
      Effect.sync(() => {
        const random = seeded(20261024);
        const found: string[] = [];
        for (let n = 0; n < 1500 && found.length < 10; n++) {
          const { line, grid } = draw(random);
          for (const breach of breaches(line, grid)) found.push(`line ${n}: ${breach}`);
        }
        expect(found).toEqual([]);
      }),
  );

  it.effect(
    "confirms a grid a melody leans on, and not the same grid off the melody's strong beats",
    () =>
      Effect.sync(() => {
        const random = seeded(474259);
        const found: string[] = [];
        for (let n = 0; n < 400 && found.length < 10; n++) {
          const { grid } = draw(random);
          const one: Placement.Grid = { ...grid, meters: grid.meters.slice(0, 1) };
          const { lines, off } = leaning(one, random);
          const shifted = lines.map((line) => line.map((s) => ({ ...s, start: s.start + off })));
          const meter = `${one.meters[0]?.numerator}/${one.meters[0]?.denominator}`;
          if (!Placement.confirms(one, lines)) found.push(`melody ${n} in ${meter}: not confirmed`);
          if (Placement.confirms(one, shifted))
            found.push(`melody ${n} in ${meter}: confirmed a beat off`);
        }
        expect(found).toEqual([]);
      }),
  );

  it.effect(
    'confirms every grid its leans confirm whatever their first notes hold, and one a turn alone outvotes',
    () =>
      Effect.sync(() => {
        const random = seeded(20261220);
        const found: string[] = [];
        for (let n = 0; n < 400 && found.length < 10; n++) {
          const { grid } = draw(random);
          const one: Placement.Grid = { ...grid, meters: grid.meters.slice(0, 1) };
          const lines = Array.from({ length: 2 + Math.floor(random() * 6) }, (_, l) => {
            let at = l * 8 * TPB;
            return Array.from({ length: 2 + Math.floor(random() * 6) }, () => {
              const length = (1 + Math.floor(random() * 6)) * (TPB / 2);
              const first = (1 + Math.floor(random() * (length / (TPB / 2)))) * (TPB / 2);
              const s = { start: at, length, key: undefined, first };
              at += length;
              return s;
            });
          });
          const leans = lines.map((line) => line.map(({ first: _, ...s }) => s));
          if (Placement.confirms(one, leans) && !Placement.confirms(one, lines))
            found.push(`melody ${n}: its leans confirm the grid and its first notes undo it`);
        }
        const four: Placement.Grid = {
          ticksPerBeat: TPB,
          meters: [{ tick: 0, numerator: 4, denominator: 4 }],
          tonic: 0,
        };
        const at = (start: number, length: number, first = length): Placement.Syllable => ({
          start: start * TPB,
          length: length * TPB,
          key: undefined,
          first: first * TPB,
        });
        const turned = [
          [at(1, 1), at(2, 1)],
          [at(31, 2, 0.5), at(33, 1)],
        ];
        const leaned = turned.map((line) => line.map(({ first: _, ...s }) => s));
        expect({
          found,
          leaned: Placement.confirms(four, leaned),
          heard: Placement.confirms(four, turned),
        }).toEqual({ found: [], leaned: false, heard: true });
      }),
  );

  it.effect('finds the next strong beat as the beat grid reads each tick', () =>
    Effect.sync(() => {
      const random = seeded(7);
      const found: string[] = [];
      for (let n = 0; n < 800 && found.length < 10; n++) {
        const { grid } = draw(random);
        const from = Math.floor(random() * 200);
        const to = from + Math.floor(random() * 120);
        const want = strongBetween(grid, from, to)[0];
        const got = Placement.nextStrong(grid, from, to);
        const near = got !== undefined && want !== undefined && Math.abs(got - want) <= SLACK;
        if (!(got === want || near)) found.push(`(${from}, ${to}): ${got} for ${want}`);
      }
      expect(found).toEqual([]);
    }),
  );

  it.effect(
    'counts a bar of n/d as n d-th notes, bars counted on from where each meter starts',
    () =>
      Effect.sync(() => {
        const found: string[] = [];
        /** A bar's ticks: n notes of a d-th of a whole note, a whole note four quarters. */
        const barOf = ([n, d]: (typeof METERS)[number]) => (TPB * 4 * n) / d;
        for (const first of METERS)
          for (const second of METERS) {
            const [a, b] = [barOf(first), barOf(second)];
            const grid: Placement.Grid = {
              ticksPerBeat: TPB,
              meters: [
                { tick: 0, numerator: first[0], denominator: first[1] },
                { tick: 2 * a, numerator: second[0], denominator: second[1] },
              ],
              tonic: 0,
            };
            for (let t = 0; t < 2 * a + 3 * b; t++) {
              const want = t < 2 * a ? Math.floor(t / a) : 2 + Math.floor((t - 2 * a) / b);
              const got = Placement.beatAt(grid, t).bar;
              if (got === want) continue;
              found.push(
                `${first.join('/')} then ${second.join('/')} at ${t}: bar ${got}, not ${want}`,
              );
              break;
            }
          }
        expect(found.slice(0, 10)).toEqual([]);
      }),
  );
});

const MIDI = new URL('../data/midi/', import.meta.url).pathname;
const pad = (n: number) => String(n).padStart(3, '0');

interface Loaded {
  readonly hymn: Hymn;
  /** Its MIDI file's bytes. */
  readonly bytes: Uint8Array;
  readonly grid: Placement.Grid;
  /** Whether its melody confirms the file's bars, the grid R1 strikes on. */
  readonly confirmed: boolean;
}

/**
 * The time-signature events a MIDI file may hold: each `FF 58 04` run in its
 * bytes. A byte of 0xFF starts a meta event or sits inside one's data, so the
 * count is never short.
 */
const signatures = (bytes: Uint8Array) => {
  let count = 0;
  for (let i = bytes.indexOf(0xff); i !== -1; i = bytes.indexOf(0xff, i + 1))
    if (bytes[i + 1] === 0x58 && bytes[i + 2] === 0x04) count++;
  return count;
};

/** Each compiled hymn, with its file's meters in the timing's units. */
const loaded = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const hymns = yield* compiled;
  return yield* Effect.forEach(
    hymns,
    (hymn) =>
      Effect.gen(function* () {
        const bytes = yield* fs.readFile(`${MIDI}${pad(hymn.number)}.mid`);
        const meters = [{ tick: 0, ...hymn.meter }];
        if (signatures(bytes) > 1) {
          const midi = yield* Midi.parse(bytes);
          const units = (tick: number) => (tick * PER_BEAT) / midi.ticksPerBeat;
          meters.push(...midi.timeSignatures.slice(1).map((m) => ({ ...m, tick: units(m.tick) })));
        }
        const grid: Placement.Grid = { ticksPerBeat: PER_BEAT, meters, tonic: 0 };
        const confirmed = Placement.confirms(
          grid,
          Placement.judgedLines(hymn, melodyOf({ hymn, bytes })),
        );
        return { hymn, bytes, grid, confirmed } satisfies Loaded;
      }),
    { concurrency: 16 },
  );
});

/** One stored line on the timeline, in the timing's units, as R1 read it. */
interface Walked {
  readonly at: string;
  readonly line: Placement.Line;
  /** The last chord sung before it, when one was. */
  readonly held: Chord.Chord | undefined;
  /** The next sung line's start: the time the line owns, its rest included. */
  readonly next: number;
  /** Whether it is the first line of its laying, whose opening R1 never moves. */
  readonly opens: boolean;
  /** Whether its first printed syllable shows a chord as it starts. */
  readonly shows: boolean;
  /** Its full harmony's changes, each at its tick. */
  readonly full: ReadonlyArray<{ readonly tick: number; readonly chord: Chord.Chord }>;
  /** The last full chord sung before it, when one was. */
  readonly fullBefore: Chord.Chord | undefined;
}

type Sung = ReturnType<typeof sung>[number];

/**
 * Whether the line at `i` is stored where it is sung: a stanza's lines, and
 * the refrain's where it is stored from (after stanza 1, or after the last
 * stanza for a refrain sung after the last alone).
 */
const storedAt = (hymn: Hymn, all: readonly Sung[], timing: Timing): ((i: number) => boolean) => {
  const order = hymn.refrain?.order;
  const lastOnly = order === 'first-and-last' || order === 'after-last';
  const refrainAt = all.flatMap((line, i) =>
    line.verse === 'refrain' && line.line === 0 && timing.lines[i]?.played === true ? [i] : [],
  );
  const from = lastOnly ? refrainAt.at(-1) : refrainAt[0];
  const count = hymn.refrain?.part.lines.length ?? 0;
  return (i) =>
    all[i]?.verse !== 'refrain' || (from !== undefined && i >= from && i < from + count);
};

/** A line's placement input as the compiler read it: its sung syllables alone, a shared one carrying none. */
const inputOf = (
  syllables: readonly Syllable[],
  time: Timing['lines'][number],
  before: Chord.Chord | undefined,
): Placement.Line => {
  const sungAt = syllables.flatMap((s, k) => (s.notes > 0 ? [k] : []));
  const k = sungAt.at(-1) ?? -1;
  const last = syllables[k];
  const end =
    last === undefined
      ? time.until
      : (time.syllables[k] ?? time.start) + Math.round(last.beats * PER_BEAT);
  return {
    syllables: sungAt.map((k) => ({
      start: time.syllables[k] ?? 0,
      length: Math.round((syllables[k]?.beats ?? 0) * PER_BEAT),
      key: undefined,
    })),
    changes: sungAt.flatMap((k, j) =>
      (syllables[k]?.guitar ?? []).map((c) => ({
        syllable: j,
        at: Math.round(c.at * PER_BEAT),
        chord: c.chord,
      })),
    ),
    until: Math.min(end, time.until),
    before,
  };
};

/**
 * Every stored line where the file plays it, in sung order. Lines laid in
 * even shares or not played are left out: their times are not the notes'.
 */
const walked = ({ hymn }: Loaded): Walked[] => {
  const timing = hymn.timing;
  if (timing === undefined) return [];
  const all = sung(hymn);
  const stored = storedAt(hymn, all, timing);
  let held: Chord.Chord | undefined;
  let laid: Chord.Chord | undefined;
  let fullHeld: Chord.Chord | undefined;
  return all.flatMap((line, i): Walked[] => {
    const [before, opens] = [held, line.verse !== 'refrain' && line.line === 0];
    const syllables = line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : [];
    const last = syllables.flatMap((s) => s.guitar ?? []).at(-1)?.chord;
    const inLaying = opens ? undefined : laid;
    const fullBefore = fullHeld;
    held = last ?? held;
    laid = last ?? inLaying;
    fullHeld = syllables.flatMap((s) => s.full ?? []).at(-1)?.chord ?? fullHeld;
    const time = timing.lines[i];
    const kept =
      stored(i) && line.part._tag === 'Sung' && time !== undefined && time.played && !time.even;
    if (!kept || time.syllables.length !== syllables.length) return [];
    const verse = line.verse === 'refrain' ? 'refrain' : `stanza ${line.verse}`;
    return [
      {
        at: `${hymn.number} ${verse} line ${line.line}`,
        line: inputOf(syllables, time, inLaying),
        shows: syllables[0]?.guitar?.[0]?.at === 0,
        full: syllables.flatMap((s, k) =>
          (s.full ?? []).map((c) => ({
            tick: (time.syllables[k] ?? 0) + Math.round(c.at * PER_BEAT),
            chord: c.chord,
          })),
        ),
        fullBefore,
        held: before,
        next: time.until,
        opens,
      },
    ];
  });
};

/** The times are whole units: a change can sit a unit off the file's tick. */
const UNIT_SLACK = PER_BEAT / 16;

/** The melody of each hymn's sung file, the page's notes in it (`Tune.correct`), in the timing's units, each key a degree above its tonic. */
const melodies = new Map<number, Placement.Note[]>();
const melodyOf = ({ hymn, bytes }: Pick<Loaded, 'hymn' | 'bytes'>): Placement.Note[] => {
  const found = melodies.get(hymn.number);
  if (found !== undefined) return found;
  const read = Sung.of(Effect.runSync(Midi.parse(bytes)), hymn.verses.text).score;
  const score = Effect.runSync(Tune.correct(read, Tune.PAGE_TUNES.get(hymn.number) ?? []));
  const units = (tick: number) => Math.round((tick * PER_BEAT) / score.ticksPerBeat);
  const tonic = Chord.pitchClass(hymn.key.tonic);
  const melody = score.melody.map((note) => ({
    start: units(note.start),
    end: units(note.end),
    key: note.key - tonic,
  }));
  melodies.set(hymn.number, melody);
  return melody;
};

/**
 * The melody's notes in a stored line held half a beat or more that no full
 * chord over them clashes with: the full chord sung before the line, then each
 * of the line's, to the next.
 */
const heldIn = ({ line, full, fullBefore, next }: Walked, melody: readonly Placement.Note[]) => {
  const start = line.syllables[0]?.start ?? 0;
  const changes = [
    ...(fullBefore === undefined ? [] : [{ tick: -Infinity, chord: fullBefore }]),
    ...full,
  ];
  const spans = changes.map((f, i) => ({
    start: f.tick,
    end: changes[i + 1]?.tick ?? next,
    chord: f.chord,
  }));
  return melody.filter(
    (note) =>
      note.end > start &&
      note.start < next &&
      note.end - note.start >= PER_BEAT / 2 &&
      spans.every(
        (f) =>
          Math.min(f.end, note.end) <= Math.max(f.start, note.start) ||
          !Chord.clashesVoiced(f.chord, note.key),
      ),
  );
};

/**
 * Why a stored line breaks R1, or nothing. A change off the beat with a
 * strong beat before its limit breaks it unless the move there would leave
 * the chord before it clashing with a held note (`Placement.leavesClash`).
 */
const storedBreaches = (
  walk: Walked,
  grid: Placement.Grid,
  melody: () => readonly Placement.Note[],
): string[] => {
  const { at, line, held, next: owned, opens, shows } = walk;
  const out: string[] = [];
  const first = line.changes[0];
  const start = line.syllables[0]?.start ?? 0;
  if (!shows && !opens && held === undefined && first !== undefined)
    out.push(`${at}: its first syllable shows no chord and none sounds before it`);
  line.changes.forEach((change, i) => {
    const tick = Placement.tickOf(line, change);
    const next = line.changes[i + 1];
    const limit = Math.min(
      next === undefined ? line.until : Placement.tickOf(line, next),
      line.until,
    );
    if (tick < start - UNIT_SLACK || tick >= owned + UNIT_SLACK)
      out.push(`${at}: change ${i} out of its line`);
    if (i === 0 && (opens || opensHeld(line, change))) return;
    if (Placement.beatAt(grid, tick).strong) return;
    const strong = Placement.nextStrong(grid, tick + UNIT_SLACK, limit - UNIT_SLACK);
    if (strong === undefined) return;
    const left = i === 0 ? line.before : line.changes[i - 1]?.chord;
    const keep = { ...line, held: heldIn(walk, melody()) };
    if (!Placement.leavesClash(keep, grid, left, change.chord, tick, strong))
      out.push(`${at}: change ${i} off the beat, a strong beat before its limit`);
  });
  return out;
};

/**
 * The guitar changes of a stored line that R1 struck later than the file
 * plays them: a change after the line's first, on a strong beat of the
 * file's grid, where the full harmony does not change, to the chord the full
 * harmony already sounds (simplified) since its last change before. Placed
 * where the file plays it, a guitar chord changes with the full harmony or to
 * a chord the full harmony does not sound: none is found in the placement of
 * the hymns below before R1 struck any chord (measured).
 */
const lateChanges = ({ at, line, full }: Walked, grid: Placement.Grid): string[] =>
  line.changes.slice(1).flatMap((change, i) => {
    const tick = Placement.tickOf(line, change);
    if (!Placement.beatAt(grid, tick).strong) return [];
    if (full.some((f) => Math.abs(f.tick - tick) <= UNIT_SLACK)) return [];
    const sounding = full.filter((f) => f.tick < tick - UNIT_SLACK).at(-1);
    if (sounding === undefined || !Chord.equals(Chord.simplify(sounding.chord), change.chord))
      return [];
    return [`${at}: change ${i + 1} struck after the full harmony reached it`];
  });

describe('R1 over the compiled set', () => {
  it.effect(
    "judges the hymns whose files' bars their melodies do not confirm, the printed ones confirmed",
    () =>
      Effect.gen(function* () {
        const hymns = yield* loaded;
        const unconfirmed = hymns.filter((h) => !h.confirmed).map((h) => h.hymn.number);
        for (const n of [
          51, 127, 128, 245, 255, 259, 363, 396, 474, 489, 492, 540, 542, 547, 551, 634,
        ])
          expect(unconfirmed).toContain(n);
        expect(unconfirmed).not.toContain(373);
        expect(unconfirmed.length).toBeLessThan(120);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect(
    "confirms 423's bars and strikes its line 8 Gm after the sung Ab in stanzas 1, 3 and 4",
    () =>
      Effect.gen(function* () {
        const hymn = (yield* loaded).find((h) => h.hymn.number === 423);
        const gm = (stanza: number) => {
          const part = hymn?.hymn.stanzas[stanza];
          const syllable = part?._tag === 'Sung' ? part.lines[7]?.[1] : undefined;
          return (syllable?.guitar ?? []).map((c) => [c.at, c.chord.root, c.chord.quality]);
        };
        expect({ confirmed: hymn?.confirmed, gm: [0, 2, 3].map(gm) }).toEqual({
          confirmed: true,
          gm: [[[1, 4, 'm']], [[1, 4, 'm']], [[1, 4, 'm']]],
        });
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect("moves no guitar change of a hymn whose melody does not confirm its file's bars", () =>
    Effect.gen(function* () {
      const hymns = (yield* loaded).filter((h) => !h.confirmed);
      const late = hymns.flatMap((h) => {
        const found = walked(h).flatMap((w) => lateChanges(w, h.grid));
        return found.length === 0 ? [] : [{ n: h.hymn.number, found }];
      });
      const report = [
        `late changes by hymn: ${late.map(({ n, found }) => `${n}:${found.length}`).join(' ')}`,
        ...late.flatMap(({ found }) => found.slice(0, 1)),
      ];
      expect(late.length, report.join('\n')).toBe(0);
    }).pipe(Effect.provide(BunServices.layer)),
  );

  /** Stanza 1's lines of a compiled hymn, each its guitar changes as `[syllable, at]`. */
  const stanzaOne = (hymns: readonly Hymn[], n: number) => {
    const part = hymns.find((h) => h.number === n)?.stanzas[0];
    const lines = part?._tag === 'Sung' ? part.lines : [];
    return lines.map((line) => line.flatMap((s, k) => (s.guitar ?? []).map((c) => [k, c.at])));
  };

  it.effect(
    "keeps 474's guitar chords on the syllables its file plays them, a beat off its bars",
    () =>
      Effect.gen(function* () {
        const lines = stanzaOne(yield* compiled, 474);
        expect(lines.map((line) => line[0])).toEqual([
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0],
        ]);
        expect(lines[2]?.map(([k]) => k)).toEqual([0, 2]);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect("keeps 259's change at syllable 6 of its first line, its bars six quarters long", () =>
    Effect.gen(function* () {
      const line = stanzaOne(yield* compiled, 259)[0] ?? [];
      expect(line.filter(([k]) => k === 6)).toEqual([[6, 0]]);
    }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect(
    'puts every guitar change of every played sung line on a strong beat, or none comes before its limit',
    () =>
      Effect.gen(function* () {
        const hymns = yield* loaded;
        const lines = hymns.flatMap((h) => walked(h).map((w) => ({ w, h })));
        const changes = lines.reduce((sum, { w }) => sum + w.line.changes.length, 0);
        const found = lines.flatMap(({ w, h }) =>
          h.confirmed ? storedBreaches(w, h.grid, () => melodyOf(h)) : [],
        );
        expect(found.length, found.slice(0, 12).join('\n')).toBe(0);
        expect(lines.length).toBeGreaterThan(13_000);
        expect(changes).toBeGreaterThan(70_000);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect(
    "puts 373's refrain line 0 chords on syllables 3 and 7, as the owner strikes them",
    () =>
      Effect.gen(function* () {
        const hymn = (yield* compiled).find((h) => h.number === 373);
        const part = hymn?.refrain?.part;
        const line = part?._tag === 'Sung' ? part.lines[0] : undefined;
        const syllables = (line ?? []).flatMap((s, k) => (s.guitar ?? []).map(() => k));
        expect(syllables).toEqual([3, 7]);
      }).pipe(Effect.provide(BunServices.layer)),
  );
});
