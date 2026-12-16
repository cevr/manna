import { describe, expect, test } from 'bun:test';

import {
  checkCitations,
  printedCitations,
  type StoredNode,
  type StoredParagraph,
  type Verse,
} from './cite-check.ts';

const text = (value: string): StoredNode => ({ _tag: 'Text', text: value });
const link = (title: string, printed: string): StoredNode => ({
  _tag: 'ScriptureRef',
  title,
  children: [text(printed)],
});
const range = (book: number, chapter: number, from: number, to = from): Verse[] =>
  Array.from({ length: to - from + 1 }, (_, step) => ({ book, chapter, verse: from + step }));

const paragraph = (nodes: readonly StoredNode[], verses: readonly Verse[]): StoredParagraph => ({
  refcode: 'TEST89 1.1',
  page: 1,
  heading: false,
  text: nodes.map((node) => node.text ?? node.children?.[0]?.text ?? '').join(''),
  nodes,
  verses,
});

const kinds = (paragraphs: readonly StoredParagraph[]) =>
  checkCitations(paragraphs, () => true).map((finding) => [finding.kind, finding.token]);

describe('the citation check', () => {
  test('passes a paragraph whose visible citations are its links', () => {
    expect(
      kinds([
        paragraph(
          [
            text('“Riches.” '),
            link('Hebrews 11:24', 'Heb. 11:24-26'),
            text('; '),
            link('1 Peter 1:5', '1 Peter 1:5'),
            text('.'),
          ],
          [...range(58, 11, 24, 26), ...range(60, 1, 5)],
        ),
        paragraph(
          [text('“Blessed.” Verse '), link('Revelation 1:3', '3'), text('.')],
          range(66, 1, 3),
        ),
      ]),
    ).toEqual([]);
  });

  test('names a citation printed twice, a lost separator, a wrong link and a misread name', () => {
    expect(
      kinds([
        paragraph(
          [text('“The host.” '), link('Genesis 1:31', 'Gen. 1:31; 2:1'), text(' 2:1.')],
          [...range(1, 1, 31), ...range(1, 2, 1)],
        ),
        paragraph(
          [text('Read '), link('Matthew 21:38', 'Matt. 21:38-43; 23:32-38'), text('.')],
          [...range(40, 21, 38, 43), ...range(10, 3, 32, 38)],
        ),
        paragraph(
          [text('See '), link('Ephesians 2:10', 'Eph. 2:10'), text('; Ileb. 13:20, 21.')],
          range(49, 2, 10),
        ),
      ]).map(([kind]) => kind),
    ).toEqual([
      'unlinked',
      'doubled',
      'missing separator',
      ...Array.from({ length: 14 }, () => 'verses differ'),
      'unlinked',
    ]);
  });

  test('reads a citation as the page prints it, apart from the reader', () => {
    expect(
      printedCitations('Rom. 8:11; Acts 2:24, and 1 Thess. 4:16, 17. Vol. 4:310').map((found) => [
        found.book,
        found.items.length,
      ]),
    ).toEqual([
      [45, 1],
      [44, 1],
      [52, 2],
    ]);
  });
});
