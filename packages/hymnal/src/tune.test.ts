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

/** The score with two notes more after verse 2's tune: an Amen the file plays. */
const closed: Score = {
  ...score,
  melody: [
    ...score.melody,
    { start: 4608, end: 4992, key: 65, channel: 0 },
    { start: 4992, end: 5376, key: 64, channel: 0 },
  ],
  verses: {
    spans: [
      { start: 1536, end: 3072 },
      { start: 3072, end: 5376 },
    ],
    exact: false,
  },
};

/** The two notes after verse 2's tune in `closed`, named as an Amen. */
const amen = (over: Partial<Tune.PageAmen> = {}): Tune.PageAmen => ({
  hymn: 1,
  amen: [
    ['F4', 384, 96],
    ['E4', 480, 96],
  ],
  page: '001.png',
  ...over,
});

/** The score with C3 and E3 under each verse's first beat. */
const voices: Score = {
  ...score,
  harmony: [1536, 3072].flatMap((start) =>
    [48, 52].map((key): Note => ({ start, end: start + 384, key, channel: 0 })),
  ),
};

/** Each verse's C3 a B flat held two beats on the page. */
const voicesRecord = (over: Partial<Tune.PageVoices> = {}): Tune.PageVoices => ({
  hymn: 1,
  plays: [['C3', 0, 96]],
  prints: [['Bb2', 0, 192]],
  page: '001.png',
  ...over,
});

const reasonOf = <A>(effect: Effect.Effect<A, Tune.TuneError>) =>
  effect.pipe(
    Effect.flip,
    Effect.map((error) => error.reason),
  );

const refused = (...records: ReadonlyArray<Tune.Record>) =>
  reasonOf(Tune.check(records, 2, ['001.png'], ['Bless us all.']));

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

  it.effect("puts the page's voices under the tune in the stanzas a record names", () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(voices, [voicesRecord({ stanzas: [2] })]);
      expect(keysOf(out.harmony)).toEqual([
        [48, 1536, 1920],
        [52, 1536, 1920],
        [52, 3072, 3456],
        [46, 3072, 3840],
      ]);
      expect({ ...out, harmony: [] }).toEqual({ ...voices, harmony: [] });
      const every = yield* Tune.correct(voices, [voicesRecord()]);
      expect(every.harmony.map(({ key }) => key)).toEqual([52, 46, 52, 46]);
    }),
  );

  it.effect('refuses voices the file does not play, a note named twice too', () =>
    Effect.gen(function* () {
      const wrong: ReadonlyArray<Tune.PageVoices['plays']> = [
        [['D3', 0, 96]],
        [['C3', 0, 90]],
        [['C3', 2, 96]],
        [
          ['C3', 0, 96],
          ['C3', 0, 96],
        ],
      ];
      for (const plays of wrong)
        expect(yield* reasonOf(Tune.correct(voices, [voicesRecord({ plays })]))).toBe(
          'the file does not play these notes',
        );
    }),
  );

  it.effect('ends the last verse where the Amen starts, and leaves every note', () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(closed, [amen()]);
      expect(out).toEqual({ ...closed, verses: { ...closed.verses, spans: score.verses.spans } });
    }),
  );

  it.effect('refuses an Amen that is not the last notes the reader gives', () =>
    Effect.gen(function* () {
      const wrong: ReadonlyArray<Tune.PageAmen['amen']> = [
        [['F4', 384, 96]],
        [
          ['F4', 384, 96],
          ['G4', 480, 96],
        ],
        [
          ['F4', 384, 96],
          ['E4', 480, 90],
        ],
        [
          ['F4', 382, 96],
          ['E4', 480, 96],
        ],
      ];
      for (const notes of wrong)
        expect(yield* reasonOf(Tune.correct(closed, [amen({ amen: notes })]))).toBe(
          'the reader does not give these notes',
        );
    }),
  );

  it.effect("refuses an Amen that takes in the last word's note", () =>
    Effect.gen(function* () {
      const long = amen({ amen: [['E4', 288, 96], ...amen().amen] });
      expect(yield* reasonOf(Tune.correct(closed, [long]))).toBe(
        'the Amen does not start where the tune ends',
      );
    }),
  );

  it.effect('refuses the last Amen note alone', () =>
    Effect.gen(function* () {
      const short = amen({ amen: [['E4', 480, 96]] });
      expect(yield* reasonOf(Tune.correct(closed, [short]))).toBe(
        'the Amen does not start where the tune ends',
      );
    }),
  );

  it.effect("holds the Amen to the file's own tune where another record corrects the verses", () =>
    Effect.gen(function* () {
      const out = yield* Tune.correct(closed, [record({ stanzas: [1] }), amen()]);
      expect(out.verses.spans).toEqual(score.verses.spans);
      expect(out.melody).toHaveLength(9);
    }),
  );

  it.effect(
    'holds a one-stanza hymn to the closing Amen the reader finds, as 694 and 695 are',
    () =>
      Effect.gen(function* () {
        const single: Score = {
          ...closed,
          melody: closed.melody.slice(4),
          verses: { spans: [{ start: 3072, end: 5376 }], exact: true, amen: 4608 },
        };
        yield* Tune.check([amen()], 1, ['001.png'], ['Praise Father, Son, and Holy Ghost.']);
        const out = yield* Tune.correct(single, [amen()]);
        expect(out.verses).toEqual({ ...single.verses, spans: [{ start: 3072, end: 4608 }] });
        const wrong: ReadonlyArray<Tune.PageAmen['amen']> = [
          [['E4', 288, 96], ...amen().amen],
          [['E4', 480, 96]],
        ];
        for (const notes of wrong)
          expect(yield* reasonOf(Tune.correct(single, [amen({ amen: notes })]))).toBe(
            'the Amen does not start where the tune ends',
          );
        const unfound = { ...single, verses: { spans: single.verses.spans, exact: true } };
        expect(yield* reasonOf(Tune.correct(unfound, [amen()]))).toBe(
          'the Amen does not start where the tune ends',
        );
      }),
  );
});

describe('Tune.check', () => {
  it.effect('passes records on listed pages that correct different notes or stanzas', () =>
    Effect.gen(function* () {
      const other = record({ reads: [['E4', 288, 96]], prints: [['F4', 288, 96]] });
      const records = [record({ stanzas: [1] }), record({ stanzas: [2] }), other];
      yield* Tune.check(records, 2, ['001.png'], ['Bless us all. Amen.']);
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

  it.effect("holds the voices' records apart from the tune's, and to notes that last", () =>
    Effect.gen(function* () {
      const over = { plays: record({}).reads };
      yield* Tune.check([record({}), voicesRecord(over)], 2, ['001.png'], ['Bless us all.']);
      expect(yield* refused(voicesRecord(), voicesRecord({ stanzas: [2] }))).toBe(
        'another record corrects the same notes',
      );
      expect(yield* refused(voicesRecord({ prints: [['Bb2', 0, 0]] }))).toBe(
        'a printed note with no length',
      );
    }),
  );

  it.effect("refuses an Amen on another hymn's page, or on notes another record holds", () =>
    Effect.gen(function* () {
      expect(yield* refused(amen({ page: '002.png' }))).toBe('a page not listed for its hymn');
      expect(yield* refused(amen(), amen())).toBe('another record corrects the same notes');
      const last = { reads: amen().amen, prints: amen().amen };
      expect(yield* refused(record({ ...last, stanzas: [2] }), amen())).toBe(
        'another record corrects the same notes',
      );
      expect(yield* refused(amen(), record(last))).toBe('another record corrects the same notes');
      const words = ['Bless us all.'];
      yield* Tune.check([record({ ...last, stanzas: [1] }), amen()], 2, ['001.png'], words);
    }),
  );

  it.effect('refuses an Amen the words sing', () =>
    Effect.gen(function* () {
      const sings = (...lines: ReadonlyArray<string>) =>
        Tune.check([amen()], 2, ['001.png'], lines);
      for (const lines of [
        ['Our full homage to demand. Amen.'],
        ['The rest is in Thy hand.', 'Amen.'],
        ['Hallelujah! AMEN!”'],
        ['Praise Him. A-men.'],
        ['Praise Him. A - men.'],
        ['Praise Him. A–men!'],
        ['Praise Him. (A-men.)'],
        ['A-men, A-men.'],
        ['Praise Him. Ah-men.'],
      ])
        expect(yield* reasonOf(sings(...lines)), lines.join(' / ')).toBe('the words sing the Amen');
      yield* sings('Amen, we sing', 'before all women.');
      yield* sings('Carmen.');
      yield* sings('stamen');
      yield* sings("a men's");
      yield* sings('Praise Him. A men.');
      yield* sings('Praise Him. A', 'men.');
    }),
  );
});

describe('the last word before a closing Amen', () => {
  for (const [hymn, word, line] of [
    [191, 'praise.', -1],
    [398, 'fed.', -2],
    [694, 'Ghost.', -1],
    [695, 'Ghost.', -1],
  ] as const)
    it.effect(`${hymn} sings "${word}" on one note, under one chord`, () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const file = new URL(`../data/sdah-1985/${hymn}.json`, import.meta.url).pathname;
        const { stanzas } = yield* decode(yield* fs.readFileString(file));
        const part = stanzas.at(-1);
        const last = part?._tag === 'Sung' ? part.lines.at(line)?.at(-1) : undefined;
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
    'corrects the tune at nine places in six hymns and the voices at eight in four, and ends three before the Amen, as their pages were read',
    () =>
      Effect.sync(() =>
        expect([...Tune.PAGE_TUNES].map(([hymn, places]) => [hymn, places.length])).toEqual([
          [72, 1],
          [73, 3],
          [116, 1],
          [174, 5],
          [189, 1],
          [191, 3],
          [255, 2],
          [311, 1],
          [424, 1],
          [694, 1],
          [695, 1],
        ]),
      ),
  );
});
