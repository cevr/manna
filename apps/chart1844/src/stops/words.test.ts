import { describe, expect, test } from 'bun:test';

import { stopWordsOf } from '../data/stops/cut.ts';
import { stops } from '../data/stops/index.ts';
import { notesOf, quotedAt, sourcesOf, type Numbered } from './words.ts';

const noted = (number: number, by: string, ref: string): Numbered => ({
  number,
  quote: { work: 'work', by, ref, text: 'words', id: `quote-${number}`, section: 'section' },
});

/** The sources as they are drawn: each writer, his pages, and the numbers before each. */
const drawn = (notes: ReadonlyArray<Numbered>) =>
  sourcesOf(notes).map(({ by, pages }) => [
    by,
    ...pages.map(({ ref, notes: on }) => [ref, ...on.map(({ number }) => number)]),
  ]);

describe('the sources beside a paragraph', () => {
  test('are put together by writer, then by page, each where he is first met, its notes in order', () => {
    expect(
      drawn([
        noted(3, 'Snow', 'page 2'),
        noted(4, 'Miller', 'page 9'),
        noted(5, 'Snow', 'page 1'),
        noted(6, 'Snow', 'page 2'),
        noted(7, 'Miller', 'page 9'),
      ]),
    ).toEqual([
      ['Snow', ['page 2', 3, 6], ['page 1', 5]],
      ['Miller', ['page 9', 4, 7]],
    ]);
  });

  test('stand so beside each paragraph of the tour', () => {
    for (const stop of stops) {
      const words = stopWordsOf(stop, (quote) => quote);
      for (const block of words.sections.flatMap(({ blocks }) => blocks)) {
        if (block._tag !== 'Passage') continue;
        const notes = quotedAt(words, notesOf(block));
        const sources = sourcesOf(notes);
        const places = (some: ReadonlyArray<Numbered>) => some.map((note) => notes.indexOf(note));
        const rises = (each: ReadonlyArray<number>) =>
          expect(each).toEqual(each.toSorted((one, other) => one - other));
        const onPages = sources.map(({ pages }) => pages.map(({ notes: on }) => places(on)));
        onPages.flat().forEach(rises);
        for (const pages of onPages) rises(pages.map(([first = -1]) => first));
        rises(onPages.map(([[first = -1] = []]) => first));
        expect(onPages.flat(2).toSorted((one, other) => one - other)).toEqual(places(notes));
      }
    }
  });
});
