import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { Hymn } from './hymn.js';
import type { Note } from './midi.js';
import type { Score } from './score.js';
import * as Tune from './tune.js';

const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));

/** Two verses of C4 D4 D4 E4, a quarter each, at 384 ticks a beat after a bar's intro. */
const score: Score = {
  ticksPerBeat: 384,
  beatsPerBar: 4,
  meter: { numerator: 4, denominator: 4 },
  meters: [{ tick: 0, numerator: 4, denominator: 4 }],
  key: { tonic: 'C', minor: false },
  harmony: [{ start: 1536, end: 3072, key: 48, channel: 0 }],
  melody: [1536, 3072].flatMap((verse) =>
    [60, 62, 62, 64].map((key, i): Note => ({
      start: verse + i * 384,
      end: verse + (i + 1) * 384,
      key,
      channel: 0,
    })),
  ),
  verses: {
    spans: [
      { start: 1536, end: 3072 },
      { start: 3072, end: 4608 },
    ],
    exact: true,
  },
};

const record = (over: Partial<Tune.PageTune>): Tune.PageTune => ({
  hymn: 1,
  reads: [
    ['D4', 96, 96],
    ['D4', 192, 96],
  ],
  prints: [['D4', 96, 192]],
  page: '001.png',
  ...over,
});

/** The last E4 of verse 2 and what follows it, named as an Amen. */
const amen = (over: Partial<Tune.PageAmen> = {}): Tune.PageAmen => ({
  hymn: 1,
  amen: [
    ['D4', 192, 96],
    ['E4', 288, 96],
  ],
  page: '001.png',
  ...over,
});

const reasonOf = <A>(effect: Effect.Effect<A, Tune.TuneError>) =>
  effect.pipe(
    Effect.flip,
    Effect.map((error) => error.reason),
  );

const refused = (...records: ReadonlyArray<Tune.Record>) =>
  reasonOf(Tune.check(records, 2, ['001.png']));

const keysOf = (notes: ReadonlyArray<Note>) =>
  notes.map((note) => [note.key, note.start, note.end]);

describe('Tune.correct', () => {
  it.effect("puts the page's notes in every verse, and leaves the harmony and the split", () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(score, [record({})]);
      expect(keysOf(out.melody)).toEqual([
        [60, 1536, 1920],
        [62, 1920, 2688],
        [64, 2688, 3072],
        [60, 3072, 3456],
        [62, 3456, 4224],
        [64, 4224, 4608],
      ]);
      expect({ ...out, melody: [] }).toEqual({ ...score, melody: [] });
    }),
  );

  it.effect('corrects only the stanzas a record names', () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(score, [record({ stanzas: [2] })]);
      expect(keysOf(out.melody.slice(0, 4))).toEqual(keysOf(score.melody.slice(0, 4)));
      expect(out.melody).toHaveLength(7);
    }),
  );

  it.effect('reads a flat below its letter, across the octave too', () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(score, [
        record({
          prints: [
            ['Eb4', 96, 96],
            ['Cb4', 192, 96],
          ],
        }),
      ]);
      expect(out.melody.slice(1, 3).map((note) => note.key)).toEqual([63, 59]);
    }),
  );

  it.effect('refuses a record whose notes are not the ones the reader gives', () =>
    Effect.gen(function* () {
      const wrong: ReadonlyArray<Tune.PageTune['reads']> = [
        [['D4', 96, 96]],
        [
          ['D4', 96, 96],
          ['E4', 192, 96],
        ],
        [
          ['D4', 96, 96],
          ['D4', 192, 90],
        ],
        [
          ['D4', 96, 90],
          ['D4', 190, 96],
        ],
      ];
      for (const reads of wrong)
        expect(yield* reasonOf(Tune.correct(score, [record({ reads })]))).toBe(
          'the reader does not give these notes',
        );
    }),
  );

  it.effect('ends the last verse where the Amen starts, and leaves every note', () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(score, [amen()]);
      expect(out).toEqual({
        ...score,
        verses: {
          ...score.verses,
          spans: [
            { start: 1536, end: 3072 },
            { start: 3072, end: 3840 },
          ],
        },
      });
    }),
  );

  it.effect('refuses an Amen that is not the last notes the reader gives', () =>
    Effect.gen(function* () {
      const wrong: ReadonlyArray<Tune.PageAmen['amen']> = [
        [['D4', 192, 96]],
        [
          ['D4', 192, 96],
          ['F4', 288, 96],
        ],
        [
          ['D4', 192, 96],
          ['E4', 288, 90],
        ],
        [
          ['D4', 190, 96],
          ['E4', 288, 96],
        ],
      ];
      for (const notes of wrong)
        expect(yield* reasonOf(Tune.correct(score, [amen({ amen: notes })]))).toBe(
          'the reader does not give these notes',
        );
    }),
  );
});

describe('Tune.check', () => {
  it.effect('passes records on listed pages that correct different notes or stanzas', () =>
    Effect.gen(function* () {
      const other = record({ reads: [['E4', 288, 96]], prints: [['F4', 288, 96]] });
      yield* Tune.check([record({ stanzas: [1] }), record({ stanzas: [2] }), other], 2, [
        '001.png',
      ]);
    }),
  );

  it.effect('refuses a page, a stanza, printed notes or a second record it cannot hold', () =>
    Effect.gen(function* () {
      expect(yield* refused(record({ page: '002.png' }))).toBe('a page not listed for its hymn');
      expect(yield* refused(record({ stanzas: [3] }))).toBe('a stanza the hymn does not have');
      const over = record({
        prints: [
          ['D4', 96, 96],
          ['E4', 144, 48],
        ],
      });
      expect(yield* refused(over)).toBe('printed notes that do not follow one another');
      expect(yield* refused(record({}), record({ stanzas: [2] }))).toBe(
        'another record corrects the same notes',
      );
    }),
  );

  it.effect("refuses an Amen on another hymn's page, or on notes another record holds", () =>
    Effect.gen(function* () {
      expect(yield* refused(amen({ page: '002.png' }))).toBe('a page not listed for its hymn');
      expect(yield* refused(amen(), amen())).toBe('another record corrects the same notes');
      expect(yield* refused(record({ stanzas: [2] }), amen())).toBe(
        'another record corrects the same notes',
      );
      expect(yield* refused(amen(), record({}))).toBe('another record corrects the same notes');
      yield* Tune.check([record({ stanzas: [1] }), amen()], 2, ['001.png']);
    }),
  );
});

describe('the last word before an Amen the words do not sing', () => {
  for (const [hymn, word] of [
    [191, 'praise.'],
    [398, 'fed.'],
  ] as const)
    it.effect(`${hymn} sings "${word}" on one note, under one chord`, () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const file = new URL(`../data/sdah-1985/${hymn}.json`, import.meta.url).pathname;
        const { stanzas } = yield* decode(yield* fs.readFileString(file));
        const part = stanzas.at(-1);
        const last = part?._tag === 'Sung' ? part.lines.at(-1)?.at(-1) : undefined;
        expect([
          last?.text,
          last?.notes,
          last?.guitar?.map(({ at }) => at),
          last?.full?.map(({ at }) => at),
        ]).toEqual([word, 1, [0], [0]]);
      }).pipe(Effect.provide(BunServices.layer)),
    );
});

describe('data/fixes/tunes.json', () => {
  it.effect(
    'corrects nine places in six hymns, and ends two before the Amen, as their pages were read',
    () =>
      Effect.sync(() =>
        expect([...Tune.PAGE_TUNES].map(([hymn, places]) => [hymn, places.length])).toEqual([
          [73, 3],
          [174, 1],
          [189, 1],
          [191, 1],
          [255, 2],
          [311, 1],
          [398, 1],
          [424, 1],
        ]),
      ),
  );
});
