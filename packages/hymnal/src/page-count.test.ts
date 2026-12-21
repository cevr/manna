import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import pageCountsFile from '../data/fixes/page-counts.json' with { type: 'json' };
import pagesFile from '../data/pages.json' with { type: 'json' };
import * as Align from './align.js';
import * as PageCount from './page-count.js';

const parts = {
  stanzas: [['All hail the power of Jesus’ name!', 'Let every kindred, every tribe,']],
  refrain: ['Heaven and earth are full of Thee;'],
};

const record = (over: Partial<PageCount.PageCount>): PageCount.PageCount => ({
  hymn: 229,
  part: 1,
  line: 1,
  word: 'power',
  count: 1,
  page: '229.png',
  ...over,
});

const reason = (over: Partial<PageCount.PageCount>) =>
  PageCount.placesOf([record(over)], parts, Align.wordsOf).pipe(
    Effect.flip,
    Effect.map((error) => error.reason),
  );

describe('PageCount.placesOf', () => {
  it.effect(
    'places a record at its word, a stanza or the refrain, the nth when a line has it twice',
    () =>
      Effect.gen(function* () {
        const places = yield* PageCount.placesOf(
          [
            record({}),
            record({ line: 2, word: 'every', nth: 2, count: 2 }),
            record({ part: 'refrain', word: 'Heaven' }),
          ],
          parts,
          Align.wordsOf,
        );
        expect(places.map((place) => place.at)).toEqual(['0:3', '1:3', '0:0']);
      }),
  );

  it.effect('refuses a place the text does not have, and a count the word cannot be cut into', () =>
    Effect.gen(function* () {
      expect(yield* reason({ part: 2 })).toBe('no such part');
      expect(yield* reason({ line: 3 })).toBe('no such line');
      expect(yield* reason({ word: 'glory' })).toBe('the word is not in the line');
      expect(yield* reason({ line: 2, word: 'every' })).toBe(
        'the word is in the line more than once',
      );
      expect(yield* reason({ line: 2, word: 'every', nth: 3 })).toBe(
        'the line has the word fewer times',
      );
      expect(yield* reason({ count: 5 })).toBe('a count the word cannot be cut into');
      expect(yield* reason({ count: 0 })).toBe('a count the word cannot be cut into');
    }),
  );

  it.effect(
    'keeps each record to an engraving or photo pages.json lists for its hymn, one record a place',
    () =>
      Effect.sync(() => {
        const { places } = pageCountsFile;
        const own = (p: (typeof places)[number]) =>
          pagesFile.engravings.some((e) => e.file === p.page && e.hymns.includes(p.hymn)) ||
          pagesFile.photos.some(
            (f) => `photos/sdah-1985/${f.file}` === p.page && f.hymns.includes(p.hymn),
          );
        expect(places.filter((p) => !own(p))).toEqual([]);
        const keys = places.map(
          (p) => `${p.hymn}:${p.part}:${p.line}:${p.word}:${'nth' in p ? p.nth : 1}`,
        );
        expect(keys.length).toBe(new Set(keys).size);
      }),
  );
});
