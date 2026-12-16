import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { settleAlphabet } from './alphabet.ts';
import { onceEach, settleParagraph } from './settle.ts';
import { declarePlaces } from './places.ts';
import { noBible } from '@manna/core/local-book';

const MOSES =
  'Esteeming the reproach of Christ greater riches than the treasures in Egypt: for he had respect unto the recompence of the reward.';

/** Hebrews 11:26 and nothing else. */
const verseText = (book: number, chapter: number, verse: number): string => {
  if (book === 58 && chapter === 11 && verse === 26) return MOSES;
  return '';
};

const settle = (text: string, others: readonly string[]) =>
  settleParagraph({
    page: 311,
    text,
    place: Option.none(),
    others: others.map((other, index) => ({ name: `reading ${String(index)}`, text: other })),
    verseText,
    looks: [],
    recent: [],
  });

const QUOTE = `“${MOSES}”`;

describe("a citation the other readings settle over tesseract's garbled print", () => {
  test('replaces the garbled print instead of setting the settled one beside it', () => {
    const settled = settle(`${QUOTE} Web. 11:26.`, [
      `${QUOTE} Heb. 11:26.`,
      `${QUOTE} Heb. 11:26.`,
      `${QUOTE} Heb. 11:26.`,
    ]);
    expect(settled.text).toBe(`${QUOTE} Heb. 11:26.`);
  });

  test('takes in the rest of a list OCR misread after the citation it read, its semicolon read as a 3', () => {
    const settled = settle(`${QUOTE} Heb. 11:24, 263.`, [
      `${QUOTE} Heb. 11:24, 26.`,
      `${QUOTE} Heb. 11:24, 26.`,
      `${QUOTE} Heb. 11:24, 26.`,
    ]);
    expect(settled.text).toBe(`${QUOTE} Heb. 11:24, 26.`);
  });
});

describe('a settled citation printed once', () => {
  const once = (text: string) => onceEach(text, Option.none());

  test('takes out what the citations before it in the same list already name', () => {
    expect(once('“The host of them.” Gen. 1:31; 2:1 2:1.')).toBe(
      '“The host of them.” Gen. 1:31; 2:1.',
    );
    expect(once('See Acts 13:14, 42, 44; 16:13; 18:1-4, 11 16:13; 18:1-4, 11.')).toBe(
      'See Acts 13:14, 42, 44; 16:13; 18:1-4, 11.',
    );
    expect(once('“The creation.” 2 Peter 3:3, 4, 4.')).toBe('“The creation.” 2 Peter 3:3, 4.');
  });

  test("takes out OCR's leftover numbers, reads a degree sign as a colon and puts back a lost semicolon", () => {
    expect(once('Barnes, on Dan. 2:39° 39.')).toBe('Barnes, on Dan. 2:39.');
    expect(once('“With him in glory.” Col. 3° 3.')).toBe('“With him in glory.” Col. 3:3.');
    expect(once('“Begotten of him.” 1 John 5:1 1:6, 7.')).toBe(
      '“Begotten of him.” 1 John 5:1; 1:6, 7.',
    );
  });

  test('leaves a list that names each verse once as it is', () => {
    const text = '“Riches.” Heb. 11:24-26; 1 Peter 1:5; Rev. 14:6-12.';
    expect(once(text)).toBe(text);
  });
});

describe('the places of relative citations', () => {
  const verses = new Map([
    ['1:1:1', 'In the beginning God created the heaven and the earth.'],
    [
      '1:1:2',
      'And the earth was without form, and void; and darkness was upon the face of the deep.',
    ],
    ['2:20:8', 'Remember the sabbath day, to keep it holy.'],
  ]);
  const verseText = (book: number, chapter: number, verse: number) =>
    verses.get(`${String(book)}:${String(chapter)}:${String(verse)}`) ?? '';
  const answer = (text: string) => ({ page: 1, kind: 'answer' as const, text });

  test('declare the chapter the reading cited last when the quoted words are its verse', () => {
    const placed = declarePlaces(
      [
        answer('“In the beginning God created the heaven and the earth.” Gen. 1:1.'),
        answer(
          '“And the earth was without form, and void; and darkness was upon the face of the deep.” Verse 2.',
        ),
      ],
      noBible,
      verseText,
      [],
    );
    expect(placed.paragraphs[1]?.placed).toEqual([{ printed: 'Verse 2', place: 'Genesis 1' }]);
    expect(placed.declared.map((entry) => entry.rule)).toEqual(['carried']);
  });

  test('declare none when the quoted words are not that verse, and none for a chapter of another work', () => {
    const placed = declarePlaces(
      [
        answer('“In the beginning God created the heaven and the earth.” Gen. 1:1.'),
        answer('“Remember the sabbath day, to keep it holy.” Verse 8.'),
        answer('“The myriads of Turkish horse.” — Gibbon’s Rome, chap. 57.'),
      ],
      noBible,
      verseText,
      [],
    );
    expect(placed.paragraphs[1]?.placed).toBeUndefined();
    expect(placed.unplaced.map((entry) => entry.printed)).toEqual(['Verse 8', 'chap. 57']);
  });
});

describe("a question's tokens outside the alphabet", () => {
  test('are settled by what most other readings print in their place', () => {
    const settled = settleAlphabet(
      '15. Did the Lord say he would return émmedia“ely after the tribulation?',
      [
        '15. Did the Lord say he would return immediately after the tribulation?',
        '15. Did the Lord say he would return immediately after the tribu-\nlation?',
      ],
    );
    expect(settled).toEqual({
      text: '15. Did the Lord say he would return immediately after the tribulation?',
      settled: 1,
      left: [],
    });
  });
});
