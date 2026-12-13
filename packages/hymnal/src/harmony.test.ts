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

describe('Harmony.chords: the guitar names what a guitarist plays', () => {
  it.effect('plays a cadential six-four as the dominant it resolves to over the same bass', () =>
    Effect.gen(function* () {
      const score = yield* voiced([4, 4], 0, [
        [
          [64, 1],
          [64, 1],
          [62, 1],
          [60, 1],
        ],
        [
          [60, 1],
          [60, 1],
          [59, 1],
          [55, 1],
        ],
        [
          [55, 1],
          [52, 1],
          [53, 1],
          [52, 1],
        ],
        [
          [48, 1],
          [43, 2],
          [48, 1],
        ],
      ]);
      expect(spelled(score, 'full')).toBe('C C/G G7 C');
      expect(spelled(score, 'guitar')).toBe('C G7:2 C');
    }),
  );

  it.effect(
    'plays a minor chord over its third as the chord on the bass while the bass holds, not over a walking bass',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([4, 4], 0, [
          [
            [67, 1],
            [69, 1],
            [69, 1],
            [67, 1],
            [67, 1],
            [69, 1],
            [71, 1],
          ],
          [
            [64, 1],
            [64, 1],
            [65, 1],
            [64, 1],
            [62, 1],
            [64, 1],
            [67, 1],
          ],
          [
            [60, 1],
            [60, 1],
            [60, 1],
            [60, 1],
            [55, 1],
            [60, 1],
            [62, 1],
          ],
          [
            [48, 2],
            [53, 1],
            [48, 1],
            [47, 1],
            [48, 1],
            [50, 1],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('C Am/C F C G/B Am/C G/D');
        expect(spelled(score, 'guitar')).toBe('C:2 F C G Am G');
      }),
  );

  it.effect(
    'plays the voices over a held bass outside them as the chord on the bass: Cm over F is F7, as in Amazing Grace',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([3, 4], -1, [
          [
            [69, 2],
            [72, 1],
            [70, 2],
            [69, 1],
          ],
          [
            [65, 2],
            [67, 1],
            [65, 2],
            [65, 1],
          ],
          [
            [60, 2],
            [63, 1],
            [62, 2],
            [60, 1],
          ],
          [
            [53, 3],
            [46, 2],
            [53, 1],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('F:2 Cm/F Bb:2 F');
        expect(spelled(score, 'guitar')).toBe('F:2 F7 Bb:2 F');
      }),
  );

  it.effect(
    'keeps a beat-long chord over a foreign held bass, which the full harmony drops, named by its voices when they leave out the bass chord',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([4, 4], 0, [
          [
            [67, 1],
            [71, 1],
            [72, 2],
          ],
          [
            [64, 1],
            [67, 1],
            [67, 2],
          ],
          [
            [60, 1],
            [62, 1],
            [64, 2],
          ],
          [[48, 4]],
        ]);
        expect(spelled(score, 'full')).toBe('C:4');
        expect(spelled(score, 'guitar')).toBe('C G C:2');
      }),
  );

  it.effect(
    'plays a half-diminished chord as the dominant seventh it leads with, as at "wretch" and "now" in Amazing Grace',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([3, 4], -1, [
          [
            [69, 1],
            [69, 1],
            [70, 1],
            [74, 1],
            [71, 1],
            [72, 1],
            [69, 3],
          ],
          [
            [65, 1],
            [65, 1],
            [64, 1],
            [69, 1],
            [65, 1],
            [64, 1],
            [65, 3],
          ],
          [
            [62, 1],
            [62, 1],
            [60, 1],
            [59, 1],
            [62, 1],
            [58, 1],
            [60, 3],
          ],
          [
            [50, 1],
            [47, 1],
            [48, 1],
            [53, 1],
            [55, 1],
            [48, 1],
            [53, 3],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('Dm Bm7b5 C7 Dm6/F G7 C7 F:3');
        expect(spelled(score, 'guitar')).toBe('Dm G7 C7 G7:2 C7 F:3');
      }),
  );

  it.effect(
    'plays a diminished seventh as the dominant seventh of the bass it leads to, as in Great Is Thy Faithfulness',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([3, 4], -5, [
          [
            [70, 1],
            [72, 1],
            [73, 1],
            [73, 3],
          ],
          [
            [64, 1],
            [64, 1],
            [64, 1],
            [65, 3],
          ],
          [
            [61, 1],
            [60, 1],
            [58, 1],
            [61, 3],
          ],
          [
            [55, 3],
            [56, 3],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('Gdim7 C/G Gdim7 Db/Ab:3');
        expect(spelled(score, 'guitar')).toBe('Eb7 C Eb7 Db:3');
      }),
  );

  it.effect(
    'plays a suspended seventh and an augmented chord as the chord on their root they lead to',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([4, 4], 0, [
          [
            [72, 1],
            [71, 1],
            [72, 1],
            [72, 1],
            [72, 1],
            [72, 1],
          ],
          [
            [65, 1],
            [65, 1],
            [64, 1],
            [64, 1],
            [64, 1],
            [65, 1],
          ],
          [
            [62, 1],
            [62, 1],
            [60, 1],
            [56, 1],
            [58, 1],
            [57, 1],
          ],
          [
            [43, 1],
            [43, 1],
            [48, 1],
            [48, 1],
            [48, 1],
            [53, 1],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('G7sus4 G7 C C+ C7 F');
        expect(spelled(score, 'guitar')).toBe('G7:2 C C7:2 F');
      }),
  );

  it.effect(
    "keeps a neighbor chord over a held bass that rocks for a beat, as Blessed Assurance's Gb over Db",
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([9, 8], -5, [
          [
            [65, 1.5],
            [66, 0.5],
            [68, 0.5],
            [70, 0.5],
            [68, 1.5],
          ],
          [
            [61, 1.5],
            [61, 0.5],
            [61, 0.5],
            [61, 0.5],
            [61, 1.5],
          ],
          [
            [56, 1.5],
            [58, 0.5],
            [53, 0.5],
            [54, 0.5],
            [53, 1.5],
          ],
          [[49, 4.5]],
        ]);
        expect(spelled(score, 'full')).toBe('Db:1.5 Gb/Db:0.5 Db:0.5 Gb/Db:0.5 Db:1.5');
        expect(spelled(score, 'guitar')).toBe('Db:1.5 Gb:1.5 Db:1.5');
      }),
  );

  it.effect(
    'keeps the dominant a six-four leads into on the guitar when the two last a beat, as in Hark! the Herald',
    () =>
      Effect.gen(function* () {
        const score = yield* voiced([4, 4], -1, [
          [
            [60, 1],
            [65, 1],
            [65, 1.5],
            [64, 0.5],
            [65, 1],
          ],
          [
            [57, 1],
            [57, 1],
            [57, 1.5],
            [55, 0.5],
            [57, 1],
          ],
          [
            [53, 1],
            [53, 1],
            [53, 1],
            [53, 0.5],
            [52, 0.5],
            [53, 1],
          ],
          [
            [41, 3],
            [48, 1],
            [41, 1],
          ],
        ]);
        expect(spelled(score, 'full')).toBe('F:3 F/C:0.5 C:0.5 F');
        expect(spelled(score, 'guitar')).toBe('F:3 C F');
      }),
  );
});
