import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { indentAudit, ornamentOf, seamOf, twiceOf, type InkLine } from './indent.ts';
import { firstOutcome, questionFindings } from './page-check.ts';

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
