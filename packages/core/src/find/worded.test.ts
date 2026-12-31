import { describe, expect, it } from 'bun:test';

import { wordedVerses } from './worded.js';

const read = (text: string): readonly string[] =>
  wordedVerses(text).map((at) => `${String(at.book)} ${String(at.chapter)}:${String(at.verse)}`);

describe('wordedVerses', () => {
  it('reads verses a paragraph names in words, before their chapter or after it', () => {
    expect(
      read('In the third chapter of Genesis and fifteenth verse: “I will put enmities”'),
    ).toEqual(['1 3:15']);
    expect(
      read('the 18th, 19th, and 20th, verses of the 6th chapter of Ephesians, and may'),
    ).toEqual(['49 6:18', '49 6:19', '49 6:20']);
    expect(read('the twenty-first verse of the first chapter of Second Peter')).toEqual([
      '61 1:21',
    ]);
    expect(read('the sixth to the eighth verses of the fourteenth chapter of Revelation')).toEqual([
      '66 14:6',
      '66 14:7',
      '66 14:8',
    ]);
    expect(read('the ninety-seventh verse of the one hundred and nineteenth Psalm')).toEqual([
      '19 119:97',
    ]);
  });

  it('reads none where a book, a chapter or a verse is not named, or the KJV lacks it', () => {
    for (const text of [
      'Read the whole of the fifty-eighth chapter of Isaiah.',
      'Notice particularly the sixth and seventh verses.',
      'the third verse of the second chapter of his poem',
      'the first and second chapters of Ezekiel, and the third verse',
      'the sixth chapter of Matthew. The tenth verse of the hymn',
      'the ninetieth verse of the first chapter of Genesis',
    ])
      expect(read(text)).toEqual([]);
  });
});
