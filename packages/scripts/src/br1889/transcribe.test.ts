import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import fixture from './fixture/pages-162-164.json' with { type: 'json' };
import type { BookPage } from './layout.ts';
import { inPrintOrder } from './turns.ts';
import { mendOpening, wordCountsOf } from './opening.ts';
import {
  cleanCitations,
  cleanText,
  linesOf,
  questionHints,
  transcribeProse,
  transcribeReading,
  vocabularyOf,
  type PageLine,
} from './transcribe.ts';

const pages: readonly BookPage[] = fixture.pages.map((page) => ({
  page: page.page,
  copy: 'A',
  pdfPage: page.pdfPage,
  lines: page.lines,
}));
const lines = linesOf(pages);
const vocabulary = vocabularyOf(pages);

/** The lines from just after `title` to the line before `until`, else to the end. */
const between = (title: string, until: (line: PageLine) => boolean): readonly PageLine[] => {
  const from = lines.findIndex((line) => line.text.startsWith(title)) + 1;
  const to = lines.findIndex((line, index) => index > from && until(line));
  return lines.slice(from, to + (lines.length + 1) * Number(to < 0));
};

const departing = transcribeReading(
  { title: 'Departing and Being with Christ', page: 162 },
  between('Departing and Being', (line) => line.page > 162),
  vocabulary,
);
const absent = transcribeReading(
  { title: 'Absent from the Body', page: 163 },
  between('Absent from the Body', () => false),
  vocabulary,
);

const questions = (paragraphs: readonly { readonly kind: string; readonly text: string }[]) =>
  paragraphs
    .filter((paragraph) => paragraph.kind === 'question')
    .map((paragraph) => paragraph.text);

describe('the transcription of the fixture pages (pp. 162-164 of copy A)', () => {
  test('pins the page images the fixture was read from', () => {
    expect(fixture.pages.map((page) => [page.page, page.pdfPage, page.pngSha256])).toEqual([
      [162, 165, '0727b68c09a0defe25e8fc8d85b5c36ba302734853669aadbe5c95c68064b00c'],
      [163, 166, '8393cfbd265f6539b268f369d813e35e94c6446e094068c37526dc7553b04a13'],
      [164, 167, 'ee404553c0e44634935ba1c45605d737cba4be2f309eaa31bf7e9184a81603ac'],
    ]);
  });

  test('heads a reading with its title and restores the drawn initial of question 1', () => {
    expect(departing.paragraphs[0]).toEqual({
      page: 162,
      kind: 'heading',
      level: 2,
      text: 'Departing and Being with Christ',
    });
    expect(departing.paragraphs[1]).toEqual({
      page: 162,
      kind: 'question',
      text: '1. When writing to the Philippians, in what condition did the apostle find himself?',
    });
  });

  test('numbers every question in sequence, mending a number OCR misread', () => {
    expect(questions(departing.paragraphs).map((text) => text.split('.')[0])).toEqual([
      '1',
      '2',
      '3',
      '4',
    ]);
    expect(questions(absent.paragraphs).map((text) => Number(text.split('.')[0]))).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
    ]);
    expect(absent.questions).toBe(13);
    expect(absent.fixes).toEqual([
      { reading: 'Absent from the Body', page: 164, printed: 'rz', number: 11, by: 'sequence' },
    ]);
  });

  test('joins a question cut by the page and keeps a number inside an answer as prose', () => {
    expect(questions(absent.paragraphs)[6]).toBe(
      '7. How is it proved that Paul looked forward to the redeemed state, beyond the resurrection, when he expressed a desire to be clothed upon with the house from heaven?',
    );
    expect(
      absent.paragraphs.find((paragraph) => paragraph.page === 164 && paragraph.kind === 'question')
        ?.text,
    ).toBe('8. When is the Jody to be redeemed?');
    expect(absent.breaks).toEqual([
      {
        kind: 'stray',
        inNote: false,
        reading: 'Absent from the Body',
        page: 164,
        expected: 11,
        printed: '12',
        text: '12. This life we have in prospect, dy faith. This life is equivalent to the',
      },
    ]);
  });

  test('reads citations in the book form and notes under their header', () => {
    expect(departing.paragraphs[2]?.text).toEndWith('Phil. 1:23.');
    expect(questions(absent.paragraphs)[11]).toBe(
      '12. To what condition, then, does the apostle refer by the words (2 Cor. 5:6), “At home in the body”?',
    );
    expect(absent.paragraphs.find((paragraph) => paragraph.text.startsWith('Not till'))?.text).toBe(
      'Not till he is redeemed from all that is mortal and corruptible. 1 Cor. 15:50; 1 Thess. 4:17.',
    );
    const notes = [...departing.paragraphs, ...absent.paragraphs]
      .filter((paragraph) => paragraph.kind === 'note')
      .map((paragraph) => paragraph.text.split(' ').slice(0, 4).join(' '));
    expect(notes).toContain('Notes. — The dead');
    expect(notes).toContain('Note. — To be');
    expect(
      departing.paragraphs.some((paragraph) =>
        paragraph.text.includes('which clearly implies that'),
      ),
    ).toBe(true);
  });

  test('splits a note OCR joined to the answer before it', () => {
    const glued = transcribeReading(
      { title: 'T', page: 1 },
      [
        { page: 1, text: '' },
        { page: 1, text: '2. What was said?' },
        { page: 1, text: '“Given to the Medes.” Verse 28. Nore. — Cyaxares was king.' },
      ],
      vocabulary,
    );
    expect(glued.paragraphs.slice(1).map((paragraph) => [paragraph.kind, paragraph.text])).toEqual([
      ['question', '2. What was said?'],
      ['answer', '“Given to the Medes.” Verse 28.'],
      ['note', 'Note. — Cyaxares was king.'],
    ]);
  });

  test('runs a paragraph on over a page unless its last line ends what it says, a colon with its dash included', () => {
    const turned = (end: string) =>
      transcribeReading(
        { title: 'T', page: 1 },
        [
          { page: 1, text: '' },
          { page: 1, text: '2. What was said?' },
          { page: 1, text: `The report says${end}` },
          { page: 2, text: '' },
          { page: 2, text: '“Among all religious persecutions no victim suffered.”' },
        ],
        vocabulary,
      )
        .paragraphs.slice(2)
        .map((paragraph) => paragraph.text);
    expect(turned(' of')).toEqual([
      'The report says of “Among all religious persecutions no victim suffered.”',
    ]);
    expect(turned(' in that State : —')).toEqual([
      'The report says in that State: —',
      '“Among all religious persecutions no victim suffered.”',
    ]);
  });

  test('follows the page where it tells: a first line set off breaks, a flush one runs on', () => {
    const turned = (end: string, turn: 'set off' | 'flush') =>
      transcribeReading(
        { title: 'T', page: 1 },
        [
          { page: 1, text: '' },
          { page: 1, text: '2. What was said?' },
          { page: 1, text: `The note says${end}` },
          { page: 2, text: '' },
          { page: 2, text: 'Num. 25:1-9. One notable case is brought to view.', turn },
        ],
        vocabulary,
      )
        .paragraphs.slice(2)
        .map((paragraph) => paragraph.text);
    expect(turned(' in this respect.', 'flush')).toEqual([
      'The note says in this respect. Num. 25:1-9. One notable case is brought to view.',
    ]);
    expect(turned(' in No. 11,', 'set off')).toEqual([
      'The note says in No. 11,',
      'Num. 25:1-9. One notable case is brought to view.',
    ]);
  });
});

describe('mendOpening', () => {
  const counts = wordCountsOf(pages);

  test('drops the specks before a drawn initial and restores its letter', () => {
    expect(mendOpening('1. Eae HAT did the apostle say?', Option.none(), counts)).toBe(
      '1. What did the apostle say?',
    );
  });

  test('takes the second reading of the page when tesseract lost the question', () => {
    expect(
      mendOpening(
        '1. become?',
        Option.some('HEN man had been created from the dust, what did he become?'),
        counts,
      ),
    ).toBe('1. When man had been created from the dust, what did he become?');
  });
});

describe('a citation OCR misread', () => {
  test('reads the letters OCR prints for a verse number as its digits', () => {
    expect(cleanCitations('Christ the Lord.” Luke 2: to, 11.')).toBe(
      'Christ the Lord.” Luke 2:10, 11.',
    );
    expect(cleanCitations('“With flesh.” Verses 10, Il.')).toBe('“With flesh.” Verses 10, 11.');
    expect(cleanCitations('“Did sit.” Dan. 7:9, Io.')).toBe('“Did sit.” Dan. 7:9, 10.');
  });
});

describe('a question number', () => {
  test.each([
    ['2: To whom do people really pay homage?', '2. To whom do people really pay homage?'],
    ['2 To whom do people really pay homage?', '2. To whom do people really pay homage?'],
    ['2 2. To whom do people really pay homage?', '2. To whom do people really pay homage?'],
    ['2. 2: To whom do people really pay homage?', '2. To whom do people really pay homage?'],
  ])('is printed once when OCR read it with another mark or twice: %s', (head, question) => {
    const line = (text: string): PageLine => ({ page: 63, text, turn: 'unread' });
    const read = transcribeReading(
      { title: 'T', page: 63 },
      [
        '1. What did this council decree?',
        '“That Christians shall not Judaize.” Canon 29.',
        '',
        head,
        '“To whom ye yield yourselves servants.” Rom. 6:16.',
        '',
        '3. What next?',
        '“Next.” Gen. 1:1.',
      ].map(line),
      new Map(),
      questionHints(['2. To whom do people really pay homage?']),
    );
    expect(read.paragraphs.filter((found) => found.kind === 'question')[1]?.text).toBe(question);
  });
});

describe("a reading's first page", () => {
  test('reads its blocks in the order the page prints them, a question tesseract read after the answer under it put back', () => {
    const placed = [
      { text: 'Unity of Believers.', left: 600, top: 1534 },
      {
        text: 'HAT relation do the Father and the Son sustain to each other?',
        left: 300,
        top: 1623,
      },
      { text: '“I and my Father are one.” John 10:30.', left: 300, top: 1684 },
      { text: '2. In what does this oneness consist?', left: 200, top: 1749 },
      { text: '“I can of mine own self do nothing:', left: 200, top: 1804 },
      { text: '3. What did Christ ask the Father?', left: 200, top: 1952 },
    ];
    const read = [
      'Unity of Believers.',
      'HAT relation do the Father and the Son sustain to each other?',
      '“I and my Father are one.” John 10:30.',
      '',
      '“I can of mine own self do nothing:',
      '',
      '2. In what does this oneness consist?',
      '3. What did Christ ask the Father?',
    ];
    expect(inPrintOrder(read, placed)).toEqual([
      'Unity of Believers.',
      'HAT relation do the Father and the Son sustain to each other?',
      '“I and my Father are one.” John 10:30.',
      '',
      '2. In what does this oneness consist?',
      '“I can of mine own self do nothing:',
      '',
      '3. What did Christ ask the Father?',
    ]);
    const inOrder = read.slice(0, 3);
    expect(inPrintOrder(inOrder, placed)).toBe(inOrder);
  });
});

describe('a mark OCR read from no ink', () => {
  test.each([
    ['Russia, 1,519,810 men, | 181,000 horses', 'Russia, 1,519,810 men, 181,000 horses'],
    ['marked off by the Sabbath ?=— The week.', 'marked off by the Sabbath?— The week.'],
    ['demand the best ?>— He gives everything.', 'demand the best?— He gives everything.'],
    ['the Scriptures >—Object, intention', 'the Scriptures?—Object, intention'],
    ['be? — Christ and his coming', 'be? — Christ and his coming'],
    ['p. 118. | “Alexander', 'p. 118. “Alexander'],
    ['| 483 Years.', '| 483 Years.'],
  ])('%s', (read, printed) => {
    expect(cleanText(read)).toBe(printed);
  });
});

describe('a paragraph the page prints whole', () => {
  const line = (text: string): PageLine => ({ page: 102, text, turn: 'unread' });
  const read = (texts: readonly string[], second: Option.Option<string> = Option.none()) =>
    transcribeReading(
      { title: 'The Judgment', page: 102 },
      texts.map(line),
      new Map(),
      new Map(),
      second,
    )
      .paragraphs.slice(1)
      .map((paragraph) => `${paragraph.kind}: ${paragraph.text}`);

  test.each([
    [
      'a word cut by its hyphen, a stray mark before its end',
      ['to test the faith of those en-', '', '‘gaged in it. It was so.'],
    ],
    [
      'a line opening lower case after a stray mark',
      ['On the whole,', '', '_ it is evident that the apostle.'],
    ],
    [
      'a word cut by its hyphen, a dash read before its end',
      ['thy memorial, O Lord, through-', '', '- out all generations.” Ps. 135:13.'],
    ],
  ] as const)('runs on: %s', (_, texts) => {
    const found = read([
      '1. What was the result?',
      '“It was done.” Rev. 1:1.',
      '',
      'Note. — In every movement,',
      ...texts,
    ]);
    expect(found).toHaveLength(3);
    expect(found[2]).not.toMatch(/[‘_]\s?(?:gaged|it is)|- out/);
  });

  test('a question goes on across a line that opens "and" and asks', () => {
    expect(
      read([
        '1. What was the result?',
        '“It was done.” Rev. 1:1.',
        '',
        '2. When this building was completed, for what purpose was it used?',
        'and who daily officiated in the first apartment?',
        '“The priests went always into the first tabernacle.” Heb. 9:6.',
      ]).slice(2),
    ).toEqual([
      'question: 2. When this building was completed, for what purpose was it used? and who daily officiated in the first apartment?',
      'answer: “The priests went always into the first tabernacle.” Heb. 9:6.',
    ]);
  });

  test('a piece of the title beside the drop capital goes, the drop capital line is not read twice', () => {
    expect(
      read(
        [
          'Judgment.',
          '',
          'HAT great event will take place?',
          '',
          '“For the Lord himself shall descend.” 1 Thess. 4:16.',
        ],
        Option.some('WHAT great event will take place?'),
      ),
    ).toEqual([
      'question: 1. WHAT great event will take place?',
      'answer: “For the Lord himself shall descend.” 1 Thess. 4:16.',
    ]);
  });

  test("the first answer keeps words that are the title's, and loses the drop capital's art before its quotation", () => {
    const opening = (texts: readonly string[], title: string) =>
      transcribeReading(
        { title, page: 102 },
        texts.map(line),
        new Map(),
        new Map(),
        Option.some('IN his creation, with whom is man compared?'),
      ).paragraphs[2]?.text;
    expect(
      opening(
        [
          'N his creation, with whom is man compared?',
          '',
          '“What is man, that thou art mindful of him?” Heb. 2:6.',
        ],
        'What is Man?',
      ),
    ).toBe('“What is man, that thou art mindful of him?” Heb. 2:6.');
    expect(
      opening(
        [
          'N his creation, with whom is man compared?',
          '',
          'x oof “Then verily the first covenant.” Heb. 9:1.',
        ],
        'The Sanctuary',
      ),
    ).toBe('“Then verily the first covenant.” Heb. 9:1.');
  });

  test('prose runs on after a word cut by its hyphen', () => {
    expect(
      transcribeProse(
        'The Game of Life',
        589,
        ['whose arch is em-', '', '» bellished by two monsters.'].map(line),
      ).map((paragraph) => paragraph.text),
    ).toEqual(['The Game of Life', 'whose arch is embellished by two monsters.']);
  });
});
