import { Effect, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import pageCountsFile from '../data/fixes/page-counts.json' with { type: 'json' };
import pageSlursFile from '../data/fixes/page-slurs.json' with { type: 'json' };
import pagesFile from '../data/pages.json' with { type: 'json' };
import * as Align from './align.js';
import { compile } from './compile.js';
import * as Fixture from './midi-fixture.js';
import type * as PageCount from './page-count.js';
import * as PageSlur from './page-slur.js';

const record = (over: Partial<PageSlur.PageSlur>): PageSlur.PageSlur => ({
  hymn: 1,
  part: 1,
  line: 1,
  word: 'sky',
  syllable: 1,
  of: 1,
  mark: 'slur',
  notes: ['A', 'G'],
  page: '001.png',
  ...over,
});

const parts = { stanzas: [['Birds fill the open sky', 'And every tree, every hill']] };

const place = (
  records: ReadonlyArray<PageSlur.PageSlur>,
  counts: ReadonlyArray<PageCount.PageCount & { readonly at: string }> = [],
) => PageSlur.placesOf(records, counts, parts, Align.wordsOf, ['001.png']);

const refused = (
  records: ReadonlyArray<PageSlur.PageSlur>,
  counts?: ReadonlyArray<PageCount.PageCount & { readonly at: string }>,
) =>
  place(records, counts).pipe(
    Effect.flip,
    Effect.map((error) => error.reason),
  );

describe('PageSlur.placesOf', () => {
  it.effect('places a record at its word, the nth when the line has it twice', () =>
    Effect.gen(function* () {
      const places = yield* place([record({}), record({ line: 2, word: 'every', nth: 2, of: 2 })]);
      expect(places.map(({ at }) => at)).toEqual(['0:4', '1:3']);
    }),
  );

  it.effect('refuses a page not listed for its hymn', () =>
    Effect.gen(function* () {
      expect(yield* refused([record({}), record({ page: '002.png' })])).toBe(
        'a page not listed for its hymn',
      );
    }),
  );

  it.effect('refuses a place the text does not have, and a syllable the word does not have', () =>
    Effect.gen(function* () {
      expect(yield* refused([record({ line: 3 })])).toBe('no such line');
      expect(yield* refused([record({ word: 'glory' })])).toBe('the word is not in the line');
      expect(yield* refused([record({ line: 2, word: 'every', of: 2 })])).toBe(
        'the word is in the line more than once',
      );
      expect(yield* refused([record({ word: 'open', syllable: 3, of: 2 })])).toBe(
        'a syllable the word does not have',
      );
    }),
  );

  it.effect('refuses a count another record, or the page counts, gives otherwise', () =>
    Effect.gen(function* () {
      const every = record({ line: 2, word: 'every', nth: 1, of: 2 });
      const otherwise = 'another record counts the word otherwise';
      expect(yield* refused([every, { ...every, syllable: 2, of: 3 }])).toBe(otherwise);
      const counted = { hymn: 1, part: 1, line: 2, word: 'every', count: 3, page: '', at: '1:1' };
      expect(yield* refused([every], [counted])).toBe(otherwise);
    }),
  );
});

/** Two five-note lines whose last slur, A to G, runs on into the next line with no rest between. */
const TUNE: Fixture.Voice = [
  ...([60, 62, 64, 65] as const).map((key) => [key, 1] as const),
  ...([69, 67] as const).map((key) => [key, 1] as const),
  ...([67, 65, 64, 62] as const).map((key) => [key, 1] as const),
];

const source = (slurs?: ReadonlyArray<PageSlur.PageSlur>): Parameters<typeof compile>[0] => ({
  book: 'sdah-1985',
  number: 1,
  title: 'Test',
  verses: [{ id: 0, text: 'Birds sing and fill sky\nWhile day runs home' }],
  midi: Fixture.write({
    tracks: [0, -12, -19, -24].map((shift) => ({
      program: 5,
      voices: [TUNE.map(([key, beats]) => [key + shift, beats] as const)],
    })),
  }),
  held: undefined,
  order: undefined,
  slurs,
  pages: ['001.png'],
});

const notes = (slurs?: ReadonlyArray<PageSlur.PageSlur>) =>
  compile(source(slurs)).pipe(
    Effect.map(({ stanzas: [stanza] }) =>
      stanza?._tag === 'Sung'
        ? stanza.lines.map((line) => line.map((s) => `${s.text}_${s.notes}`).join(' '))
        : [],
    ),
  );

describe('compile with page slurs', () => {
  it.effect(
    'lays a syllable on exactly the notes its record prints, and one note where it prints one',
    () =>
      Effect.gen(function* () {
        expect(yield* notes([record({})])).toEqual([
          'Birds_1 sing_1 and_1 fill_1 sky_2',
          'While_1 day_1 runs_1 home_1',
        ]);
        const moved = [
          record({ mark: 'note', notes: ['A'] }),
          record({ line: 2, word: 'While', notes: ['G', 'G'] }),
        ];
        expect(yield* notes(moved)).toEqual([
          'Birds_1 sing_1 and_1 fill_1 sky_1',
          'While_2 day_1 runs_1 home_1',
        ]);
      }),
  );

  it.effect('compiles an empty record list as none', () =>
    Effect.gen(function* () {
      expect(yield* compile(source([]))).toEqual(yield* compile(source()));
    }),
  );

  it.effect(
    'refuses an unlisted page, notes the tune does not play, and records no one laying keeps',
    () =>
      Effect.gen(function* () {
        const reason = (slurs: ReadonlyArray<PageSlur.PageSlur>) =>
          compile(source(slurs)).pipe(
            Effect.flip,
            Effect.map((error) => error.reason),
          );
        expect(yield* reason([record({ page: '002.png' })])).toBe('a page not listed for its hymn');
        expect(yield* reason([record({ notes: ['A', 'Gb', 'G'] })])).toBe(
          'the tune does not play these notes',
        );
        expect(yield* reason([record({}), record({ line: 2, word: 'While', notes: ['A'] })])).toBe(
          'no laying gives every record its notes',
        );
      }),
  );
});

describe('data/fixes/page-slurs.json', () => {
  it.effect(
    'keeps each record to a page pages.json lists for its hymn, one record a syllable',
    () =>
      Effect.gen(function* () {
        const text = yield* Schema.encodeEffect(Schema.fromJsonString(Schema.Unknown))(
          pageSlursFile,
        );
        const { places } = yield* Schema.decodeEffect(PageSlur.PageSlurs)(text);
        const own = (p: PageSlur.PageSlur) =>
          pagesFile.engravings.some((e) => e.file === p.page && e.hymns.includes(p.hymn)) ||
          pagesFile.photos.some(
            (f) => `photos/sdah-1985/${f.file}` === p.page && f.hymns.includes(p.hymn),
          ) ||
          pagesFile.scans.some(
            (s) => `p${String(s.page).padStart(3, '0')}.jpg` === p.page && s.hymns.includes(p.hymn),
          );
        expect(places.filter((p) => !own(p))).toEqual([]);
        const keys = places.map((p) =>
          [p.hymn, p.part, p.line, p.word, p.nth ?? 1, p.syllable].join(':'),
        );
        expect(keys.length).toBe(new Set(keys).size);
      }),
  );

  it.effect('marks one note as a note and more as held, and agrees with the page counts', () =>
    Effect.sync(() => {
      const { places } = pageSlursFile;
      expect(places.filter((p) => (p.notes.length === 1) !== (p.mark === 'note'))).toEqual([]);
      const word = (p: { hymn: number; part: number | string; line: number; word: string }) =>
        [p.hymn, p.part, p.line, p.word.toLowerCase().replace(/[^a-z]/gu, '')].join(':');
      const counts = new Map(pageCountsFile.places.map((p) => [word(p), p.count]));
      expect(places.filter((p) => (counts.get(word(p)) ?? p.of) !== p.of)).toEqual([]);
    }),
  );
});
