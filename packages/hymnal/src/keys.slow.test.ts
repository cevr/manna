import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import * as Chord from './chord.js';
import { Hymn, sung } from './hymn.js';

const folder = new URL('../data/sdah-1985/', import.meta.url).pathname;
const decode = Schema.decodeUnknownEffect(Schema.fromJsonString(Hymn));

/** Every compiled hymn, decoded. */
const compiled = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const names = (yield* fs.readDirectory(folder)).filter((name) => /^\d{3}\.json$/.test(name));
  return yield* Effect.forEach(names, (name) =>
    fs.readFileString(folder + name).pipe(Effect.flatMap(decode)),
  );
}).pipe(Effect.provide(BunServices.layer));

/** The last chord a hymn sings at a level, in its key's degrees. */
const closing = (hymn: Hymn, level: 'full' | 'guitar') =>
  sung(hymn)
    .flatMap((line) => (line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : []))
    .flatMap((syllable) => syllable[level] ?? [])
    .at(-1)?.chord;

/** The hymns whose file's signature says minor. */
const SIGNED = [162, 299, 526];

/** The hymns read in a major key whose music closes on its vi minor. */
const CLOSING = [
  11, 24, 38, 58, 141, 144, 161, 165, 215, 232, 235, 280, 293, 347, 356, 387, 413, 448, 465, 497,
  504, 510, 519, 575, 581, 592, 606, 624, 674,
];

describe('the compiled hymns: the key each closes in', () => {
  it.effect(
    'reads minor the hymns whose signature says so and the 29 that close on the relative minor, and no other',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        const minor = hymns.filter((hymn) => hymn.key.minor).map((hymn) => hymn.number);
        expect(minor.toSorted((a, b) => a - b)).toEqual(
          [...SIGNED, ...CLOSING].toSorted((a, b) => a - b),
        );
      }),
  );

  it.effect(
    'closes each hymn read minor by its music on its tonic minor chord, at both levels',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        for (const hymn of hymns.filter((one) => CLOSING.includes(one.number))) {
          for (const level of ['full', 'guitar'] as const) {
            const last = closing(hymn, level);
            expect({
              number: hymn.number,
              level,
              root: last?.root,
              minor: last?.quality.startsWith('m'),
            }).toEqual({
              number: hymn.number,
              level,
              root: 0,
              minor: true,
            });
          }
        }
      }),
  );

  it.effect('closes no major-keyed hymn on its vi minor chord', () =>
    Effect.gen(function* () {
      const hymns = yield* compiled;
      const vi = hymns.filter((hymn) => {
        const last = closing(hymn, 'full');
        return !hymn.key.minor && last?.root === 9 && ['m', 'm7', 'm6'].includes(last.quality);
      });
      expect(vi.map((hymn) => hymn.number)).toEqual([]);
    }),
  );
});

/** Every chord a hymn places, at both levels, in every part. */
const placed = (hymn: Hymn): Chord.Chord[] =>
  [...hymn.stanzas, ...(hymn.refrain === undefined ? [] : [hymn.refrain.part])].flatMap((part) =>
    part._tag === 'Sung'
      ? part.lines
          .flat()
          .flatMap((s) => [...(s.full ?? []), ...(s.guitar ?? [])].map((p) => p.chord))
      : [],
  );

/** The minor tonics the signatures name, from seven flats to seven sharps. */
const MINORS = ['Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'A#'];

/** The key `semitones` above `key`, as the app transposes and capos: the key itself at an octave. */
const above = (key: Chord.Key, semitones: number): Chord.Key =>
  semitones % 12 === 0 ? key : Chord.keyOnPitch(Chord.pitchClass(key.tonic) + semitones, key.minor);

describe('the compiled hymns: chord names in a minor key', () => {
  it.effect(
    'names every chord of a minor-keyed hymn, at every key a transpose and capo reach, as the major key on its signature does',
    () =>
      Effect.gen(function* () {
        const hymns = (yield* compiled).filter((hymn) => hymn.key.minor);
        const wrong = hymns.flatMap((hymn) =>
          Array.from({ length: 12 }, (_, semitones) => {
            const minor = above(hymn.key, semitones);
            const major = Chord.keyFromSignature(MINORS.indexOf(minor.tonic) - 7, false);
            return placed(hymn)
              .map((chord) => [
                Chord.format(chord, minor),
                Chord.format(Chord.rebase(chord, 3), major),
              ])
              .filter(([a, b]) => a !== b)
              .map(([a, b]) => `${hymn.number} +${semitones} ${minor.tonic}m: ${a}, not ${b}`);
          }).flat(),
        );
        expect(hymns.length).toBe(SIGNED.length + CLOSING.length);
        expect(wrong.slice(0, 10)).toEqual([]);
      }),
  );

  it.effect(
    'names the borrowed chord of The God of Abraham Praise in E minor Eb and Eb+, F at +2 and C at capo 3, as in G major',
    () =>
      Effect.gen(function* () {
        const hymn = (yield* compiled).find((one) => one.number === 11);
        const borrowed = placed(hymn!).filter((chord) => chord.root === 11);
        const names = (semitones: number) => [
          ...new Set(borrowed.map((chord) => Chord.format(chord, above(hymn!.key, semitones)))),
        ];
        expect(names(0)).toEqual(['Eb+', 'Eb']);
        expect(names(2)).toEqual(['F+', 'F']);
        expect(names(-3)).toEqual(['C+', 'C']);
      }),
  );

  it.effect(
    'names Wondrous Love a semitone up in E-flat minor, with flats, as G-flat major does',
    () =>
      Effect.gen(function* () {
        const hymn = (yield* compiled).find((one) => one.number === 162);
        const key = above(hymn!.key, 1);
        const names = new Set(placed(hymn!).map((chord) => Chord.format(chord, key)));
        expect(key).toEqual({ tonic: 'Eb', minor: true });
        expect(
          ['Ebm', 'Ebm7', 'Bbm', 'Ab', 'Db', 'Gb', 'B'].filter((name) => !names.has(name)),
        ).toEqual([]);
        expect([...names].filter((name) => name.includes('#'))).toEqual([]);
      }),
  );
});

/** A root or bass a guitarist reads as another note: a double sharp or flat, Fb, E#, B# or Cb. */
const AWKWARD = /^(?:[A-G](?:##|bb)|Fb|E#|B#|Cb)$/;

/** Whether a chord's name has an awkward root or bass. */
const awkward = (name: string): boolean => {
  const [symbol = '', bass] = name.split('/');
  const root = /^[A-G][#b]*/.exec(symbol)?.[0] ?? symbol;
  return AWKWARD.test(root) || (bass !== undefined && AWKWARD.test(bass));
};

/** Every played key a transpose of -5..6 and a capo of 0..11 reach, one per setting. */
const settings = (key: Chord.Key): Chord.Key[] =>
  Array.from({ length: 12 * 12 }, (_, i) => above(key, Math.floor(i / 12) - 5 - (i % 12)));

/** A hymn's chord names at every setting, both levels, each distinct chord once per setting. */
const namesOf = (hymn: Hymn): { readonly key: Chord.Key; readonly name: string }[] => {
  const chords = [
    ...new Map(
      placed(hymn).map((chord) => [`${chord.root}:${chord.quality}:${chord.bass}`, chord]),
    ).values(),
  ];
  return settings(hymn.key).flatMap((key) =>
    chords.map((chord) => ({ key, name: Chord.format(chord, key) })),
  );
};

describe('the compiled hymns: chord names a guitarist plays', () => {
  it.effect(
    'names no chord at either level, at any transpose and capo, with a double sharp or flat or an Fb, E#, B# or Cb root or bass',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        const named = hymns.flatMap((hymn) =>
          namesOf(hymn).map((one) => ({ ...one, number: hymn.number })),
        );
        const wrong = new Set(
          named
            .filter((one) => awkward(one.name))
            .map((one) => `${one.number} ${one.key.tonic}${one.key.minor ? 'm' : ''}: ${one.name}`),
        );
        expect(hymns.length).toBe(695);
        expect(named.length).toBeGreaterThan(1_000_000);
        expect([...wrong].slice(0, 10)).toEqual([]);
      }),
  );

  it.effect(
    'renames only the part that was awkward: Fdim/G# in F#, not Fdim/Ab; B/Eb in E-flat minor, not B/D#',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        const shown = (number: number, semitones: number) => {
          const hymn = hymns.find((one) => one.number === number)!;
          const key = above(hymn.key, semitones);
          return new Set(placed(hymn).map((chord) => Chord.format(chord, key)));
        };
        const hymn1 = shown(1, 1);
        expect([hymn1.has('Fdim/G#'), hymn1.has('Fdim/Ab')]).toEqual([true, false]);
        const hymn11 = shown(11, 11);
        expect([hymn11.has('B/Eb'), hymn11.has('B/D#')]).toEqual([true, false]);
      }),
  );
});
