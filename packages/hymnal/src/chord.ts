/**
 * Chords as a hymn stores them: a root and an optional bass, each a degree
 * above the key's tonic in semitones, and a quality. A chord is spelled only
 * against a key, so transposing a hymn changes its key and nothing else.
 */

import { Schema } from 'effect';

/** Semitones above the tonic, 0..11. */
export const Degree = Schema.Int.check(Schema.isBetween({ minimum: 0, maximum: 11 }));
export type Degree = typeof Degree.Type;

export const Quality = Schema.Literals([
  '',
  'm',
  '7',
  'm7',
  'maj7',
  '6',
  'm6',
  'dim',
  'dim7',
  'm7b5',
  'aug',
  'sus4',
  'sus2',
  '7sus4',
]);
export type Quality = typeof Quality.Type;

export const Chord = Schema.Struct({
  root: Degree,
  quality: Quality,
  bass: Schema.optional(Degree),
});
export type Chord = typeof Chord.Type;

type Table = ReadonlyArray<readonly [Quality, ReadonlyArray<number>]>;

/** Each quality's intervals above its root, in semitones, every note sounding. */
const COMPLETE: Table = [
  ['', [0, 4, 7]],
  ['m', [0, 3, 7]],
  ['7', [0, 4, 7, 10]],
  ['m7', [0, 3, 7, 10]],
  ['maj7', [0, 4, 7, 11]],
  ['6', [0, 4, 7, 9]],
  ['m6', [0, 3, 7, 9]],
  ['dim', [0, 3, 6]],
  ['dim7', [0, 3, 6, 9]],
  ['m7b5', [0, 3, 6, 10]],
  ['aug', [0, 4, 8]],
  ['sus4', [0, 5, 7]],
  ['sus2', [0, 2, 7]],
  ['7sus4', [0, 5, 7, 10]],
];

/** The complete chords, and those four voices sound with the fifth left out. */
const INTERVALS: Table = [
  ...COMPLETE,
  ['7', [0, 4, 10]],
  ['m7', [0, 3, 10]],
  ['', [0, 4]],
  ['m', [0, 3]],
  ['', [0, 7]],
];

/**
 * The readings of a set no chord names: complete chords, and no suspension.
 * A set that names a chord only with a note left out already holds a passing
 * tone; reading the rest as a suspension would name the passing tone.
 */
const READINGS: Table = COMPLETE.filter(([quality]) => !quality.includes('sus'));

const mod12 = (n: number) => ((n % 12) + 12) % 12;

/** A set of pitch classes as twelve bits, bit n for pitch class n: equal sets, equal masks. */
const maskOf = (pitches: Iterable<number>, above = 0) => {
  let mask = 0;
  for (const pitch of pitches) mask |= 1 << mod12(above + pitch);
  return mask;
};

/**
 * Names the chord four voices sound: pitch classes (0 = C) and the lowest,
 * relative to a tonic. The bass is tried as the root first, so a chord in
 * root position is never read as an inversion of another. Sets no quality
 * matches, such as a passing tone against a held chord, are undefined.
 */
export const fromPitches = (
  pitchClasses: Iterable<number>,
  bass: number,
  tonic: number,
): Chord | undefined => named(pitchClasses, bass, tonic, INTERVALS);

const named = (
  pitchClasses: Iterable<number>,
  bass: number,
  tonic: number,
  table: Table,
): Chord | undefined => {
  const pcs = [...new Set([...pitchClasses].map(mod12))];
  const key = maskOf(pcs);
  const roots = [mod12(bass), ...pcs.filter((pc) => pc !== mod12(bass))];
  for (const root of roots) {
    for (const [quality, intervals] of table) {
      if (maskOf(intervals, root) !== key) continue;
      const chord: Chord = { root: mod12(root - tonic), quality };
      return root === mod12(bass) ? chord : { ...chord, bass: mod12(bass - tonic) };
    }
  }
  return undefined;
};

/**
 * Names a set of keys (MIDI note numbers) by the chord its notes above the
 * bass make, when that is a complete chord (no suspension) the bass is not in: the chord
 * over the bass (D-flat over E-flat). Undefined otherwise.
 */
export const overBass = (keys: readonly number[], tonic: number): Chord | undefined => {
  const bass = Math.min(...keys);
  const above = keys.filter((key) => key !== bass);
  const upper = [...new Set(above.map(mod12))];
  if (upper.length < 3 || upper.includes(mod12(bass))) return undefined;
  const chord = named(upper, Math.min(...above), tonic, READINGS);
  return chord === undefined
    ? undefined
    : { root: chord.root, quality: chord.quality, bass: mod12(bass - tonic) };
};

/**
 * Names a set of keys by the complete chord (no suspension) it makes with one note other
 * than the bass left out (a passing tone over a held chord), when exactly
 * one such chord exists; of several, the chord `sounding` before, when it is
 * one of them. Undefined otherwise.
 */
export const withoutOne = (
  keys: readonly number[],
  tonic: number,
  sounding: Chord | undefined,
): Chord | undefined => {
  const bass = Math.min(...keys);
  const pcs = [...new Set(keys.map(mod12))];
  const found: Chord[] = [];
  for (const left of pcs.filter((pc) => pc !== mod12(bass))) {
    const rest = pcs.filter((pc) => pc !== left);
    const chord = rest.length >= 3 ? named(rest, bass, tonic, READINGS) : undefined;
    if (chord !== undefined && !found.some((c) => equals(c, chord))) found.push(chord);
  }
  if (found.length === 1) return found[0];
  return sounding !== undefined && found.some((c) => equals(c, sounding)) ? sounding : undefined;
};

export const equals = (a: Chord, b: Chord): boolean =>
  a.root === b.root && a.quality === b.quality && a.bass === b.bass;

/**
 * The chord a guitarist plays for it: the bass note dropped, sixths and
 * major sevenths played as triads, and a diminished triad played as the
 * dominant seventh it stands in for (E dim over G in F is C7).
 */
export const simplify = (chord: Chord): Chord => {
  const { root, quality } = chord;
  switch (quality) {
    case 'dim':
      return { root: mod12(root - 4), quality: '7' };
    case 'maj7':
    case '6':
      return { root, quality: '' };
    case 'm6':
      return { root, quality: 'm' };
    default:
      return { root, quality };
  }
};

/** What a guitarist names a chord by: the chords around it. */
export interface Around {
  /** The chord before it, as the voices sound it. */
  readonly before: Chord | undefined;
  /** The chord after it, as the guitar names it. */
  readonly next: Chord | undefined;
  /** The bass under the chord after it. */
  readonly nextBass: number | undefined;
  /** Its bass holds from the chord before it or into the chord after. */
  readonly held: boolean;
  /** The bass the harmony moves to next: the first later chord's on another bass. */
  readonly onward: number | undefined;
  /** The root the guitar names that later chord by. */
  readonly onwardRoot: number | undefined;
  /** A chord on its own root (not itself) sounds before the harmony moves to that bass: it decorates that chord. */
  readonly returns: boolean;
}

const DOMINANT: ReadonlySet<Quality> = new Set(['', '7', 'sus4', '7sus4']);

/**
 * The chord a bass stands for when the voices above it name another: the
 * triad on the bass, with the seventh when the voices sound it (F#m over A
 * is A; C minor over F is F7). Undefined when the voices hold neither its
 * third nor its seventh (G over C sounds only C's major seventh and ninth),
 * or when they sound a semitone from its fifth and not the fifth (D over
 * B-flat holds F#: B-flat's F would sound against it).
 */
export const onBass = (chord: Chord): Chord | undefined => {
  const bass = chord.bass ?? chord.root;
  const above = new Set(intervalsOf(chord.quality).map((i) => mod12(chord.root + i - bass)));
  const seventh = above.has(10);
  const major = above.has(4);
  if (!seventh && !major && !above.has(3)) return undefined;
  if ((above.has(6) || above.has(8)) && !above.has(7)) return undefined;
  return {
    root: bass,
    quality: major ? (seventh ? '7' : '') : seventh ? (above.has(3) ? 'm7' : '7') : 'm',
  };
};

/**
 * The chord a guitarist plays for a chord among others: named by its place
 * as below, else as `simplify` names it.
 * - A half-diminished set (Bm7b5, or Dm6, its same notes) is the dominant
 *   seventh a major third below it, its ninth left out, when the harmony
 *   goes on to that dominant or, over any bass but the sixth chord's root,
 *   a fourth above it (Bm7b5 to C is G7).
 * - A diminished seventh is the dominant seventh of the bass it leads to,
 *   one of its notes a semitone below that bass, when the harmony goes on to
 *   the chord on that bass (G dim7 to A-flat is E-flat 7); one that leaves
 *   and returns to a chord on its root decorates it and stays.
 * - A suspended seventh or an augmented chord is the chord on its root it
 *   resolves to; its seventh when the harmony goes on a fourth up; else its
 *   triad.
 * - A second-inversion triad that comes from another chord and goes on to
 *   the major or seventh chord on its bass is that chord (G/D to D7 is D7,
 *   the cadential six-four); one between two chords on its bass is their
 *   neighbor (I, IV over I, I) and stays.
 * - Over a bass that holds, a minor chord over its third and a chord over a
 *   bass outside it are the chord on the bass (`onBass`).
 */
export const strum = (chord: Chord, around: Around): Chord =>
  halfDiminished(chord, around) ??
  diminished(chord, around) ??
  resolving(chord, around) ??
  sixFour(chord, around) ??
  heldBass(chord, around) ??
  simplify(chord);

/** A half-diminished set as the dominant seventh it is the upper notes of, where the harmony takes it so. */
const halfDiminished = (chord: Chord, { next }: Around): Chord | undefined => {
  const { root, quality } = chord;
  const half = quality === 'm7b5' ? root : quality === 'm6' ? mod12(root - 3) : undefined;
  if (half === undefined || next === undefined) return undefined;
  const dominant = mod12(half - 4);
  const bass = chord.bass ?? root;
  const resolves = next.root === mod12(dominant + 5) && bass !== mod12(half + 3);
  return next.root === dominant || resolves ? { root: dominant, quality: '7' } : undefined;
};

/** A diminished seventh as the dominant seventh of the bass it leads to. */
const diminished = (
  { root, quality }: Chord,
  { onward, onwardRoot, returns }: Around,
): Chord | undefined => {
  if (quality !== 'dim7' || onward === undefined || returns || onwardRoot !== onward) {
    return undefined;
  }
  const leading = mod12(onward - 1);
  return intervalsOf('dim7').some((i) => mod12(root + i) === leading)
    ? { root: mod12(onward + 7), quality: '7' }
    : undefined;
};

/** A suspended seventh or an augmented chord as the chord on its root it resolves to. */
const resolving = ({ root, quality }: Chord, { next }: Around): Chord | undefined => {
  if (quality !== '7sus4' && quality !== 'aug') return undefined;
  const up = next === undefined ? undefined : mod12(next.root - root);
  if (next !== undefined && up === 0) return next;
  return { root, quality: up === 5 ? '7' : '' };
};

/** A cadential six-four as the chord on its bass it goes on to. */
const sixFour = (chord: Chord, { before, next, nextBass }: Around): Chord | undefined => {
  const { root, quality, bass } = chord;
  if (bass === undefined || (quality !== '' && quality !== 'm') || mod12(bass - root) !== 7) {
    return undefined;
  }
  const arrives = before === undefined || before.root !== bass;
  const resolves =
    next !== undefined && next.root === bass && nextBass === bass && DOMINANT.has(next.quality);
  return arrives && resolves ? next : undefined;
};

/** Over a held bass, a minor chord over its third or a chord over a bass outside it as the chord on the bass. */
const heldBass = (chord: Chord, { held }: Around): Chord | undefined => {
  const { root, quality, bass } = chord;
  if (bass === undefined || !held) return undefined;
  const interval = mod12(bass - root);
  const overThird = (quality === 'm' || quality === 'm7') && interval === 3;
  const outside = !intervalsOf(quality).includes(interval);
  return overThird || outside ? onBass(chord) : undefined;
};

/**
 * Whether a chord sounds a semitone against a sung note it does not hold
 * (degrees above the same tonic): a third under a sung fourth, a fifth under
 * a sung augmented fifth.
 */
export const clashes = (chord: Chord, sung: number): boolean =>
  against(
    intervalsOf(chord.quality).map((i) => mod12(chord.root + i)),
    sung,
  );

/** Whether a chord holds a sung note among its own (degrees above the same tonic). */
export const holds = (chord: Chord, sung: number): boolean =>
  intervalsOf(chord.quality).some((i) => mod12(chord.root + i) === mod12(sung));

/** As `clashes`, the bass counted among the chord's notes: the chord as it sounds, over its bass. */
export const clashesVoiced = (chord: Chord, sung: number): boolean =>
  against(
    [
      ...intervalsOf(chord.quality).map((i) => mod12(chord.root + i)),
      ...(chord.bass === undefined ? [] : [mod12(chord.bass)]),
    ],
    sung,
  );

const against = (notes: readonly number[], sung: number): boolean => {
  const at = mod12(sung);
  return !notes.includes(at) && (notes.includes(mod12(at + 1)) || notes.includes(mod12(at - 1)));
};

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const NATURAL = [0, 2, 4, 5, 7, 9, 11] as const;

/** A degree as letter steps above the tonic's letter: the names hymn keys use (b2, #4, b6, b7). */
const STEPS = [0, 1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6] as const;

/** The major keys a key signature names, from seven flats to seven sharps. */
const MAJOR_BY_FIFTHS = [
  'Cb',
  'Gb',
  'Db',
  'Ab',
  'Eb',
  'Bb',
  'F',
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
] as const;

/** The minor keys a key signature names, from seven flats to seven sharps. */
const MINOR_BY_FIFTHS = [
  'Ab',
  'Eb',
  'Bb',
  'F',
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
  'G#',
  'D#',
  'A#',
] as const;

/**
 * A key, as a key signature names it: one of the 15 major and 15 minor keys
 * from seven flats to seven sharps. A key no signature writes (E# major,
 * Db minor) is no key here, so every degree of every key spells with at most
 * two accidentals.
 */
export const Key = Schema.Union([
  Schema.Struct({ tonic: Schema.Literals(MAJOR_BY_FIFTHS), minor: Schema.Literal(false) }),
  Schema.Struct({ tonic: Schema.Literals(MINOR_BY_FIFTHS), minor: Schema.Literal(true) }),
]);
export type Key = typeof Key.Type;

const letterIndex = (name: string) => LETTERS.findIndex((letter) => letter === name[0]);

/** The pitch class of a spelled note: "Db" is 1. */
export const pitchClass = (name: string): number => {
  const natural = NATURAL[letterIndex(name)] ?? 0;
  const accidentals = [...name.slice(1)].reduce(
    (n, c) => n + (c === '#' ? 1 : c === 'b' ? -1 : 0),
    0,
  );
  return mod12(natural + accidentals);
};

/** A note on a letter (an index into the letters, any octave) at a pitch class: its accidentals come from the difference. */
const written = (letter: number, pc: number): string => {
  const at = ((letter % 7) + 7) % 7;
  const offset = mod12(pc - (NATURAL[at] ?? 0));
  const accidental = offset === 0 ? '' : offset <= 2 ? '#'.repeat(offset) : 'b'.repeat(12 - offset);
  return `${LETTERS[at]}${accidental}`;
};

/** The degree, above a minor tonic, of its relative major's tonic: B-flat is 3 above G. */
const MINOR_TO_MAJOR = 3;

/**
 * The major key whose signature a key writes, and the degree above its tonic
 * of the key's own tonic: a major key is its own (0); a minor key is its
 * relative major (G minor: B-flat major, 9).
 */
const signatureOf = (key: Key): { readonly home: Key; readonly from: number } =>
  key.minor
    ? {
        home: keyFromSignature(MINOR_BY_FIFTHS.indexOf(key.tonic) - 7, false),
        from: 12 - MINOR_TO_MAJOR,
      }
    : { home: key, from: 0 };

/**
 * Spells the note a degree above a key's tonic, by letter steps from the
 * major key its signature writes, so a minor key spells as its relative major
 * does (E-flat in E minor as in G major) and each key keeps its own accidentals.
 */
export const spell = (key: Key, degree: number): string => {
  const { home, from } = signatureOf(key);
  return written(
    letterIndex(home.tonic) + (STEPS[mod12(from + degree)] ?? 0),
    mod12(pitchClass(home.tonic) + from + degree),
  );
};

/** Letter steps above a chord's root for each interval in it: a third is two letters up, a fifth four, a seventh six. */
const INTERVAL_STEPS = [0, 1, 1, 2, 2, 3, 4, 4, 4, 5, 6, 6] as const;
const intervalSteps = (quality: Quality, interval: number) =>
  quality === 'dim7' && interval === 9 ? 6 : (INTERVAL_STEPS[interval] ?? 0);

const intervalsOf = (quality: Quality): ReadonlyArray<number> =>
  COMPLETE.find(([q]) => q === quality)?.[1] ?? [0];

/** The diminished qualities: built on a leading tone, the note a semitone below the chord it leads to. */
const DIMINISHED: ReadonlySet<Quality> = new Set(['dim', 'dim7', 'm7b5']);

/**
 * The degrees of a major key a diminished chord stands on as a raised
 * degree, the leading tone of the chord above it: #1 (to ii), #2 (to iii),
 * #5 (to vi). Its root takes the letter of the degree below, sharpened.
 */
const RAISED: ReadonlySet<number> = new Set([1, 3, 8]);

/** The letter, as steps above a major tonic's, a chord's root is written on. */
const rootSteps = (chord: Chord): number => {
  const degree = mod12(chord.root);
  const raised = DIMINISHED.has(chord.quality) && RAISED.has(degree);
  return STEPS[raised ? degree - 1 : degree] ?? 0;
};

/** How each quality is written after its root. */
const SUFFIX: Record<Quality, string> = {
  '': '',
  m: 'm',
  '7': '7',
  m7: 'm7',
  maj7: 'maj7',
  '6': '6',
  m6: 'm6',
  dim: 'dim',
  dim7: 'dim7',
  m7b5: 'm7b5',
  aug: '+',
  sus4: 'sus4',
  sus2: 'sus2',
  '7sus4': '7sus4',
};

/** Whether a guitarist reads a note's name as another note's: a double sharp or flat, Fb, E#, B# or Cb. */
const awkward = (name: string): boolean =>
  name.length > 2 || ['Fb', 'E#', 'B#', 'Cb'].includes(name);

/**
 * A note's name as a guitarist plays it: the name itself, unless it is
 * awkward; then the natural on its pitch (Ebb is D, Fb is E, B# is C), else
 * the sharp or flat it leaned to (C## is D, E## is F#, Fbb is Eb).
 */
const plainly = (name: string): string => {
  if (!awkward(name)) return name;
  const pc = pitchClass(name);
  const natural = NATURAL.findIndex((n) => n === pc);
  if (natural >= 0) return written(natural, pc);
  const below = NATURAL.findIndex((n) => n === mod12(pc - 1));
  return written(name.includes('#') ? below : below + 1, pc);
};

/**
 * A chord's symbol in a key: "Gm7/Bb". It is spelled in the major key the
 * key's signature writes, so a minor key and its relative major name every
 * chord alike (E-flat in E minor as in G major). The root is spelled from its
 * degree there (a diminished chord on a raised degree from the degree below,
 * G#dim in G, F#dim in G minor); a bass that is one of the chord's notes is
 * spelled from the root's letter by its interval (G/B in E-flat, not G/Cb),
 * any other from the key. Root and bass are then each named as a guitarist
 * plays them (`plainly`), in every key, its own chords too, the other part
 * kept as written: E7/B, not Fb7/Cb; B/Eb in E-flat minor, not Cb/Eb.
 */
export const format = (chord: Chord, key: Key): string => {
  const { home, from } = signatureOf(key);
  const pc = (degree: number) => mod12(pitchClass(key.tonic) + degree);
  const steps = letterIndex(home.tonic) + rootSteps({ ...chord, root: mod12(from + chord.root) });
  const symbol = `${plainly(written(steps, pc(chord.root)))}${SUFFIX[chord.quality]}`;
  if (chord.bass === undefined) return symbol;
  const interval = mod12(chord.bass - chord.root);
  const member = intervalsOf(chord.quality).includes(interval)
    ? written(steps + intervalSteps(chord.quality, interval), pc(chord.bass))
    : undefined;
  const bass = member !== undefined && member.length <= 3 ? member : spell(key, chord.bass);
  return `${symbol}/${plainly(bass)}`;
};

/** The key a MIDI key signature names. */
export const keyFromSignature = (fifths: number, minor: boolean): Key => {
  const at = Math.max(-7, Math.min(7, fifths)) + 7;
  return minor
    ? { tonic: MINOR_BY_FIFTHS[at] ?? 'A', minor }
    : { tonic: MAJOR_BY_FIFTHS[at] ?? 'C', minor };
};

/**
 * The key on a tonic pitch class (0 = C), as a signature names it: the
 * spelling with fewer accidentals in its signature (Db major, C# minor), and
 * F# major and Eb minor where the two spellings tie, the names a guitarist's
 * chart writes; a minor key's chords are still spelled on its own signature
 * (Eb minor's as G-flat major's).
 */
export const keyOnPitch = (pc: number, minor: boolean): Key => {
  const names: readonly string[] = minor ? MINOR_BY_FIFTHS : MAJOR_BY_FIFTHS;
  const tied = minor ? 'Eb' : 'F#';
  const at = names
    .map((tonic, i) => ({ tonic, fifths: Math.abs(i - 7) }))
    .filter(({ tonic }) => pitchClass(tonic) === mod12(pc))
    .toSorted(
      (a, b) => a.fifths - b.fifths || Number(b.tonic === tied) - Number(a.tonic === tied),
    )[0];
  const index = names.indexOf(at?.tonic ?? '');
  return keyFromSignature(index < 0 ? 0 : index - 7, minor);
};

/** The minor key a major key's signature also names (B-flat major: G minor); a minor key is its own. */
export const relativeMinor = (key: Key): Key =>
  key.minor ? key : keyFromSignature(MAJOR_BY_FIFTHS.indexOf(key.tonic) - 7, true);

/** A chord's degrees counted from a tonic `semitones` above the one they were counted from. */
export const rebase = (chord: Chord, semitones: number): Chord => {
  const root = mod12(chord.root - semitones);
  return chord.bass === undefined
    ? { root, quality: chord.quality }
    : { root, quality: chord.quality, bass: mod12(chord.bass - semitones) };
};
