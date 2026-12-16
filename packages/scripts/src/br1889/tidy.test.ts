import { describe, expect, test } from 'bun:test';

import { settleWords } from './alphabet.ts';
import { dropLoneNames, headpieceOf, joinCitationLines, underFirstQuestion } from './book.ts';
import { dropHeadpieces } from './captions.ts';
import {
  furniturePoint,
  answerOpeningsLostOf,
  joinedHeadpiecesOf,
  leftoversOf,
  pageTurnsOf,
  settledRowsLeft,
  structureKeyed,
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

describe('a word OCR misread beside misread neighbours', () => {
  test('is settled when a garbled reading holds no word of its neighbours’ length', () => {
    const vision = 'or all his children suffer here.\nWILLIAM CULLEN BRYANT.\n';
    const garbled = 'or all his children suffer here.\nC\\1l‘_EN BRY MAT .\n';
    const tess = 'or all his children suffer here.\nWALLIAN CULLEN BRYANT.';
    const names = new Set(['WALLIAN', 'CULLEN', 'BRYANT']);
    expect(
      settleWords(
        'For all his children suffer here. WALLIAN CULLEN BRYANT.',
        [vision, garbled, vision, tess],
        (word) => names.has(word),
        () => true,
      ).settled,
    ).toEqual([{ from: 'WALLIAN', to: 'WILLIAM' }]);
  });

  test('settles two misread words side by side, the last closed by its question mark', () => {
    const reading =
      'For what glorious event are the children of God bidden patiently to wait?\n7. Next';
    expect(
      settleWords(
        'For what glorious event are the children of God bidden paszently to watt?',
        [reading, reading],
        (word) => word === 'paszently' || word === 'watt',
        () => true,
      ).settled,
    ).toEqual([
      { from: 'paszently', to: 'patiently' },
      { from: 'watt', to: 'wait' },
    ]);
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

  test.each([
    ['13. 13: To whom do people really pay homage?', true],
    ['18. 18 Why did God give the Sabbath?', true],
    ['13. 13. What was the price?', true],
    ['12. 13: What great contrast?', true],
    ['8. 8, How was the sanctuary cleansed?', true],
    ['8. 8; How was the sanctuary cleansed?', true],
    ['7. Rev. 13, verse 1, shows what?', false],
    ['16. The 144,000 who are saved?', false],
    ['3, 10, says that not only was the world made', false],
    ['13. What does the Bible set forth?', false],
  ] as const)('a question number printed twice or with another after it: %s', (text, named) => {
    expect(
      leftoversOf([stored(63, text)]).some(
        (leftover) => leftover.kind === 'doubled question number',
      ),
    ).toBe(named);
  });

  test.each([
    ['Russia, 1,519,810 men, | 181,000 horses, 2,084 cannon', true],
    ['2. What important division of time is marked off by the Sabbath ?=— The week.', true],
    ['2. What important division of time is marked off by the Sabbath?— The week.', false],
    ['14. For what other reason has God a right to demand the best ?>— He gives everything.', true],
    ['Russia, 1,519,810 men, 181,000 horses', false],
  ] as const)('a stray mark: %s', (text, named) => {
    expect(leftoversOf([stored(45, text)]).some((leftover) => leftover.kind === 'stray mark')).toBe(
      named,
    );
  });

  test.each([
    [
      'the next question’s answer under the one before',
      [
        '1. What relation?',
        '“I and my Father are one.” John 10:30.',
        '“I can of mine own self do nothing.” John 5:30.',
        '2. In what does this oneness consist?',
        '3. What did Christ ask?',
      ],
      true,
    ],
    [
      'each question with its answer',
      [
        '1. What relation?',
        '“I and my Father are one.” John 10:30.',
        '2. In what does this oneness consist?',
        '“I can of mine own self do nothing.” John 5:30.',
        '3. What did Christ ask?',
      ],
      false,
    ],
    [
      'a note under the answer, the next question answered',
      [
        '1. What relation?',
        '“I and my Father are one.” John 10:30.',
        'Note. — One in purpose.',
        '2. In what does this oneness consist?',
        '“I can.” John 5:30.',
      ],
      false,
    ],
    [
      'a reading’s last question, which prints no answer, after a note',
      [
        '13. Where is God to be feared?',
        '“God is greatly to be feared.” Ps. 89:7.',
        'Note. — It is a solemn thing.',
        '14. Should any performance be tolerated?',
        'Reverence in Worship',
      ],
      false,
    ],
  ] as const)('on any page, names %s', (_, texts, named) => {
    const found = leftoversOf(
      texts.map((text) => ({ page: 475, text, heading: text === 'Reverence in Worship' })),
    );
    expect(found.some((leftover) => leftover.kind === 'answer under the question before')).toBe(
      named,
    );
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

  test('names a page turn the book breaks where the page runs on, runs on where the page sets a line off, or cannot place', () => {
    const line = (text: string, left: number, top: number) => ({ text, left, top });
    const lines = new Map([
      [
        20,
        [
          line('God is here. . . . It is a manifest rule of', 255, 180),
          line('look for nations to be noticed in prophecy', 255, 220),
        ],
      ],
      [
        24,
        [
          line('NoreEs. — It will be readily seen that this', 300, 180),
          line('everlasting covenant was made with Abraham', 255, 220),
        ],
      ],
      [
        131,
        [
          line('to. Is this promise to be confined to the Jews', 255, 180),
          line('at the time of the end of the age?', 306, 220),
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
        300,
        [
          line('Zq xv wk zq xv wk zq xv wk zq xv wk', 255, 180),
          line('Zq xv wk zq xv wk zq xv wk zq xv', 255, 220),
        ],
      ],
      [
        370,
        [
          line('370 BIBLE READINGS.', 400, 100),
          line('Num. 25:1-9. One notable case is brought', 255, 180),
          line('to view in the history of the Israelites', 255, 220),
        ],
      ],
      [
        393,
        [
          line('Who is the king of the South, now again', 300, 180),
          line('brought to view in the prophecy?', 300, 220),
        ],
      ],
    ]);
    const book = [
      stored(
        19,
        'The finger of God is here. . . . It is a manifest rule of look for nations to be noticed in prophecy.',
      ),
      stored(23, 'The promise was sure.'),
      stored(
        24,
        'Notes. — It will be readily seen that this everlasting covenant was made with Abraham.',
      ),
      stored(
        130,
        'He spoke of the promise. 10. Is this promise to be confined to the Jews at the time of the end of the age?',
      ),
      stored(
        237,
        'The report says in that State: — “Among all religious persecutions with which modern history is stained.',
      ),
      stored(299, 'The page before.'),
      stored(300, 'A page whose lines OCR could not read.'),
      stored(369, 'Note. — God at one time destroyed 24,000 of the Israelites.'),
      stored(
        370,
        'Num. 25:1-9. One notable case is brought to view in the history of the Israelites.',
      ),
      stored(392, 'See remarks on verse 35.'),
      stored(393, '13. Who is the king of the South, now again brought to view in the prophecy?'),
    ];
    const turns = (keys = [] as Parameters<typeof pageTurnsOf>[2]) =>
      pageTurnsOf(book, (page) => lines.get(page) ?? [], keys);
    const read = (keys = [] as Parameters<typeof pageTurnsOf>[2]) =>
      turns(keys).leftovers.map((found) => [found.page, found.kind]);
    expect(read()).toEqual([
      [131, 'run-on at a set-off line'],
      [238, 'run-on at a set-off line'],
      [300, 'page turn not read'],
      [370, 'break at a flush line'],
    ]);
    expect(turns()).toMatchObject({ turns: 7, compared: 5, notRead: 1 });
    expect(turns().passed.find((entry) => entry.name === 'number apart')?.pages).toEqual([393]);
    expect(
      read([
        { page: 370, kind: 'break at a flush line', saw: 'seen' },
        { page: 300, kind: 'page turn not read', saw: 'seen' },
        { page: 20, kind: 'break at a flush line', saw: 'gone' },
      ]),
    ).toEqual([
      [131, 'run-on at a set-off line'],
      [238, 'run-on at a set-off line'],
      [20, 'break at a flush line'],
    ]);
  });

  test('names a break two words off the page turn', () => {
    const line = (text: string, left: number, top: number) => ({ text, left, top });
    const lines = new Map([
      [
        420,
        [
          line('The Vandal king took more than half of the Roman', 300, 180),
          line('fleet, and more than 100,000 of his', 255, 220),
        ],
      ],
      [
        421,
        [
          line('men. See Milman’s Gibbon’s Rome, chap. 36. He', 255, 180),
          line('is compared in the prophecy to a burning star.', 255, 220),
        ],
      ],
    ]);
    const rest =
      'men. See Milman’s Gibbon’s Rome, chap. 36. He is compared in the prophecy to a burning star.';
    const book = [
      stored(419, 'The page before.'),
      stored(
        420,
        `The Vandal king took more than half of the Roman fleet, and more than 100,000 of his ${rest}`,
      ),
    ];
    const shifted = [
      stored(419, 'The page before.'),
      stored(420, 'The Vandal king took more than half of the Roman fleet, and more than'),
      stored(421, `100,000 of his ${rest}`),
    ];
    const read = (paragraphs: typeof book) =>
      pageTurnsOf(paragraphs, (page) => lines.get(page) ?? []).leftovers.map((found) => [
        found.page,
        found.kind,
      ]);
    expect(read(book)).toEqual([]);
    expect(read(shifted)).toEqual([[421, 'break off its line']]);
  });

  test('fails a check with nothing to read, and a listed settlement the page prints again', () => {
    const none = { turns: 0, compared: 0, passed: [], notRead: 0 };
    expect(
      furniturePoint([], { cache: '/nonexistent/cache', pages: 0, turns: none }),
    ).toMatchObject({
      ok: false,
    });
    expect(
      furniturePoint([], { cache: '/c', pages: 9, turns: { ...none, turns: 4, compared: 4 } }).ok,
    ).toBe(true);
    expect(
      settledRowsLeft(
        [stored(16, 'even to the dime of the end')],
        [{ page: 16, from: 'dime', to: 'time' }],
      ).map((found) => found.kind),
    ).toEqual(['misread word']);
  });
});

describe('the structure check', () => {
  const kinds = (texts: readonly string[]) =>
    leftoversOf(texts.map((text) => ({ page: 102, text, heading: text === 'The Judgment' }))).map(
      (leftover) => leftover.kind,
    );

  test.each([
    [
      'a paragraph split at a word’s hyphen',
      ['Note. — to test those en-', '“gaged in it.'],
      ['ends unfinished', 'opens lower case'],
    ],
    [
      'a paragraph split at a comma',
      ['Note. — On the whole,', '_ it is evident.'],
      ['ends unfinished', 'opens lower case'],
    ],
    [
      'a question’s second line filed as its answer',
      ['14. For what purpose was it used?', 'and who daily officiated?'],
      ['opens lower case', 'answer that asks'],
    ],
    [
      'an answer that asks and quotes nothing',
      ['1. What is it?', 'Why is it so?'],
      ['answer that asks'],
    ],
    [
      'a drop capital’s line read twice',
      [
        '1. WHAT great event will take place at the coming?',
        'HAT great event will take place at the coming?',
      ],
      ['answer that asks', 'repeats the paragraph before'],
    ],
    [
      'a misread opening quotation mark',
      ['1. What is it?', '“s Whosoever therefore shall break.', 'ss And we know.'],
      [],
    ],
    [
      'verse, a line to a paragraph',
      ['Accept the glad tidings,', 'The warnings and chidings,'],
      [],
    ],
    ['a question answered', ['1. What is it?', '“It is.” Gen. 1:1.'], []],
  ] as const)('%s', (_, texts, named) => {
    expect(kinds(texts)).toEqual([...named]);
  });

  test('names a first answer whose words beside the drop capital a reading prints and the book lacks', () => {
    const book = [
      { page: 157, text: 'What is Man?', heading: true },
      { page: 157, text: '1. IN his creation, with whom is man compared?', heading: false },
      { page: 157, text: 'that thou art mindful of him? or the son of man.', heading: false },
    ];
    const read = () => [
      {
        text: 'N his creation, with whom is man compared?\n‘¢What is man, that thou art mindful of him? or',
      },
    ];
    expect(answerOpeningsLostOf(book, read).map((leftover) => leftover.text)).toEqual([
      '‘¢What is man, | that thou art mindful of him? ',
    ]);
    const whole = [
      ...book.slice(0, 2),
      { page: 157, text: '“What is man, that thou art mindful of him?', heading: false },
    ];
    expect(answerOpeningsLostOf(whole, read)).toEqual([]);
  });

  test('a key passes the opening it names, and fails as unused when the book no longer opens so', () => {
    const key = { page: 138, opening: '“tell you, Nay', saw: '“I tell you' };
    const found = {
      page: 138,
      kind: 'opens lower case' as const,
      text: '“tell you, Nay; but, except',
    };
    expect(structureKeyed([found], [key])).toEqual([]);
    expect(structureKeyed([], [key]).map((leftover) => leftover.kind)).toEqual([
      'structure key unused',
    ]);
  });
});
