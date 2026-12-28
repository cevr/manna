import { describe, expect, test } from 'bun:test';

import { questionsOf } from './ssp-items.ts';

const row = (ref: string, text: string, page = 373) => ({ ref, kind: 'p', text, page });
const chapter = { ref: 'SSP 373', kind: 'h4', text: 'CHAPTER I. THE SEER OF PATMOS', page: 373 };

describe('the Questions for Study out of the corpus', () => {
  test('cuts an item run on over a page break, and leaves the page number out', () => {
    const items = questionsOf([
      row('SSP 372.2', 'Note.-For the benefit of those who may wish'),
      chapter,
      row('SSP 373.1', '1. Who? For what? 374 2. What did John become?'),
      row('SSP 374.1', '3. What does it become? 374 Who said so?', 374),
    ]);
    expect(items.map(({ n, text, refcode }) => [n, text, refcode])).toEqual([
      [1, 'Who? For what?', 'SSP 373.1'],
      [2, 'What did John become?', 'SSP 373.1'],
      [3, 'What does it become? 374 Who said so?', 'SSP 374.1'],
    ]);
  });

  test('keeps an unnumbered row with the item before it, and takes a number with no period', () => {
    const items = questionsOf([
      chapter,
      row('SSP 373.1', '1. Quote Revelation 6:2.'),
      row('SSP 373.2', 'How does it differ?'),
      row('SSP 373.3', '2 Where did they go?'),
    ]);
    expect(items.map((item) => item.text)).toEqual([
      'Quote Revelation 6:2. How does it differ?',
      'Where did they go?',
    ]);
  });

  test('files an item under the church its subheading names', () => {
    const items = questionsOf([
      chapter,
      row('SSP 375.14', 'ephesus.'),
      row('SSP 375.15', '1. Where?'),
    ]);
    expect(items[0]?.section).toBe('ephesus');
  });
});
