import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import pageNotes from '../data/fixes/page-notes.json' with { type: 'json' };
import * as Chord from './chord.js';
import { compiledHymn } from './compiled-fixture.js';

const read = (n: number) => compiledHymn(n).pipe(Effect.provide(BunServices.layer));

describe('the notes the page prints each syllable on (data/fixes/page-notes.json)', () => {
  for (const { hymn, part, page, lines } of pageNotes.stanzas)
    it.effect(`${hymn} stanza ${part} sings each syllable on as many notes as ${page} does`, () =>
      Effect.gen(function* () {
        const stanza = (yield* read(hymn)).stanzas[part - 1];
        expect(
          stanza?._tag === 'Sung' ? stanza.lines.map((line) => line.map(({ notes }) => notes)) : [],
        ).toEqual(lines);
      }),
    );
});

/** A line's syllables, each with its full chords and then its guitar's, a chord `@` its beats after the syllable starts. */
const lineOf = (n: number, stanza: number, line: number) =>
  Effect.gen(function* () {
    const hymn = yield* read(n);
    const part = hymn.stanzas[stanza - 1];
    const syllables = part?._tag === 'Sung' ? (part.lines[line - 1] ?? []) : [];
    const shown = (level: 'full' | 'guitar') =>
      syllables.map((syllable) =>
        (syllable[level] ?? [])
          .map(({ chord, at }) => `${Chord.format(chord, hymn.key)}${at === 0 ? '' : `@${at}`}`)
          .join(' '),
      );
    return {
      text: syllables.map(({ text }) => text),
      full: shown('full'),
      guitar: shown('guitar'),
    };
  });

/** The places the tune file's voices are not the page's: the line's chords as the page's own notes make them, and the word each stanza sings on the beat read. */
const PLACES = [
  {
    place:
      '174 line 4, bars 12 to 15 (174.png): A3 E4 C#5, then D3 G#3 E4 B4, B2 B3 E4 G#4 and E3 B3 E4 G#4',
    hymn: 174,
    line: 4,
    syllable: 0,
    words: ['How', 'And', 'Now', 'And'],
    full: ['A', 'D/F# A/E@1', 'E7/D', 'A/C# E/B@1', 'A', 'Bm/D A/E@1', 'E', 'A'],
    guitar: ['A', 'D A@1', 'E7', 'A E@1', 'A', 'Bm A@1', 'E', 'A'],
  },
  {
    place: '191 line 8, bar 15 beat 2 (191.png): Bb2 Bb3 F4 Db5',
    hymn: 191,
    line: 8,
    syllable: 1,
    words: ['ter', 'our', 'ry', 'in'],
    full: ['Db', 'Bbm', 'Ab/Eb', '', 'Eb7', '', 'Ab'],
    guitar: ['Db', 'Bbm', 'Ab', '', 'Eb7', '', 'Ab'],
  },
  {
    place: '191 line 4, bar 7 beat 2 (191.png): Bb2 Bb3 F4 Db5',
    hymn: 191,
    line: 4,
    syllable: 1,
    words: ['Thy', 'us', 'er', 'fect'],
    full: ['Db', 'Bbm', 'Ab/Eb', '', 'Eb7', '', 'Ab'],
    guitar: ['Db', 'Bbm', 'Ab', '', 'Eb7', '', 'Ab'],
  },
  {
    place: '116 line 1, bar 1 last beat (p113.jpg): Eb3 G3 Eb4',
    hymn: 116,
    line: 1,
    syllable: 7,
    words: ['ten,', 'Him;', 'ther'],
    full: ['Eb', 'Fm7/Eb', 'Eb', 'Ebsus4', '', 'Fm/Ab', 'Gm/Bb', 'Eb'],
    guitar: ['Eb', '', '', 'Ebsus4', '', 'Fm', 'Gm', 'Eb'],
  },
] as const;

describe("the chords of the page's own notes", () => {
  for (const { place, hymn, line, syllable, words, full, guitar } of PLACES)
    it.effect(place, () =>
      Effect.gen(function* () {
        for (const [i, word] of words.entries()) {
          const sung = yield* lineOf(hymn, i + 1, line);
          expect(sung.text[syllable]).toBe(word);
          expect(sung).toMatchObject({ full, guitar });
        }
      }),
    );

  it.effect('72 Amen, last beat (p069.jpg): G2 D3 Bb3 G4', () =>
    Effect.gen(function* () {
      expect(yield* lineOf(72, 3, 5)).toEqual({
        text: ['A', 'men.'],
        full: ['Eb Ebsus4@1 Eb@2', 'Bb Gm@2'],
        guitar: ['Eb Ebsus4@1 Eb@2', 'Bb Gm@2'],
      });
    }),
  );
});
