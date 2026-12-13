import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { align, anchorsOf, type Alignment } from './align.js';
import * as Midi from './midi.js';
import * as Fixture from './midi-fixture.js';
import * as Score from './score.js';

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
});
