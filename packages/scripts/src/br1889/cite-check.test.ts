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
          [
            link('Revelation 1:1', 'Rev. 1:1'),
            text('. “Blessed.” Verse '),
            link('Revelation 1:3', '3'),
            text('.'),
          ],
          [...range(66, 1, 1), ...range(66, 1, 3)],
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

  test('names a citation OCR left unsettled after it, and a link past or short of the print', () => {
    expect(
      kinds([
        paragraph(
          [text('“Turn ye.” '), link('Ezekiel 18:1', 'Eze. 18'), text(':')],
          range(26, 18, 1),
        ),
        paragraph(
          [text('“Tidings.” '), link('Luke 2:1', 'Luke 2'), text(': to, 11.')],
          range(42, 2, 1),
        ),
        paragraph(
          [text('“His own.” '), link('John 1:10', 'John 1:10'), text(', 11: ro, 11.')],
          range(43, 1, 10),
        ),
        paragraph(
          [text('“The rock.” '), link('1 Corinthians 10:2', '1 Cor. 10:2-4'), text('.,')],
          range(46, 10, 2, 4),
        ),
        paragraph(
          [text('Seals\t'), link('Revelation 6:1', 'Rev. 6: 1'), text(' White, from 31')],
          range(66, 6, 1),
        ),
        paragraph(
          [text('United States, '), link('Revelation 13:11', 'Rev. 13:11-17. 1776'), text('.')],
          range(66, 13, 11, 17),
        ),
        paragraph(
          [text('Is stated in verses '), link('Revelation 9:12', '12'), text(' and 13?')],
          range(66, 9, 12),
        ),
      ])
        .map(([kind]) => kind)
        .filter((kind) => kind === 'garbled tail' || String(kind).startsWith('link ')),
    ).toEqual([
      'garbled tail',
      'garbled tail',
      'garbled tail',
      'garbled tail',
      'garbled tail',
      'link wider than the print',
      'link narrower than the print',
    ]);
    expect(
      kinds([
        paragraph(
          [text('the year of jubilee (Num. '), link('Numbers 24:17', '24:17'), text(') to appear')],
          range(4, 24, 17),
        ),
        paragraph(
          [text('Christ said: '), link('Luke 17:34', 'Luke 17:34'), text(': “I tell you.”')],
          range(42, 17, 34),
        ),
      ]).filter(([kind]) => kind === 'garbled tail'),
    ).toEqual([]);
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

  test('holds each relative link to the chapter the page gives it', () => {
    const found = checkCitations(
      [
        paragraph([text('1. What is said of the abyss?')], []),
        paragraph(
          [text('“Darkness was upon the deep.” '), link('Genesis 1:2', 'Gen. 1:2'), text('.')],
          range(1, 1, 2),
        ),
        paragraph(
          [text('2. To what do the locusts of verse '), link('Genesis 1:3', '3'), text(' refer?')],
          range(1, 1, 3),
        ),
        paragraph(
          [
            text('(Mark 14:53), spit upon (verse '),
            link('Matthew 26:65', '65'),
            text('). '),
            link('Hebrews 4:9', 'Heb. 4:9'),
            text('. “And when the dragon [Satan, see verse '),
            link('Hebrews 4:9', '9'),
            text('] saw.” '),
            link('Revelation 12:13', 'Rev. 12:13'),
            text('.'),
          ],
          [...range(40, 26, 65), ...range(58, 4, 9), ...range(66, 12, 13)],
        ),
        paragraph(
          [
            text('“The empire of the Romans filled the world.” — Gibbon, chap. '),
            link('Romans 3:1', '3'),
            text('.'),
          ],
          [{ book: 45, chapter: 3, verse: 0 }],
        ),
        paragraph([text('3. Was this really necessary?')], []),
        paragraph(
          [
            text('Clean by the law ('),
            link('Numbers 9:1', 'Num. 9'),
            text('; '),
            link('2 Chronicles 30:1', '2 Chron. 30'),
            text('; '),
            link('John 18:28', 'John 18:28'),
            text('). See verse '),
            link('John 18:8', '8'),
            text('.'),
          ],
          [...range(4, 9, 0), ...range(14, 30, 0), ...range(43, 18, 28), ...range(43, 18, 8)],
        ),
        paragraph(
          [
            link('Mark 14:53', 'Mark 14:53'),
            text('. “He that hath the Son hath life.” Verse '),
            link('1 John 5:12', '12'),
            text('.'),
          ],
          [...range(41, 14, 53), ...range(62, 5, 12)],
        ),
      ],
      () => true,
      (book, chapter, verse) =>
        new Map([
          [
            '62:5:12',
            'He that hath the Son hath life; and he that hath not the Son of God hath not life.',
          ],
        ]).get(`${String(book)}:${String(chapter)}:${String(verse)}`) ?? '',
    ).filter(
      (finding) => finding.kind.startsWith('relative') || finding.kind === 'book named in words',
    );
    expect(found.map((finding) => [finding.kind, finding.token.split(' (')[0]])).toEqual([
      ['relative with no anchor', 'verse 3 → Genesis 1:3'],
      ['relative elsewhere', 'verse 65 → Matthew 26:65'],
      ['relative elsewhere', 'verse 9 → Hebrews 4:9'],
      ['book named in words', 'chap. 3 → Romans 3:1'],
      ['book named in words', 'verse 8 → John 18:8'],
    ]);
  });
});
