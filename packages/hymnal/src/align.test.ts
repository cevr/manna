import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { align, anchorsOf, type Alignment } from './align.js';
import * as Midi from './midi.js';
import * as Fixture from './midi-fixture.js';
import * as Score from './score.js';
import * as Sung from './sung.js';

/** One verse of a tune in 4/4, a bass striking with every note so none moves alone. */
const tune = (soprano: Fixture.Voice) =>
  Effect.gen(function* () {
    const bass = soprano.map(([key, beats]) => [key - 24, beats] as const);
    const tracks = [
      { program: 5, voices: [soprano] },
      { program: 5, voices: [bass] },
    ];
    return Score.fromMidi(yield* Midi.parse(Fixture.write({ tracks })), 1);
  });

const sung = (score: Score.Score, lines: readonly string[]) =>
  align(score, 0, lines).lines.map((line) =>
    line.map((s) => `${s.text}${s.notes > 1 ? `_${s.notes}` : ''}`).join(' '),
  );

describe('align', () => {
  it.effect('a wholly shared line retains the preceding anchor or the span start', () =>
    Effect.sync(() => {
      const shared = { text: 'ta', note: 0, notes: 0, word: 0 };
      const alignment: Alignment = {
        melody: [{ start: 768, end: 960, key: 72, channel: 0 }],
        lines: [[shared], [{ ...shared, notes: 1 }], [shared, { ...shared, word: 1 }]],
        cost: 0,
        placed: 4,
        melismas: 0,
        shared: { inWord: 0, acrossWords: 3 },
      };
      expect(anchorsOf(alignment, 384).map((line) => line.map((a) => [a.start, a.end]))).toEqual([
        [[384, 384]],
        [[768, 960]],
        [
          [768, 768],
          [768, 768],
        ],
      ]);
    }),
  );
  it.effect('holds a syllable over an even pair of short notes, off the strong beats', () =>
    Effect.gen(function* () {
      const score = yield* tune([
        [60, 1],
        [62, 0.5],
        [64, 0.5],
        [65, 2],
        [67, 1],
        [69, 1],
        [67, 1],
        [65, 1],
        [64, 2],
        [60, 2],
      ]);
      expect(sung(score, ['God is love; sweet love is near to me.'])).toEqual([
        'God is_2 love; sweet love is near to me.',
      ]);
    }),
  );

  it.effect(
    'sings the closing Amen however it is broken, and leaves it to the organ with no Amen',
    () =>
      Effect.gen(function* () {
        const score = yield* tune([
          [60, 1],
          [64, 1],
          [62, 1],
          [60, 1],
          [60, 2],
          [60, 2],
        ]);
        const [, , , , at] = score.melody;
        const closed = { ...score, verses: { ...score.verses, amen: at?.start ?? 0 } };
        const played = (words: string) =>
          align(closed, 0, ['Glory be Thine.', words]).melody.length;
        for (const words of ['Amen.', 'A-men.', 'A - men.', 'Ah-men.'])
          expect([words, played(words)]).toEqual([words, 6]);
        expect(align(closed, 0, ['Glory be Thine.']).melody.length).toBe(4);
        expect(played('Women.')).toBe(4);
      }),
  );

  it.effect('sings a word shorter where the tune has fewer notes, cut again for print', () =>
    Effect.gen(function* () {
      const score = yield* tune([
        [60, 1],
        [62, 1],
        [64, 1],
        [65, 1],
        [67, 1],
        [65, 1],
        [64, 1],
        [62, 1],
        [60, 4],
      ]);
      const aligned = align(score, 0, ['O glorious King, now we sing Thy praise.']);
      expect(sung(score, ['O glorious King, now we sing Thy praise.'])).toEqual([
        'O glo rious King, now we sing Thy praise.',
      ]);
      expect(aligned.shared).toEqual({ inWord: 1, acrossWords: 0 });
      expect(aligned.melismas).toBe(0);
    }),
  );

  it.effect(
    'holds an unmarked "-ed" word over two notes rather than singing its ending apart',
    () =>
      Effect.gen(function* () {
        const score = yield* tune([
          [60, 1],
          [65, 0.5],
          [69, 0.5],
          [67, 1],
          [65, 1],
          [62, 1],
          [65, 3],
        ]);
        expect(sung(score, ['That saved a wretch like me!'])).toEqual([
          'That saved_2 a wretch like me!',
        ]);
      }),
  );

  it.effect('starts each line after the long note that ends the line before', () =>
    Effect.gen(function* () {
      const score = yield* tune([
        [67, 1],
        [69, 1],
        [71, 1],
        [72, 2],
        [67, 1],
        [69, 0.5],
        [71, 0.5],
        [72, 1],
        [71, 1],
        [69, 1],
        [67, 4],
      ]);
      expect(sung(score, ['Lift up your voice', 'And sing His praise again.'])).toEqual([
        'Lift up your voice',
        'And sing_2 His praise a gain.',
      ]);
    }),
  );

  describe('drops a vowel only where the phrase is too short for its words', () => {
    const verseOf = (n: number, stanzas: number, first: readonly string[]) =>
      Effect.gen(function* () {
        const path = new URL(`../data/midi/${String(n).padStart(3, '0')}.mid`, import.meta.url)
          .pathname;
        const midi = yield* Midi.parse(yield* (yield* FileSystem.FileSystem).readFile(path));
        const score = Sung.of(midi, stanzas, Sung.need(first)).score;
        return (verse: number, lines: readonly string[]) => {
          const laid = align(score, verse, lines);
          return {
            starts: laid.lines.map((line) => laid.melody[line[0]?.note ?? 0]?.start),
            pieces: laid.lines.map((line) => line.map((s) => s.text)),
          };
        };
      }).pipe(Effect.provide(BunServices.layer));

    it.effect(
      "232 stanza 2: All on the break after line 6's long C, so heav'n-ly drops a vowel",
      () =>
        Effect.gen(function* () {
          const at232 = yield* verseOf(232, 5, [
            'At the name of Jesus',
            'Every knee shall bow,',
            'Every tongue confess Him',
            'King of glory now;',
            "'Tis the Father's pleasure",
            'We should call Him Lord,',
            'Who from the beginning',
            'Was the mighty Word.',
          ]);
          const laid = at232(1, [
            'At His voice creation',
            'Sprang at once to sight,',
            'All the angel faces,',
            'All the hosts of light,',
            'Thrones and dominations',
            'Stars upon their way,',
            'All the heavenly orders',
            'In their great array.',
          ]);
          expect({ starts: laid.starts.slice(5, 7), line: laid.pieces[6] }).toEqual({
            starts: [39168, 41472],
            line: ['All', 'the', 'heaven', 'ly', 'or', 'ders'],
          });
        }),
    );

    it.effect(
      '128 stanza 1: the phrase carries heav-en-ly in three, so And starts line 2 on 12288',
      () =>
        Effect.gen(function* () {
          const morning = [
            'Break forth, O beauteous heavenly light,',
            'And usher in the morning;',
            'Ye shepherds, shrink not with affright,',
            "But hear the angel's warning.",
            'This Child, now weak in infancy,',
            'Our confidence and joy shall be,',
            'The power of Satan breaking,',
            'Our peace eternal making.',
          ];
          const laid = (yield* verseOf(128, 2, morning))(0, morning);
          expect({ start: laid.starts[1], line: laid.pieces[0] }).toEqual({
            start: 12288,
            line: ['Break', 'forth,', 'O', 'beau', 'teous', 'heav', 'en', 'ly', 'light,'],
          });
        }),
    );
    it.effect(
      "393 stanza 3: line 4's phrase is short, so heaven-ly drops its vowel and vi takes bar 14's half note",
      () =>
        Effect.gen(function* () {
          const sabbath = (yield* verseOf(393, 4, [
            'Lord of the Sabbath and its light,',
            'I hail Thy hallowed day of rest;',
            "It is my weary soul's delight,",
            'The solace of my careworn breast,',
            'The solace of my careworn breast.',
          ]))(2, [
            'How sweetly now they glide along!',
            'How hallowed is the calm they yield!',
            'Transporting is their rapturous song,',
            'And heavenly visions seem revealed,',
            'And heavenly visions seem revealed.',
          ]);
          expect(sabbath.pieces[3]?.slice(0, 6)).toEqual([
            'And',
            'heaven',
            'ly',
            'vi',
            'sions',
            'seem',
          ]);
        }),
    );

    it.effect(
      '272 stanza 1: To starts line 2 on its own note and wan-derer drops a vowel, sharing no note across words',
      () =>
        Effect.gen(function* () {
          const bible = [
            'Give me the Bible, star of gladness gleaming,',
            'To cheer the wanderer lone and tempest tossed,',
            'No storm can hide that peaceful radiance beaming,',
            'Since Jesus came to seek and save the lost.',
            'Give me the Bible; holy message shining,',
            'Thy light shall guide me in the narrow way.',
            'Precept and promise, law and love combining,',
            "'Till night shall vanish in eternal day.",
          ];
          const laid = (yield* verseOf(272, 3, bible))(0, bible);
          expect({ start: laid.starts[1], line: laid.pieces[1] }).toEqual({
            start: 9216,
            line: ['To', 'cheer', 'the', 'wan', 'derer', 'lone', 'and', 'tem', 'pest', 'tossed,'],
          });
        }),
    );
  });
});
