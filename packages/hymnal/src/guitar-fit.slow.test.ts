/* oxlint-disable effect/noNodeBuiltinImport -- read-only corpus and MIDI test boundary. */
/**
 * The guitar's names fit the melody: over every verse of every hymn's sung
 * file, no chord the guitar named by its place (`named`) sounds a semitone
 * against a melody note held half a beat or more where every full chord
 * under that note, played plain (`Chord.simplify`), does not. A rename may
 * not make a clash the music does not have.
 */
import { readFileSync } from 'node:fs';
import { Effect, Schema } from 'effect';
import { expect, it } from 'effect-bun-test';

import * as Chord from './chord.js';
import * as Harmony from './harmony.js';
import { Hymn } from './hymn.js';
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

/** A chord a semitone from a sung note it does not hold. */
const clashes = (chord: Chord.Chord, sung: number) => {
  const tones = TONES[chord.quality].map((i) => mod12(chord.root + i));
  const at = mod12(sung);
  return !tones.includes(at) && (tones.includes(mod12(at + 1)) || tones.includes(mod12(at - 1)));
};

const data = new URL('../data/', import.meta.url).pathname;
const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));
const padded = (n: number) => String(n).padStart(3, '0');

it.effect('no guitar name clashes with a held melody note that the plain full chords fit', () =>
  Effect.gen(function* () {
    const found: string[] = [];
    for (let n = 1; n <= 695; n++) {
      const stanzas = (yield* decode(readFileSync(`${data}sdah-1985/${padded(n)}.json`, 'utf8')))
        .verses.text;
      const { score } = Sung.of(
        yield* Midi.parse(readFileSync(`${data}midi/${padded(n)}.mid`)),
        stanzas,
      );
      const tonic = Chord.pitchClass(score.key.tonic);
      const half = score.ticksPerBeat / 2;
      for (const { start, end } of score.verses.spans) {
        const guitar = Harmony.chords(score, start, end, 'guitar');
        const full = Harmony.chords(score, start, end, 'full');
        const notes = score.melody.filter((note) => note.start >= start && note.start < end);
        for (const note of notes) {
          const sung = note.key - tonic;
          const over = (span: Harmony.Span) =>
            Math.min(note.end, span.end) - Math.max(note.start, span.start);
          const plainFits = full
            .filter((span) => over(span) > 0)
            .every((span) => !clashes(Chord.simplify(span.chord), sung));
          for (const span of guitar.filter((g) => g.named === true && over(g) >= half)) {
            if (plainFits && clashes(span.chord, sung)) {
              found.push(
                `${n} ${Chord.format(span.chord, score.key)} at beat ${(note.start - start) / score.ticksPerBeat}`,
              );
            }
          }
        }
      }
    }
    expect(found).toEqual([]);
  }),
);
