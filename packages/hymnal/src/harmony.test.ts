import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import * as Chord from './chord.js';
import * as Harmony from './harmony.js';
import * as Midi from './midi.js';
import * as Fixture from './midi-fixture.js';
import * as Score from './score.js';

const [S, A, T, B] = Fixture.praiseToTheLord;
const bars = (voice: Fixture.Voice | undefined, from: number, to: number): Fixture.Voice => {
  const out: Array<readonly [number, number]> = [];
  let beat = 0;
  for (const note of voice ?? []) {
    if (beat >= from * 3 && beat < to * 3) out.push(note);
    beat += note[1];
  }
  return out;
};
/** As the hymnal's files are laid out: an intro of the first two bars, then each verse in full. */
const played = (voice: Fixture.Voice | undefined, verses: number) => [
  ...bars(voice, 0, 2),
  ...Array.from({ length: verses }, () => voice ?? []).flat(),
];

const praise = (layout: 'voices' | 'pairs') =>
  Effect.gen(function* () {
    const v = [S, A, T, B].map((voice) => played(voice, 2));
    const tracks =
      layout === 'voices'
        ? v.map((voice, i) => ({ name: i === 0 ? 'S A T B' : '', program: 5, voices: [voice] }))
        : [
            { name: 'SA TB', program: 5, voices: [v[0] ?? [], v[1] ?? []] },
            { program: 5, voices: [v[2] ?? [], v[3] ?? []] },
          ];
    const midi = yield* Midi.parse(Fixture.write({ meter: [3, 4], fifths: -1, tracks }));
    return Score.fromMidi(midi, 2);
  });

const written = (score: Score.Score, level: Harmony.Level) =>
  Harmony.onNotes(score, score.verses.spans[0]?.start ?? 0, score.verses.spans[0]?.end ?? 0, level)
    .map(({ changes }) =>
      changes.map((c) => `${c.offset > 0 ? '~' : ''}${Chord.format(c.chord, score.key)}`).join(' '),
    )
    .join(' | ');

describe('Score.fromMidi', () => {
  it.effect('finds the intro and the verses after it, with one track per voice or per pair', () =>
    Effect.gen(function* () {
      for (const layout of ['voices', 'pairs'] as const) {
        const score = yield* praise(layout);
        expect(score.key).toEqual({ tonic: 'F', minor: false });
        expect(score.beatsPerBar).toBe(3);
        expect(score.verses).toEqual({
          spans: [
            { start: 2 * 3 * 384, end: 8 * 3 * 384 },
            { start: 8 * 3 * 384, end: 14 * 3 * 384 },
          ],
          exact: true,
        });
        expect(score.melody.length).toBe(6 + 2 * 14);
      }
    }),
  );
});

describe('Score.findVerses', () => {
  /** A bar of 2/4 at 384 ticks per beat: the tunes here are in 2/4 unless a case says else. */
  const BAR = 2 * 384;

  it.effect(
    'finds verses played each in its own rhythm, each after the pause that ends the last',
    () =>
      Effect.sync(() => {
        const tune = [60, 62, 64, 65, 67, 65, 64, 62, 60];
        const verse = (split: boolean): Fixture.Voice =>
          tune.flatMap((key, i): Fixture.Voice => {
            if (split && i === 2)
              return [
                [key, 0.5],
                [key, 0.5],
              ];
            return [[key, i === 8 ? 3 : 1]];
          });
        const intro: Fixture.Voice = [
          [64, 1],
          [62, 1],
          [60, 3],
        ];
        let beat = 0;
        const melody = [...intro, ...verse(false), ...verse(true)].map(([key, beats]) => {
          const note = { key, start: beat * 384, end: (beat + beats) * 384, channel: 0 };
          beat += beats;
          return note;
        });
        const found = Score.findVerses(melody, 2, BAR);
        expect(found.exact).toBe(false);
        expect(found.spans.map((span) => span.start / 384)).toEqual([5, 16]);
      }),
  );

  const TUNE: Fixture.Voice = [
    [60, 1],
    [62, 1],
    [64, 1],
    [65, 2],
    [67, 1],
    [69, 1],
    [67, 1],
    [65, 1],
    [64, 1],
    [62, 4],
  ];
  /** The tune with note `p` split in two, for an extra syllable. */
  const splitAt = (tune: Fixture.Voice, p: number): Fixture.Voice =>
    tune.flatMap((note, i): Fixture.Voice =>
      i === p
        ? [
            [note[0], note[1] / 2],
            [note[0], note[1] / 2],
          ]
        : [note],
    );
  const file = (...voices: readonly Fixture.Voice[]) => {
    let beat = 0;
    return voices.flat().map(([key, beats]) => {
      const note = { key, start: beat * 384, end: (beat + beats) * 384, channel: 0 };
      beat += beats;
      return note;
    });
  };
  const startsOf = (verses: Score.Verses) => verses.spans.map((span) => span.start / 384);
  const INTRO = TUNE.slice(7);

  it.effect(
    'finds a verse in its own rhythm before verses that repeat exactly, not as part of the intro',
    () =>
      Effect.sync(() => {
        const melody = file(INTRO, splitAt(TUNE, 2), TUNE, TUNE);
        const found = Score.findVerses(melody, 3, BAR);
        expect(startsOf(found)).toEqual([6, 20, 34]);
        expect(found.exact).toBe(false);
      }),
  );

  it.effect(
    'starts the first exact verse on its own first note when it is the one in its own rhythm',
    () =>
      Effect.sync(() => {
        const tune: Fixture.Voice = [[60, 1], ...TUNE];
        const intro = tune.slice(8);
        const melody = file(intro, tune, splitAt(tune, 1), tune, tune);
        expect(startsOf(Score.findVerses(melody, 4, BAR))).toEqual([6, 21, 36, 51]);
      }),
  );

  it.effect('finds every verse when alternate verses are sung in a second rhythm', () =>
    Effect.sync(() => {
      const melody = file(INTRO, TUNE, splitAt(TUNE, 4), TUNE, splitAt(TUNE, 4));
      const found = Score.findVerses(melody, 4, BAR);
      expect(startsOf(found)).toEqual([6, 20, 34, 48]);
      expect(found.exact).toBe(false);
    }),
  );

  it.effect(
    'starts each stanza of a pair on the note the verses open on, not on the last note before it',
    () =>
      Effect.sync(() => {
        const tune: Fixture.Voice = [...TUNE.slice(0, 8), [64, 4], [62, 2]];
        const melody = file(tune.slice(7), tune, splitAt(tune, 4), tune, splitAt(tune, 4));
        expect(startsOf(Score.findVerses(melody, 4, BAR))).toEqual([7, 22, 37, 52]);
      }),
  );

  it.effect('keeps the verses a file plays when it plays fewer than the text has', () =>
    Effect.sync(() => {
      expect(Score.findVerses(file(INTRO, TUNE, TUNE), 3, BAR)).toEqual({
        spans: [
          { start: 6 * 384, end: 20 * 384 },
          { start: 20 * 384, end: 34 * 384 },
        ],
        exact: true,
      });
    }),
  );

  /** A one-verse tune of 18 notes whose closing phrase, its last 8, differs from its opening. */
  const HYMN: Fixture.Voice = [
    ...[60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60, 62, 64].map(
      (key): Fixture.Voice[number] => [key, 1],
    ),
    [60, 4],
  ];
  const CLOSING = HYMN.slice(-8);
  /** `melody` with a rest of `ticks` before note `i`: the organ's lift, a sixth of a beat. */
  const lift = (melody: ReturnType<typeof file>, i: number, ticks = 64) =>
    melody.map((note, k) => (k === i - 1 ? { ...note, end: note.end - ticks } : note));

  it.effect('starts a one-verse file after an intro that plays the closing phrase', () =>
    Effect.sync(() => {
      const melody = lift(file(CLOSING, HYMN), CLOSING.length);
      expect(Score.findVerses(melody, 1, BAR)).toEqual({
        spans: [{ start: 11 * 384, end: 32 * 384 }],
        exact: true,
      });
    }),
  );

  it.effect('names the Amen a one-verse file sings after the closing phrase its intro plays', () =>
    Effect.sync(() => {
      const amen: Fixture.Voice = [
        [65, 2],
        [64, 4],
      ];
      const melody = lift(file(CLOSING, HYMN, amen), CLOSING.length);
      expect(Score.findVerses(melody, 1, BAR)).toEqual({
        spans: [{ start: 11 * 384, end: 38 * 384 }],
        exact: true,
        amen: 32 * 384,
      });
    }),
  );

  it.effect(
    'starts a verse on its first note when its closing phrase repeats its opening, a breath after it',
    () =>
      Effect.sync(() => {
        expect(startsOf(Score.findVerses(file(CLOSING, HYMN), 1, BAR))).toEqual([0]);
        const breath = lift(file(CLOSING, HYMN), CLOSING.length, 24);
        expect(startsOf(Score.findVerses(breath, 1, BAR))).toEqual([0]);
      }),
  );

  it.effect('starts a one-verse file after an intro whose lift is a twentieth of a bar', () =>
    Effect.sync(() => {
      const melody = lift(file(CLOSING, HYMN), CLOSING.length, 40);
      expect(startsOf(Score.findVerses(melody, 1, BAR))).toEqual([11]);
    }),
  );

  it.effect(
    'keeps a lifted opening phrase when the notes after it are too few for the words, else cuts it',
    () =>
      Effect.sync(() => {
        const melody = lift(file(CLOSING, HYMN), CLOSING.length);
        const notes = CLOSING.length + HYMN.length;
        expect(startsOf(Score.findVerses(melody, 1, BAR, notes))).toEqual([0]);
        expect(startsOf(Score.findVerses(melody, 1, BAR, HYMN.length + 1))).toEqual([0]);
        expect(startsOf(Score.findVerses(melody, 1, BAR, HYMN.length))).toEqual([11]);
      }),
  );

  it.effect(
    'starts a file that plays the tune twice on its first note, though a lift parts them',
    () =>
      Effect.sync(() => {
        expect(startsOf(Score.findVerses(lift(file(HYMN, HYMN), HYMN.length), 1, BAR))).toEqual([
          0,
        ]);
      }),
  );

  it.effect('starts a one-verse file on its first note when it opens on its own first line', () =>
    Effect.sync(() => {
      expect(startsOf(Score.findVerses(file(HYMN), 1, BAR))).toEqual([0]);
      expect(startsOf(Score.findVerses(file(HYMN.slice(0, 8), HYMN), 1, BAR))).toEqual([0]);
    }),
  );

  it.effect(
    'keeps each verse on its first note when a longer rest follows within a few notes',
    () =>
      Effect.sync(() => {
        const rested: Fixture.Voice = TUNE.map((note, i) => (i === 3 ? [note[0], 6] : note));
        const melody = file(rested.slice(7), splitAt(rested, 6), rested, rested);
        expect(startsOf(Score.findVerses(melody, 3, BAR))).toEqual([6, 24, 42]);
      }),
  );

  it.effect(
    'starts verse 1 where the intro ends as the tune ends, not after a longer note inside it',
    () =>
      Effect.sync(() => {
        const held: Fixture.Voice = TUNE.map((note, i) => (i === 6 ? [note[0], 3] : note));
        const intro: Fixture.Voice = [...held.slice(5, 9), [62, 1]];
        const found = Score.findVerses(file(intro, held, splitAt(held, 2)), 2, BAR);
        expect(startsOf(found)).toEqual([7, 23]);
        expect(found.exact).toBe(false);
      }),
  );

  it.effect('starts verse 1 on the first note when no intro of two bars fits', () =>
    Effect.sync(() => {
      const tune: Fixture.Voice = [60, 62, 64, 65, 67, 65, 64, 62, 64, 65, 67, 64]
        .map((key): readonly [number, number] => [key, 1])
        .concat([[62, 4]]);
      const found = Score.findVerses(file(tune, splitAt(tune, 11)), 2, 4 * 384);
      expect(startsOf(found)).toEqual([0, 16]);
    }),
  );

  it.effect(
    'starts a verse on the first of a split pickup, where the verse before ends as the tune ends',
    () =>
      Effect.sync(() => {
        const tune: Fixture.Voice = [
          [60, 1],
          [64, 1],
          [65, 1],
          [67, 2],
          [65, 1],
          [64, 1],
          [62, 1],
          [64, 1],
          [62, 1],
          [59, 3],
        ];
        const intro: Fixture.Voice = [...tune.slice(1, 9), [59, 2]];
        const melody = file(intro, tune, splitAt(tune, 0), splitAt(tune, 1));
        expect(startsOf(Score.findVerses(melody, 3, 4 * 384))).toEqual([11, 24, 37]);
      }),
  );

  /** A 4/4 tune on a one-beat pickup, its first line, its middle line, its last line. */
  const PICKUP: Fixture.Voice = [[67, 1]];
  const OPENS: Fixture.Voice = [
    [72, 1],
    [71, 1],
    [69, 1],
    [67, 1],
    [65, 2],
    [64, 2],
  ];
  const MIDDLE: Fixture.Voice = [
    [65, 1],
    [67, 1],
    [69, 1],
    [71, 1],
    [72, 4],
  ];
  const CLOSES: Fixture.Voice = [
    [74, 1],
    [72, 1],
    [71, 1],
    [69, 1],
    [67, 1],
    [65, 1],
    [62, 2],
    [60, 7],
  ];
  const TUNE_ON_PICKUP = [...PICKUP, ...OPENS, ...MIDDLE, ...CLOSES];

  it.effect(
    'keeps a verse on its pickup when the verse before splits its final note, not on the split',
    () =>
      Effect.sync(() => {
        const joined: Fixture.Voice = TUNE_ON_PICKUP.flatMap((note, i): Fixture.Voice =>
          i === 9 ? [[note[0], 2]] : i === 10 ? [] : [note],
        );
        const melody = file(
          [...OPENS, ...CLOSES],
          splitAt(TUNE_ON_PICKUP, TUNE_ON_PICKUP.length - 1),
          joined,
        );
        expect(startsOf(Score.findVerses(melody, 2, 4 * 384))).toEqual([23, 55]);
      }),
  );

  it.effect(
    'splits the verses equally in bars when they differ by more than a note near each start',
    () =>
      Effect.sync(() => {
        const eighths: Fixture.Voice = MIDDLE.flatMap(([key, beats]) =>
          Array.from({ length: beats * 2 }, (): readonly [number, number] => [key, 0.5]),
        );
        const melody = file(
          [...OPENS, ...CLOSES],
          TUNE_ON_PICKUP,
          [...PICKUP, ...OPENS, ...eighths, ...CLOSES],
          TUNE_ON_PICKUP,
        );
        expect(startsOf(Score.findVerses(melody, 3, 4 * 384))).toEqual([23, 55, 87]);
      }),
  );
});

describe('Harmony.onNotes', () => {
  it.effect(
    'puts each change on the note it falls on, and changes under a held note after it',
    () =>
      Effect.gen(function* () {
        const score = yield* praise('pairs');
        expect(written(score, 'full')).toBe(
          'F | Dm | C/E | F | C | Dm | Am | Bb | F | Bb | Edim/G | Dm | Gm7/Bb ~C ~C7 | F',
        );
        expect(written(score, 'guitar')).toBe(
          'F | Dm | C | F | C | Dm | Am | Bb | F | Bb | C7 | Dm | Gm7 ~C ~C7 | F',
        );
      }),
  );
});

/** Four voices, soprano first, each `[key, beats]`, read as a hymn's file with no intro. */
const voiced = (
  meter: readonly [number, number],
  fifths: number,
  voices: readonly Fixture.Voice[],
) =>
  Effect.gen(function* () {
    const tracks = voices.map((voice, i) => ({
      name: i === 0 ? 'S A T B' : '',
      program: 5,
      voices: [voice],
    }));
    return Score.fromMidi(yield* Midi.parse(Fixture.write({ meter, fifths, tracks })), 1);
  });

/** A voice written as MIDI keys, each `key` a beat long or `key:beats`. */
const voice = (notes: string): Fixture.Voice =>
  notes.split(' ').map((note) => {
    const [key, beats = '1'] = note.split(':');
    return [Number(key), Number(beats)] as const;
  });

/** Each chord of a level over the whole file, with its beats after a colon when not one. */
const spelled = (score: Score.Score, level: Harmony.Level) => {
  const end = Math.max(...score.harmony.map((note) => note.end));
  return Harmony.chords(score, 0, end, level)
    .map(({ chord, start, end: to }) => {
      const beats = (to - start) / score.ticksPerBeat;
      return `${Chord.format(chord, score.key)}${beats === 1 ? '' : `:${beats}`}`;
    })
    .join(' ');
};

/** Both levels of four voices, soprano first. */
const levels = (meter: readonly [number, number], fifths: number, ...voices: string[]) =>
  Effect.map(voiced(meter, fifths, voices.map(voice)), (score) => ({
    full: spelled(score, 'full'),
    guitar: spelled(score, 'guitar'),
  }));

describe('Harmony.chords: the guitar names what a guitarist plays', () => {
  it.effect('plays a cadential six-four as the dominant it resolves to over the same bass', () =>
    Effect.gen(function* () {
      expect(
        yield* levels([4, 4], 0, '64 67 62 60', '60 60 59 55', '55 52 53 52', '48 43:2 48'),
      ).toEqual({ full: 'C C/G G7 C', guitar: 'C G7:2 C' });
    }),
  );

  it.effect(
    'keeps a cadential six-four as its own chord under a sung note the dominant clashes with',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels([4, 4], 0, '64 64 62 60', '60 60 59 55', '55 52 53 52', '48 43:2 48'),
        ).toEqual({ full: 'C C/G G7 C', guitar: 'C:2 G7 C' });
      }),
  );

  it.effect(
    'plays a minor chord over its third as the chord on the bass while the bass holds, not over a walking bass',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            0,
            '67 69 69 67 67 69 71',
            '64 64 65 64 62 64 67',
            '60 60 60 60 55 60 62',
            '48:2 53 48 47 48 50',
          ),
        ).toEqual({ full: 'C Am/C F C G/B Am/C G/D', guitar: 'C:2 F C G Am G' });
      }),
  );

  it.effect(
    'plays the voices over a held bass outside them as the chord on the bass: Cm over F is F7, as in Amazing Grace',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [3, 4],
            -1,
            '69:2 72 70:2 69',
            '65:2 67 65:2 65',
            '60:2 63 62:2 60',
            '53:3 46:2 53',
          ),
        ).toEqual({ full: 'F:2 Cm/F Bb:2 F', guitar: 'F:2 F7 Bb:2 F' });
      }),
  );

  it.effect(
    'keeps a beat-long chord over a foreign held bass, which the full harmony drops, named by its voices when they leave out the bass chord',
    () =>
      Effect.gen(function* () {
        expect(yield* levels([4, 4], 0, '67 71 72:2', '64 67 67:2', '60 62 64:2', '48:4')).toEqual({
          full: 'C:4',
          guitar: 'C G C:2',
        });
      }),
  );

  it.effect(
    'names the voices\' own chord over a held bass whose fifth they raise, as D over B-flat at "trou-" in hymn 290',
    () =>
      Effect.gen(function* () {
        expect(yield* levels([4, 4], -1, '69:3 67', '62:3 62', '53:2 54 55', '46:4')).toEqual({
          full: 'Bbmaj7:2 D/Bb Gm/Bb',
          guitar: 'Bb:2 D Bb',
        });
      }),
  );

  it.effect(
    'names the voices\' own chord over a held bass whose fifth they raise, as C# over A at "and" in hymn 111',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            1,
            '72:0.5 73:0.5 74',
            '64:0.5 65:0.5 66',
            '55:0.5 56:0.5 57',
            '45 50',
          ),
        ).toEqual({ full: 'Am7:0.5 C#/A:0.5 D', guitar: 'Am7:0.5 C#:0.5 D' });
      }),
  );

  it.effect(
    'plays a half-diminished chord as the dominant seventh it leads with, as at "wretch" and "now" in Amazing Grace',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [3, 4],
            -1,
            '69 69 70 74 71 72 69:3',
            '65 65 64 69 65 64 65:3',
            '62 62 60 59 62 58 60:3',
            '50 47 48 53 55 48 53:3',
          ),
        ).toEqual({ full: 'Dm Bm7b5 C7 Dm6/F G7 C7 F:3', guitar: 'Dm G7 C7 G7:2 C7 F:3' });
      }),
  );

  it.effect(
    'plays a diminished seventh as the dominant seventh of the bass it goes on to, as in Great Is Thy Faithfulness',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels([3, 4], -5, '70 72 73 73:3', '64 64 64 65:3', '61 60 58 61:3', '55:3 56:3'),
        ).toEqual({ full: 'Gdim7 C/G Gdim7 Db/Ab:3', guitar: 'Eb7 C Eb7 Db:3' });
      }),
  );

  it.effect(
    'keeps a diminished seventh that leaves and returns to the chord on its root, as at "cross" in Beneath the Cross',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            0,
            '67 69 67 67:2',
            '64 66 64 62:2',
            '60 63 60 59:2',
            '48 48 48 43:2',
          ),
        ).toEqual({ full: 'C Cdim7 C G:2', guitar: 'C Cdim7 C G:2' });
      }),
  );

  it.effect(
    'plays a suspended seventh and an augmented chord as the chord on their root they lead to',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            0,
            '74 74 72 72 72 72',
            '72 71 64 64 64 65',
            '65 65 60 56 58 57',
            '43 43 48 48 48 53',
          ),
        ).toEqual({ full: 'G7sus4 G7 C C+ C7 F', guitar: 'G7:2 C C7:2 F' });
      }),
  );

  it.effect(
    'keeps a suspended seventh and an augmented chord while the melody sings the fourth or the raised fifth, as at "me." in I Want Jesus to Walk With Me',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            0,
            '72 71 72 68 70 69',
            '65 65 64 64 64 65',
            '62 62 60 60 60 60',
            '43 43 48 48 48 53',
          ),
        ).toEqual({ full: 'G7sus4 G7 C C+ C7 F', guitar: 'G7sus4 G7 C C+ C7 F' });
      }),
  );

  it.effect(
    "keeps a neighbor chord over a held bass that rocks for a beat, as Blessed Assurance's Gb over Db",
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [9, 8],
            -5,
            '65:1.5 66:0.5 68:0.5 70:0.5 68:1.5',
            '61:1.5 61:0.5 61:0.5 61:0.5 61:1.5',
            '56:1.5 58:0.5 53:0.5 54:0.5 53:1.5',
            '49:4.5',
          ),
        ).toEqual({
          full: 'Db:1.5 Gb/Db:0.5 Db:0.5 Gb/Db:0.5 Db:1.5',
          guitar: 'Db:1.5 Gb:1.5 Db:1.5',
        });
      }),
  );

  it.effect(
    'keeps the tonic over a six-four whose dominant clashes with the sung tonic, as at "her-ald" in Hark! the Herald',
    () =>
      Effect.gen(function* () {
        expect(
          yield* levels(
            [4, 4],
            -1,
            '60 65 65:1.5 64:0.5 65',
            '57 57 57:1.5 55:0.5 57',
            '53 53 53 53:0.5 52:0.5 53',
            '41:3 48 41',
          ),
        ).toEqual({ full: 'F:3 F/C:0.5 C:0.5 F', guitar: 'F:5' });
      }),
  );
});
