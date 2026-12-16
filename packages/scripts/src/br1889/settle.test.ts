import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { settleAlphabet } from './alphabet.ts';
import { settleParagraph } from './settle.ts';
import { faultsOf, printedNames } from './visible.ts';
import { planLocalBook } from '@manna/core/local-book';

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

describe('the visible-text count', () => {
  const meta = {
    code: 'TEST89',
    title: 'A Test',
    author: 'Nobody',
    year: 1889,
    publisher: 'None',
    shelf: 'pioneer-library',
    source: { url: 'https://example.invalid/t.pdf', sha256: '0'.repeat(64) },
  };
  const faults = (texts: readonly string[]) => {
    const rows = planLocalBook({
      meta,
      paragraphs: texts.map((text) => ({ page: 1, kind: 'answer' as const, text })),
    }).rows;
    return rows
      .flatMap((row) => faultsOf(row, printedNames(rows)))
      .map((fault) => [fault.kind, fault.token]);
  };

  test('finds a near-miss of a book name, a trailing number and a stray mark, and passes clean text', () => {
    expect(
      faults([
        '“Riches.” Heb. 11:26; Web. 11:26.',
        '“A lamp.” Ps. 119:105, 130, 1303.',
        '“The law.” \\ 1 Cor. 15:56.',
        '“In the beginning.” Gen. 1:1. Verse 2; Nerse 2.',
      ]),
    ).toEqual([
      ['near-miss', 'Web. 11:26'],
      ['trailing number', '1303'],
      ['stray mark', '\\'],
      ['near-miss', 'Nerse 2'],
    ]);
    expect(faults(['“Riches.” Heb. 11:26. See verse 27, and 1 Cor. 15:56; 2 Kings 20.'])).toEqual(
      [],
    );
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
