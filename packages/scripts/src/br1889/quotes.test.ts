import { describe, expect, test } from 'bun:test';

import { noBible } from '@manna/core/local-book';

import { correctQuotes } from './quotes.ts';

const verse = 'Rejoice in the Lord alway: and again I say, Rejoice.';
const sources = {
  bible: noBible,
  verseText: (book: number, chapter: number, at: number) =>
    new Map([['50:4:4', verse]]).get(`${String(book)}:${String(chapter)}:${String(at)}`) ?? '',
  kjvWords: new Set(verse.toLowerCase().match(/[a-z]+/g) ?? []),
  capitalised: new Set<string>(),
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

  test('stay when no other reading prints the verse word, when the token is longer, outside a quotation, or when both readings print the same word', () => {
    const texts = [
      '“Rejoice zn the Lord alway.” Phil. 4:4.',
      '“Rejoice in the Lord alway; and again Isay, Rejoice.” Phil. 4:4.',
      'Rejoice zn the Lord. Phil. 4:4.',
      '“Rejoice in the Lord alwey.” Phil. 4:4.',
    ];
    const readings = [
      ['Rejoice ln the Lord'],
      ['and again I say'],
      ['Rejoice in the Lord'],
      ['the Lord alwey', 'alway'],
    ];
    expect(
      texts.map((text, index) => correctQuotes(answer(text), readings[index] ?? [], sources).fixes),
    ).toEqual([[], [], [], []]);
  });

  test('take only the word the verse prints at that place, in its case', () => {
    const verses = new Map([
      ['48:6:8', 'but he that soweth to the Spirit shall of the Spirit reap life everlasting.'],
      [
        '43:4:24',
        'God is a Spirit: and they that worship him must worship him in spirit and in truth.',
      ],
    ]);
    const placed = {
      ...sources,
      verseText: (book: number, chapter: number, at: number) =>
        verses.get(`${String(book)}:${String(chapter)}:${String(at)}`) ?? '',
      kjvWords: new Set(
        [...verses.values()]
          .join(' ')
          .toLowerCase()
          .match(/[a-z]+/g) ?? [],
      ),
    };
    const fixed = [
      correctQuotes(
        answer('“Shall of the Spirit reap fe everlasting.” Gal. 6:8.'),
        ['reap he everlasting'],
        placed,
      ),
      correctQuotes(
        answer('“Must worship him in spzrit and in truth.” John 4:24.'),
        ['in spirit and'],
        placed,
      ),
    ];
    fixed.push(
      correctQuotes(
        answer('of “ut he that soweth to the Spirit.” Gal. 6:8.'),
        ['but he that'],
        placed,
      ),
    );
    expect(fixed.map((corrected) => corrected.paragraph.text)).toEqual([
      '“Shall of the Spirit reap fe everlasting.” Gal. 6:8.',
      '“Must worship him in spirit and in truth.” John 4:24.',
      'of “ut he that soweth to the Spirit.” Gal. 6:8.',
    ]);
  });
});
