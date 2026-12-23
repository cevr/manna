import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { linesOfTsv } from './crop.ts';
import {
  indentAudit,
  insideLines,
  openingMarks,
  ornamentOf,
  runOnsOf,
  seamOf,
  splitAtIndent,
  twiceOf,
  type InkLine,
} from './indent.ts';
import { noteInside } from './note-opening.ts';
import { firstOutcome, insideFindings, questionFindings } from './page-findings.ts';

const at = (left: number, top: number, apart = 0) => ({ left, top, apart });
const meeting = (
  before: string,
  after: string,
  last: ReturnType<typeof at>,
  next: ReturnType<typeof at>,
) => ({
  before,
  after,
  last,
  first: Option.none(),
  next,
  continuation: Option.some(290),
});

describe("the page's indent at a break between two blocks of one page", () => {
  test.each([
    [
      'a line at the continuation edge',
      meeting('…it was very good.', 'And the evening and', at(290, 100), at(292, 140)),
      'at the continuation indent',
    ],
    [
      'an opening quote hung in the margin',
      meeting('…his eating it.', '“Some of them left', at(283, 100), at(277, 140)),
      'at the continuation indent',
    ],
    [
      'one printed line read in two',
      meeting('…1 Thess. 5:17.', 'It is not that one', at(300, 100), at(700, 104)),
      'one printed line',
    ],
    [
      'a number the split printed twice',
      meeting('…nations.” Verse 7.', '7. .More than fifty', at(290, 100), at(291, 140)),
      'opens with the number the paragraph before ends with',
    ],
    [
      'a citation broken over the line',
      meeting('…Clifton Tracts, vol.', '4, art. A Question', at(290, 100), at(290, 140)),
      'a citation broken over the line',
    ],
    [
      'a line beside a drop capital',
      meeting('…blesseth the covetous,', 'A whom the Lord', at(371, 100), at(447, 117, 110)),
      'beside the drop capital',
    ],
  ] as const)('%s runs on', (_, met, why) => {
    expect(seamOf(met)).toEqual(Option.some(why));
  });

  test.each([
    [
      "an answer's quotation hung left of the edge",
      meeting('…Gen. 1:1.', '“In the beginning', at(290, 100), at(232, 140)),
    ],
    [
      "a note's paragraph indented right of the edge",
      meeting('…p. 118.', '“Alexander, in less', at(314, 100), at(366, 140)),
    ],
    [
      'a row of a bracket-numbered list',
      meeting('…Verse 26.', '(5.) He shall be clothed', at(290, 100), at(290, 140)),
    ],
    [
      'a line in the verse column',
      meeting('…journey on,', 'Down through the ages', at(500, 100), at(460, 140)),
    ],
    [
      'a number at the question edge',
      meeting('…Verse 7.', '8. What is', at(290, 100), at(205, 140)),
    ],
  ] as const)('%s stays apart', (_, met) => {
    expect(seamOf(met)).toEqual(Option.none());
  });

  test('a number printed twice is the run the text before ends with', () => {
    expect(twiceOf('trusted in Christ.” Eph. 1:12.', '1; 12, They became')).toEqual(
      Option.some('1; 12, '),
    );
    expect(twiceOf('…Verse 7.', '8. What')).toEqual(Option.none());
  });
});

describe('the indent audit over a built book', () => {
  const line = (text: string, left: number, top: number): InkLine => ({
    text,
    left,
    top,
    apart: 0,
  });
  const lines = [
    line('“And God saw every thing that he had made, and, behold,', 232, 100),
    line('it was very good. And the evening and the morning were', 290, 140),
    line('the sixth day.” Gen. 1:31. Thus the heavens were finished', 291, 180),
    line('and all the host of them, as the reading shows plainly here.', 290, 220),
    line('Note. — The creation week was a week of seven days, as the', 245, 260),
    line('reading shows from the fourth commandment and its words.', 290, 300),
  ];
  const book = [
    {
      page: 123,
      kind: 'answer',
      text: '“And God saw every thing that he had made, and, behold, it was very good.',
    },
    {
      page: 123,
      kind: 'answer',
      text: 'And the evening and the morning were the sixth day.” Gen. 1:31. Thus the heavens were finished and all the host of them, as the reading shows plainly here.',
    },
    {
      page: 123,
      kind: 'note',
      text: 'Note. — The creation week was a week of seven days, as the reading shows from the fourth commandment and its words.',
    },
  ];

  test('names the pair the indent runs on and leaves the note apart', () => {
    const audit = indentAudit(book, () => lines);
    expect(audit.named.map((pair) => [pair.refs, pair.why])).toEqual([
      ['123.1/123.2', 'one printed line'],
    ]);
    expect(audit.audited).toBe(2);
  });

  test('a page without TSV lines lists its pairs as not placed', () => {
    expect(indentAudit(book, () => []).unplaced.map((pair) => pair.why)).toEqual([
      'no TSV lines for the page',
      'no TSV lines for the page',
    ]);
  });
});

describe("the drop capital's art before a reading's first answer", () => {
  const isWord = (word: string) => ['it', 'signifies', 'for', 'our', 'saviour'].includes(word);

  test.each([
    ['CA7 “O ye hypocrites', 'CA7'],
    ['Ke “‘ For the time is come', 'Ke'],
    ['~. “And the dragon', '~.'],
    ['~ It signifies the whole', '~'],
    ['5, “ But thou shalt remember', '5,'],
    ['| ’ “Por thou, Lord', '| ’'],
    ['x oof “Then verily', 'x oof'],
    ['“For the wicked boasteth', ''],
    ['- Between the years 351 and 483', ''],
    ['\\ID our Saviour abolish anything', ''],
  ] as const)('%s', (text, lead) => {
    expect(ornamentOf(text, isWord)).toBe(lead);
  });

  test('the check names the lead the line beside the capital does not open with', () => {
    const lines = [
      { text: 'CA7 “O ye hypocrites, ye can discern the face', left: 266, top: 1004, apart: 78 },
    ];
    expect(
      firstOutcome('CA7 “O ye hypocrites, ye can discern the face of the sky', lines, isWord),
    ).toEqual(['carries a lead', 'CA7 “']);
    expect(
      firstOutcome('“O ye hypocrites, ye can discern the face of the sky', lines, isWord),
    ).toEqual(['opens as the line, quoted', '']);
    expect(
      firstOutcome('“O ye hypocrites, ye can discern the face of the sky', [], isWord),
    ).toEqual(['no line for the page', '']);
  });
});

describe('a question copied or numbered again', () => {
  const heading = { page: 380, kind: 'heading', text: 'Faith', level: 2 };
  const question = {
    page: 380,
    kind: 'question',
    text: '11. Is it enough simply to believe in the death of Christ?',
  };
  test.each([
    [
      'copied whole with its number as its answer',
      [heading, question, { page: 380, kind: 'answer', text: question.text }],
      ['repeats the question before'],
    ],
    [
      'copied quoted as its answer',
      [
        heading,
        question,
        {
          page: 380,
          kind: 'answer',
          text: '“Is it enough simply to believe in the death of Christ?”',
        },
      ],
      ['repeats the question before'],
    ],
    [
      'a number repeated',
      [
        heading,
        question,
        { page: 380, kind: 'answer', text: '“Ye must be born again.”' },
        { ...question, text: '11. What else is asked of one?' },
      ],
      ['question number repeats or goes back'],
    ],
    [
      'a number gone back',
      [
        heading,
        question,
        { page: 380, kind: 'answer', text: '“Ye must be born again.”' },
        { ...question, text: '9. What else is asked of one?' },
      ],
      ['question number repeats or goes back'],
    ],
    [
      'numbers restarted by the next reading',
      [
        heading,
        question,
        { page: 380, kind: 'answer', text: '“Ye must be born again.”' },
        { ...heading, text: 'Hope' },
        { ...question, text: '1. What else is asked of one?' },
      ],
      [],
    ],
    [
      'an answer that is not the question',
      [heading, question, { page: 380, kind: 'answer', text: '“Ye must be born again.”' }],
      [],
    ],
  ] as const)('%s', (_, held, kinds) => {
    expect(questionFindings(held).leftovers.map((found) => found.kind)).toEqual([...kinds]);
  });
});

describe("a line inside a paragraph the page sets off as a paragraph's first", () => {
  const line = (text: string, left: number, top: number): InkLine => ({
    text,
    left,
    top,
    apart: 0,
  });
  const lines = [
    line('NOTES. — A woman, in prophecy, denotes a church. Eze. 23:2-4;', 234, 100),
    line('Jer. 3:1, 14, 20; Rom. 7:4; Rev. 14:4, 5, as the note shows.', 283, 140),
    line('The word Babylon comes from Babel, and signifies mixture or', 333, 180),
    line('confusion, which may be the result of idolatrous worship here.', 283, 220),
    line('Bush, in his Notes on Gen. 11:9, says the same of the name.', 284, 260),
    line('When thy soul is dark and cloudy, filled with doubt and grief,', 589, 300),
    line('Call on me in humble prayer, and I will hear thee then.', 622, 340),
  ];
  const book = [
    {
      page: 103,
      kind: 'note',
      text: 'NOTES. — A woman, in prophecy, denotes a church. Eze. 23:2-4; Jer. 3:1, 14, 20; Rom. 7:4; Rev. 14:4, 5, as the note shows. The word Babylon comes from Babel, and signifies mixture or confusion, which may be the result of idolatrous worship here. Bush, in his Notes on Gen. 11:9, says the same of the name.',
    },
    {
      page: 103,
      kind: 'answer',
      text: 'When thy soul is dark and cloudy, filled with doubt and grief, Call on me in humble prayer, and I will hear thee then.',
    },
  ];
  const audit = insideLines(book, () => lines);

  test('names the indented line, not the lines at the edge nor the verse column', () => {
    const runOns = runOnsOf(book, audit, []);
    expect(runOns.map((runOn) => [runOn.ref, runOn.why])).toEqual([
      ['103.1', 'set off at the indent'],
    ]);
    expect(book[0]?.text.slice(runOns[0]?.at ?? 0)).toStartWith('The word Babylon');
  });

  test('a key keeps the line in its paragraph', () => {
    expect(runOnsOf(book, audit, [{ page: 103, opening: 'The word Babylon', saw: 'x' }])).toEqual(
      [],
    );
  });

  test('the build cuts the paragraph where the page opens one', () => {
    expect(
      splitAtIndent(book, runOnsOf(book, audit, []), 'note').map((paragraph) =>
        paragraph.text.slice(0, 16),
      ),
    ).toEqual(['NOTES. — A woman', 'The word Babylon', 'When thy soul is']);
  });

  test("a note's opening inside a paragraph runs on, and is cut as a note", () => {
    const glued = [
      {
        page: 40,
        kind: 'answer',
        text: '“Search the scriptures.” John 5:39. Note. — When this was spoken.',
      },
    ];
    expect(noteInside(glued[0]?.text ?? '')).toEqual(Option.some('Note. — When this was spoken.'));
    expect(noteInside('Note. — It is not necessary.')).toEqual(Option.none());
    const cut = splitAtIndent(
      glued,
      runOnsOf(
        glued,
        insideLines(glued, () => []),
        [],
      ),
      'note',
    );
    expect(cut.map((paragraph) => [paragraph.kind, paragraph.text])).toEqual([
      ['answer', '“Search the scriptures.” John 5:39.'],
      ['note', 'Note. — When this was spoken.'],
    ]);
  });

  test('a cut takes the opening marks to the new paragraph and drops a mark left at the cut', () => {
    const runOn = (text: string, from: string) => ({
      index: 0,
      page: 1,
      ref: '1.1',
      at: text.indexOf(from),
      why: 'set off at the indent' as const,
      inside: Option.none(),
    });
    const text = 'with God and with Christ. ‘“ There is evidently an allusion.';
    expect(
      splitAtIndent([{ page: 1, kind: 'note', text }], [runOn(text, '‘“ There')], 'note').map(
        (paragraph) => paragraph.text,
      ),
    ).toEqual(['with God and with Christ.', '“There is evidently an allusion.']);
    const summary = 'through our Lord Jesus Christ.” Verse 57. ° SUMMARY. — We have found';
    expect(
      splitAtIndent(
        [{ page: 1, kind: 'answer', text: summary }],
        [runOn(summary, 'SUMMARY')],
        'note',
      ).map((paragraph) => paragraph.text),
    ).toEqual(['through our Lord Jesus Christ.” Verse 57.', 'SUMMARY. — We have found']);
  });

  test("a mark glued to an opening quote at a line inside a paragraph is a seam's stray mark", () => {
    const held = [
      {
        page: 141,
        kind: 'answer',
        text: '“For this child I prayed; and the Lord hath given me my petition, that he may appear before the Lord, and there abide forever.” ‘“ Therefore also I have lent him to the Lord.',
      },
    ];
    const page = [
      line('“For this child I prayed; and the Lord hath given me my petition,', 232, 60),
      line('that he may appear before the Lord, and there abide forever.”', 290, 100),
      line('‘“ Therefore also I have lent him to the Lord.', 290, 140),
    ];
    expect(
      insideFindings(
        held,
        insideLines(held, () => page),
        [],
      ).leftovers.map((found) => found.kind),
    ).toEqual(['stray mark']);
  });
});

describe('a paragraph opening and a seam read alike', () => {
  test.each([
    ['‘¢ Therefore also', '“Therefore also'],
    ["'“ Some of them", '“Some of them'],
    ['“ Blessed are they', '“Blessed are they'],
    ['And the evening', 'And the evening'],
  ] as const)('%s', (text, read) => {
    expect(openingMarks(text)).toBe(read);
  });
});

describe("a line's lead in the TSV", () => {
  const tsv = (words: readonly (readonly [string, number, number])[]) =>
    [
      'level\tpage_num\tblock_num\tpar_num\tline_num\tword_num\tleft\ttop\twidth\theight\tconf\ttext',
      ...words.map(
        ([text, left, width]) =>
          `5\t1\t1\t1\t1\t1\t${String(left)}\t100\t${String(width)}\t30\t90\t${text}`,
      ),
    ].join('\n');

  test.each([
    [
      'a speck in the margin',
      [
        ["'", 318, 2],
        ['give', 345, 57],
      ],
      345,
    ],
    [
      'a mark a word space and more apart',
      [
        ['«', 276, 13],
        ['of', 332, 29],
      ],
      332,
    ],
    [
      'a quotation mark read as two stars',
      [
        ['**', 294, 17],
        ['David', 320, 84],
      ],
      294,
    ],
    [
      'an ellipsis whose dots open the line',
      [
        ['.', 383, 5],
        ['the', 415, 43],
      ],
      383,
    ],
  ] as const)('%s', (_, words, lead) => {
    expect(linesOfTsv(tsv(words))[0]?.lead).toBe(lead);
  });
});
