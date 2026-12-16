import { describe, expect, test } from 'bun:test';

import { settleWords } from './alphabet.ts';
import { dropLoneNames, headpieceOf, joinCitationLines, underFirstQuestion } from './book.ts';
import { dropHeadpieces } from './captions.ts';
import {
  furniturePoint,
  joinedHeadpiecesOf,
  leftoversOf,
  pageTurnsOf,
  settledRowsLeft,
} from './check.ts';

const answer = (text: string, page = 37) => ({ page, kind: 'answer' as const, text });

describe('a word OCR misread', () => {
  const readings = [
    'he said, All these are the beginning of sorrows. Verse 8.',
    'All these are the beginning of sorrows.” Verse 8.',
    'All these are the deginning of sorrows. Verse 8.',
  ];
  const misread = (word: string) => word === 'deginning' || word === 'sorrowz';
  const known = (word: string) => word !== 'deginning' && word !== 'sorrowz';

  test('is set to the word two or more and most of the readings print between the same words', () => {
    const settled = settleWords(
      '“All these are the deginning of sorrows.” Verse 8.',
      readings,
      misread,
      known,
    );
    expect(settled.text).toBe('“All these are the beginning of sorrows.” Verse 8.');
    expect(settled.settled).toEqual([{ from: 'deginning', to: 'beginning' }]);
  });

  test('stays when the readings split, print a word far from it, or the book does not know theirs', () => {
    const split = [
      'All these are the beginning of sorrows.',
      'All these are the dawning of sorrows.',
    ];
    expect(
      settleWords('All these are the deginning of sorrows.', split, misread, known).settled,
    ).toEqual([]);
    const far = ['All these are the end of sorrows.', 'All these are the end of sorrows.'];
    expect(
      settleWords('All these are the deginning of sorrows.', far, misread, known).settled,
    ).toEqual([]);
    expect(
      settleWords(
        'All these are the deginning of sorrows.',
        readings,
        misread,
        (word) => word === 'these',
      ).settled,
    ).toEqual([]);
  });
});

describe("the next reading's headpiece", () => {
  const line = (page: number, text: string) => ({ page, text });

  test('is every line on its title page before its title; a cited quotation there goes under the first question', () => {
    const end = line(511, 'The end of the last reading.');
    const opens = line(512, '‘“Whatsoever my eyes desired I kept not from them; I withheld not');
    const cited = line(512, 'from any joy.’? Eccl.2:10.');
    const own = [
      end,
      line(512, ''),
      line(512, 'BE KNOWN UNTO ALL MEN'),
      opens,
      cited,
      line(512, ''),
    ];
    const split = headpieceOf(own, 512, 500);
    expect(split.kept).toEqual([end]);
    expect(split.plate.map((found) => found.text)).toEqual(['BE KNOWN UNTO ALL MEN']);
    expect(split.carried).toEqual([opens, cited]);
    const first = line(512, 'a what extent did the wise man test the pleasures?');
    const second = line(512, '2. How much?');
    expect(underFirstQuestion([first, second], split.carried)).toEqual([
      first,
      opens,
      cited,
      second,
    ]);
  });

  test("is dropped before the title, the hymn's author kept before the plate's specks", () => {
    const vocabulary = new Map(
      ['the', 'lord', 'prayer', 'majesty', 'high', 'reach'].map((word) => [word, 9]),
    );
    const dropped = dropHeadpieces(
      [
        answer('Prayer the sublimest strains that reach The Majesty on high.', 328),
        { page: 328, kind: 'paragraph' as const, text: 'JAMES MONTGOMERY. a Ss Oe' },
        answer('00 Se SE ee', 328),
        { page: 329, kind: 'heading' as const, level: 2, text: 'Saving Faith' },
      ],
      vocabulary,
    );
    expect(dropped.paragraphs.map((paragraph) => paragraph.text)).toEqual([
      'Prayer the sublimest strains that reach The Majesty on high.',
      'JAMES MONTGOMERY.',
      'Saving Faith',
    ]);
  });
});

describe('a citation OCR set apart, and a speck alone', () => {
  test('are joined to the quotation they close, or dropped', () => {
    const paragraphs = dropLoneNames(
      joinCitationLines([
        answer('“So is he that layeth up treasure for himself, and is not rich toward God.”'),
        answer('Verse 21... oan'),
        answer('.'),
        answer('“Watch and pray.” Matt. 26:41.'),
      ]),
    );
    expect(paragraphs.map((paragraph) => paragraph.text)).toEqual([
      '“So is he that layeth up treasure for himself, and is not rich toward God.” Verse 21.',
      '“Watch and pray.” Matt. 26:41.',
    ]);
  });
});

describe("the page's art and furniture the check finds left in the text", () => {
  const stored = (page: number, text: string, heading = false) => ({ page, text, heading });

  test('names a headpiece, the book running head, a doubled number, a citation alone and a chart run into prose', () => {
    const found = leftoversOf([
      stored(511, 'The end. BIBLE READINGS the last words.'),
      stored(512, 'Make me to walk in thy commands,'),
      stored(512, 'Sobriety', true),
      stored(512, '2. nCoN 2. To whom is the term Babylon elsewhere applied?'),
      stored(512, '“And they sing the song of Moses.”'),
      stored(512, 'Verse 3.'),
      stored(411, 'When Jesus receives his own. W.L. TURNER, 27, 100. 323 538 1798 1833.'),
      stored(406, '979 years.'),
      stored(1, 'BIBLE READINGS FOR THE HOME CIRCLE.'),
    ]).map((leftover) => leftover.kind);
    expect(found).toEqual([
      'running head',
      'headpiece',
      'doubled question number',
      'citation alone',
      'chart garble',
      'chart garble',
    ]);
  });

  test("names a headpiece's line joined to the reading's last paragraph before the title page", () => {
    const page48 =
      'pF SLE EN a\n\nYY This holy day Jehovah blesse1 .\nwere born, yp\n\n[Institution of the Sabbath.\n\n1. In his mention of the little horn?';
    const readings = (page: number) => [{ text: page48.repeat(Number(page === 48)) }];
    const ending = (last: string) =>
      joinedHeadpiecesOf(
        [
          stored(47, 'Then in the glorious earth made new'),
          stored(47, last),
          stored(48, 'Institution of the Sabbath', true),
          stored(48, '1. In his mention of the little horn?'),
        ],
        readings,
      ).map((leftover) => [leftover.page, leftover.kind]);
    expect(
      ending('And time, eternity. pF SLE EN a YY This holy day Jehovah blesse1. were born'),
    ).toEqual([[47, 'headpiece joined']]);
    expect(ending('And time, eternity.')).toEqual([]);
  });

  test('names a page turn the book breaks where the page runs on, and runs on where the page sets a line off', () => {
    const line = (text: string, left: number, top: number) => ({ text, left, top });
    const lines = new Map([
      [
        370,
        [
          line('370 BIBLE READINGS.', 400, 100),
          line('Num. 25:1-9. One notable case is brought', 255, 180),
          line('to view in the history of the Israelites', 255, 220),
        ],
      ],
      [
        238,
        [
          line('“Among all religious persecutions with which', 255, 180),
          line('modern history is stained, no victim ever', 306, 220),
        ],
      ],
      [
        393,
        [
          line('Who is the king of the South, now again', 300, 180),
          line('brought to view in the prophecy?', 300, 220),
        ],
      ],
      [
        20,
        [
          line('God is here. . . . It is a manifest rule of', 255, 180),
          line('look for nations to be noticed in prophecy', 255, 220),
        ],
      ],
    ]);
    const book = [
      stored(369, 'Note. — God at one time destroyed 24,000 of the Israelites.'),
      stored(
        370,
        'Num. 25:1-9. One notable case is brought to view in the history of the Israelites.',
      ),
      stored(
        237,
        'The report says in that State: — “Among all religious persecutions with which modern history is stained.',
      ),
      stored(392, 'See remarks on verse 35.'),
      stored(393, '13. Who is the king of the South, now again brought to view in the prophecy?'),
      stored(
        19,
        'The finger of God is here. . . . It is a manifest rule of look for nations to be noticed in prophecy.',
      ),
    ];
    const read = (keys = [] as Parameters<typeof pageTurnsOf>[2]) =>
      pageTurnsOf(book, (page) => lines.get(page) ?? [], keys).leftovers.map((found) => [
        found.page,
        found.kind,
      ]);
    expect(read()).toEqual([[370, 'break at a flush line']]);
    expect(
      read([
        { page: 370, kind: 'break at a flush line', saw: 'seen' },
        { page: 20, kind: 'break at a flush line', saw: 'gone' },
      ]),
    ).toEqual([[20, 'break at a flush line']]);
  });

  test('fails a check with nothing to read, and a listed settlement the page prints again', () => {
    expect(furniturePoint([], { cache: '/nonexistent/cache', pages: 0, turns: 0 })).toMatchObject({
      ok: false,
    });
    expect(furniturePoint([], { cache: '/c', pages: 9, turns: 4 }).ok).toBe(true);
    expect(
      settledRowsLeft(
        [stored(16, 'even to the dime of the end')],
        [{ page: 16, from: 'dime', to: 'time' }],
      ).map((found) => found.kind),
    ).toEqual(['misread word']);
  });
});
