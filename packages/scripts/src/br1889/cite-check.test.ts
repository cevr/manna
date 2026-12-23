import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { EXPLAINED, MISPRINTS, NARROWED, explanationOf } from './explained.ts';
import { checkCitations, type StoredNode, type StoredParagraph, type Verse } from './findings.ts';
import { printedCitations } from './printed.ts';
import { SETTLED_WORDS } from './settled-words.ts';
import {
  BREAK_LOOKS,
  CITATION_LOOKS,
  INDENT_KEYS,
  LINE_FIXES,
  MISMATCH_LOOKS,
  PAGE_READS,
  PLACE_LOOKS,
  TEXT_FIXES,
  STRUCTURE_KEYS,
  TURN_KEYS,
  UNREAD_LOOKS,
} from './settled.ts';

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
  table: false,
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
      'unequal verses',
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

  test.each([
    [
      '"Ex. 20:ro." for Ex. 20:10',
      [text('“The seventh day.” '), link('Exodus 20:1', 'Ex. 20'), text(':ro.')],
      [{ book: 2, chapter: 20, verse: 0 }],
    ],
    [
      '"1 Cor. 1:to." for 1 Cor. 1:10',
      [text('“Speak the same.” '), link('1 Corinthians 1:1', '1 Cor. 1'), text(':to.')],
      [{ book: 46, chapter: 1, verse: 0 }],
    ],
    [
      '"Rev. 10:ll." for Rev. 10:11',
      [text('“Prophesy again.” '), link('Revelation 10:1', 'Rev. 10'), text(':ll.')],
      [{ book: 66, chapter: 10, verse: 0 }],
    ],
    [
      '"Col. 1:." with its verse lost',
      [text('“In whom we have.” '), link('Colossians 1:1', 'Col. 1'), text(':.')],
      [{ book: 51, chapter: 1, verse: 0 }],
    ],
    [
      '"James 1:27," ending the paragraph',
      [text('“Pure religion.” '), link('James 1:27', 'James 1:27'), text(',')],
      range(59, 1, 27),
    ],
    [
      '"Rev. 22:11, 12: 11, 12." printed twice',
      [
        text('“He that is unjust.” '),
        link('Revelation 22:11', 'Rev. 22:11, 12'),
        text(': 11, 12.'),
      ],
      range(66, 22, 11, 12),
    ],
    [
      'Isa. 56:1, 2 stored as 56:1',
      [text('“Keep ye judgment.” '), link('Isaiah 56:1', 'Isa. 56:1, 2'), text('.')],
      range(23, 56, 1),
    ],
    [
      'Rev. 13:10-17 stored as 13:10',
      [text('“Here is the patience.” '), link('Revelation 13:10', 'Rev. 13:10-17'), text('.')],
      range(66, 13, 10),
    ],
    [
      'Rev. 1:1 stored as all of Rev. 1',
      [text('“The Revelation.” '), link('Revelation 1:1', 'Rev. 1:1'), text('.')],
      [{ book: 66, chapter: 1, verse: 0 }],
    ],
    ['"Heb. II:6." left unlinked', [text('“Without faith.” Heb. II:6.')], []],
    [
      '"T John 3:12." for 1 John 3:12, linked to John 3:12',
      [text('“Not as Cain.” T '), link('John 3:12', 'John 3:12'), text('.')],
      range(43, 3, 12),
    ],
    [
      '"J 1 Peter 3:18." with a stray mark before the number',
      [text('“To God.” J '), link('1 Peter 3:18', '1 Peter 3:18'), text('.')],
      range(60, 3, 18),
    ],
    ['"John 8:56." standing alone', [link('John 8:56', 'John 8:56'), text('.')], range(43, 8, 56)],
  ] as const)('flags a seeded corruption: %s', (_, nodes, verses) => {
    expect(kinds([paragraph(nodes, verses)]).length).toBeGreaterThan(0);
  });

  test('holds a citation against the page readings where its text and link agree', () => {
    const readings = () => [
      { name: 'A-tess', text: 'the wrath of God.” Rev. 14:9.\n2. Who', next: '' },
      { name: 'A-vision', text: 'the wrath of God.” Rev. 14 : 9.\n2. Who', next: '' },
      { name: 'B-tess', text: 'the wrath of God." Rev. 14: 9.', next: '' },
      { name: 'B-vision', text: 'the wrath of God.” Rev. 14:9.', next: '' },
    ];
    const one = (printed: string, title: string, verses: readonly Verse[]) =>
      checkCitations(
        [paragraph([text('the wrath of God.” '), link(title, printed), text('.')], verses)],
        () => true,
        () => '',
        readings,
      )
        .filter((finding) => finding.kind === 'the readings print otherwise')
        .map((finding) => finding.token);
    expect(one('Rev. 14:8-10', 'Revelation 14:8', range(66, 14, 8, 10))).toEqual([
      'Rev. 14:8-10 (readings: 14 9; 4 of 4)',
    ]);
    expect(one('Rev. 14:9', 'Revelation 14:9', range(66, 14, 9))).toEqual([]);
  });

  test('holds the number before a numbered book against the page readings', () => {
    const readings = (cited: string) => () => [
      { name: 'A-tess', text: `brother's righteous.” ${cited} 3:12.\n4. Can`, next: '' },
      { name: 'A-vision', text: `brother's righteous.i\nI John 3: 12.`, next: '' },
      { name: 'B-tess', text: `brother’s righteous.”\n\n1 John 3: 12. (523)`, next: '' },
      { name: 'B-vision', text: `brother's righteous."\nI John 3 : 12.`, next: '' },
    ];
    const one = (cited: string, printed: string, title: string, verses: readonly Verse[]) =>
      checkCitations(
        [paragraph([text('his brother’s righteous.” '), link(title, printed), text('.')], verses)],
        () => true,
        () => '',
        readings(cited),
      )
        .filter((finding) => finding.kind === 'numbered book misread')
        .map((finding) => finding.token);
    expect(one('John', 'John 3:12', 'John 3:12', range(43, 3, 12))).toEqual([
      'John 3:12 (readings: - 1 1 1)',
    ]);
    expect(one('1 John', '2 John 3:12', '2 John 1:12', range(63, 1, 12))).toEqual([
      '2 John 3:12 (readings: 1 1 1 1)',
    ]);
    expect(one('T John', '1 John 3:12', '1 John 3:12', range(62, 3, 12))).toEqual([]);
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

  test("holds a relative link its quoted words confirm only where the anchor's verses do not hold them", () => {
    const verses = new Map([
      ['40:24:8', 'All these are the beginning of sorrows.'],
      ['41:13:8', 'For nation shall rise against nation: these are the beginnings of sorrows.'],
    ]);
    const verseOf = (book: number, chapter: number, verse: number) =>
      verses.get(`${String(book)}:${String(chapter)}:${String(verse)}`) ?? '';
    const question = paragraph([text('5. What did he say these would be?')], []);
    const anchor = paragraph(
      [text('“Tell us.” '), link('Matthew 24:3', 'Matt. 24:3'), text('.')],
      range(40, 24, 3),
    );
    const answer = (title: string, book: number, chapter: number) =>
      paragraph(
        [text('“All these are the beginning of sorrows.” Verse '), link(title, '8'), text('.')],
        range(book, chapter, 8),
      );
    const found = (title: string, book: number, chapter: number) =>
      checkCitations([question, anchor, answer(title, book, chapter)], () => true, verseOf).map(
        (finding) => finding.kind,
      );
    expect(found('Mark 13:8', 41, 13)).toEqual(['relative elsewhere']);
    expect(found('Matthew 24:8', 40, 24)).toEqual([]);
  });

  test("explains a relative link a look places only in the look's chapter", () => {
    const on392 = (title: string, book: number, chapter: number): StoredParagraph => ({
      ...paragraph(
        [text('The king of the north comes against him. See verse '), link(title, '40'), text('.')],
        range(book, chapter, 40),
      ),
      refcode: 'BRHC89 392.17',
      page: 392,
    });
    const explained = (title: string, book: number, chapter: number) =>
      checkCitations([on392(title, book, chapter)], () => true).map((finding) => [
        finding.kind,
        Option.isSome(explanationOf(finding)),
      ]);
    expect(explained('Daniel 11:40', 27, 11)).toEqual([['relative with no anchor', true]]);
    expect(explained('Daniel 2:40', 27, 2)).toEqual([['relative with no anchor', false]]);
  });
});

describe('the fix tables', () => {
  test('hold the rows their committed snapshot pins: a row dropped or changed shows here, in the same commit', () => {
    const tables = {
      'settled words': SETTLED_WORDS,
      'text fixes': TEXT_FIXES,
      'line fixes': LINE_FIXES,
      'citation looks': CITATION_LOOKS,
      'break looks': BREAK_LOOKS,
      'mismatch looks': MISMATCH_LOOKS,
      'place looks': PLACE_LOOKS,
      'unread looks': UNREAD_LOOKS,
      'page reads': PAGE_READS,
      'turn keys': TURN_KEYS,
      'structure keys': STRUCTURE_KEYS,
      'indent keys': INDENT_KEYS,
      explained: EXPLAINED,
      narrowed: NARROWED,
      misprints: MISPRINTS,
    };
    expect(
      Object.fromEntries(
        Object.entries(tables).map(([name, rows]) => [
          name,
          // oxlint-disable-next-line effect/noGlobals -- a hash of the rows as written, no codec
          [rows.length, Bun.hash(JSON.stringify(rows)).toString(16)],
        ]),
      ),
    ).toEqual({
      'settled words': [427, 'b67c478e12333c1a'],
      'text fixes': [229, 'b3e767330cf62fbf'],
      'line fixes': [13, 'ac7bea9aed3499cf'],
      'citation looks': [118, '462c1c75e66f4ee0'],
      'break looks': [1, '925ffb01ecdf55f4'],
      'mismatch looks': [0, 'f79406e351348da1'],
      'place looks': [14, '601e4e0923ec31eb'],
      'unread looks': [1, '1c245e99f4fc7014'],
      'page reads': [8, '3b90fa9d26766ba4'],
      'turn keys': [0, 'f79406e351348da1'],
      'structure keys': [9, '7e7440369326956b'],
      'indent keys': [5, '155084649d7ef116'],
      explained: [25, '31aee0070f740e3c'],
      narrowed: [0, 'f79406e351348da1'],
      misprints: [1, 'ff734dc034d61694'],
    });
  });
});
