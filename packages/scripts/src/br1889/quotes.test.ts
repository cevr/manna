import { describe, expect, test } from 'bun:test';

import { noBible } from '@manna/core/local-book';

import { correctQuotes } from './quotes.ts';

const verse = 'Rejoice in the Lord alway: and again I say, Rejoice.';
const sources = {
  bible: noBible,
  verseText: (book: number, chapter: number, at: number) =>
    new Map([['50:4:4', verse]]).get(`${String(book)}:${String(chapter)}:${String(at)}`) ?? '',
  kjvWords: new Set(verse.toLowerCase().match(/[a-z]+/g) ?? []),
};
const answer = (text: string) => ({ page: 1, kind: 'answer' as const, text });

describe("a Scripture quotation's misread words", () => {
  test('are set to the verse word another reading prints', () => {
    const corrected = correctQuotes(
      answer('“Rejoice zn the Lord alway; aud again I say, Rejoice.” Phil. 4:4.'),
      ['Rejoice in the Lord alway; and again I say'],
      sources,
    );
    expect(corrected.paragraph.text).toBe(
      '“Rejoice in the Lord alway; and again I say, Rejoice.” Phil. 4:4.',
    );
    expect(corrected.fixes.map((fix) => [fix.wrong, fix.right])).toEqual([
      ['zn', 'in'],
      ['aud', 'and'],
    ]);
  });

  test('stay when no other reading prints the verse word, when the token is longer, or outside a quotation', () => {
    const texts = [
      '“Rejoice zn the Lord alway.” Phil. 4:4.',
      '“Rejoice in the Lord alway; and again Isay, Rejoice.” Phil. 4:4.',
      'Rejoice zn the Lord. Phil. 4:4.',
    ];
    const readings = [['Rejoice ln the Lord'], ['and again I say'], ['Rejoice in the Lord']];
    expect(
      texts.map((text, index) => correctQuotes(answer(text), readings[index] ?? [], sources).fixes),
    ).toEqual([[], [], []]);
  });
});
