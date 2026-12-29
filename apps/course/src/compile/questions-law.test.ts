import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { recordFile } from '../content/record.ts';
import { plainCopy } from './copy.ts';
import { content as committed } from './fixtures.ts';
import { compileGarden } from './garden.ts';
import { heldQuestions, isQuestioned, readQuestions } from './questions-law.ts';
import { readContent } from './read-content.ts';

const content = readContent((file, all) => isQuestioned(all, file));
const textOf = (file: string) => content.get(file) ?? '';
const GC = 'gc-questions/003.jsonl';
const DECLARED = 'gc-questions/book.json';
const [FIRST = '', SECOND = ''] = textOf(GC).split('\n');

/** The declaration of a book of three chapters, one of each class, as it would be with another scope. */
const declared = ({
  core = [3],
  supporting = [1],
  written = [3],
}: Readonly<Record<string, ReadonlyArray<number>>> = {}) =>
  `{"book":"gc","asked":"written","scope":{"core":[${core.join()}],"supporting":[${supporting.join()}],"background":[9],"written":[${written.join()}]}}`;

/** The plan and the worked chapter alone, whatever else is written by now. */
const worked: ReadonlyMap<string, string> = new Map(
  ['course.md', recordFile.chapter('gc', 3), GC]
    .map((file) => [file, textOf(file)] as const)
    .concat([[DECLARED, declared()]]),
);

/** What the law refuses the worked chapter with, one file changed; empty where it holds. */
const refusalOf = (file: string, change: (text: string) => string) => {
  const text = worked.get(file) ?? '';
  const changed = change(text);
  expect(changed).not.toBe(text);
  return Effect.runSync(
    heldQuestions(new Map([...worked, [file, changed]])).pipe(
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );
};

describe('the Written law', () => {
  const { chapters, faults } = Effect.runSync(readQuestions(content));

  test('is kept by every book that declares its chapters, each still to write told apart', () => {
    expect(faults).toEqual([]);
    expect(chapters.find(({ book, n }) => book === 'gc' && n === 3)).toMatchObject({
      class: 'core',
      written: true,
      due: 54,
    });
    expect(chapters.length).toBe(354);
    expect(chapters.filter(({ written, asked }) => written && asked === 0)).toEqual([]);
  });

  test('refuses an answer whose words are not in the paragraph it names', () => {
    expect(
      refusalOf(GC, (text) =>
        text.replace('foretold the great apostasy"]', 'foresaw the great apostasy"]'),
      ),
    ).toBe(
      `content/${GC}:1: question 1a its answer does not stand in GC 49.1: "The apostle Paul, in his second letter to the Thessalonians, foresaw the great apostasy"`,
    );
  });

  test('refuses an answer cited to a paragraph outside its chapter', () => {
    expect(refusalOf(GC, (text) => text.replace('"GC 49.1"', '"GC 61.1"'))).toBe(
      `content/${GC}:1: question 1a GC 61.1 is no paragraph of chapter 3`,
    );
  });

  test('refuses a chapter marked written with too few questions, too many, or none', () => {
    expect(refusalOf(GC, () => `${FIRST}\n${SECOND}\n`)).toBe(
      `content/${GC}:1: chapter 3 has 3 questions: 4051 words at one for every 75 ask for 54, from 40 to 68`,
    );
    expect(refusalOf(GC, () => '')).toBe(
      `content/${DECLARED}:1: chapter 3 has no questions: ${GC} is not here`,
    );
  });

  test('refuses a question out of the chapter’s order, or asked twice', () => {
    expect(
      refusalOf(GC, (text) =>
        text
          .replace(FIRST, SECOND.replace('"n":2', '"n":1'))
          .replace(`\n${SECOND}`, `\n${FIRST.replace('"n":1', '"n":2')}`),
      ),
    ).toBe(
      `content/${GC}:2: question 2a is out of the chapter's order: its answer stands before that of question 1b`,
    );
    expect(
      refusalOf(GC, (text) =>
        text.replace(
          'What had to come before the day of Christ?',
          'Who foretold the great apostasy',
        ),
      ),
    ).toBe(`content/${GC}:2: question 2a is question 1a again`);
  });

  test('refuses a question with no answer of ours, or with a verse its paragraph does not give', () => {
    expect(
      refusalOf(GC, (text) => text.replace('"reply":"The apostle Paul foretold it.",', '')),
    ).toBe(`content/${GC}:1: question 1a has no answer in our words`);
    expect(refusalOf(GC, (text) => text.replace('"Luke 4:8"', '"Luke 4:9"'))).toBe(
      `content/${GC}:13: question 13a GC 51.1 does not cite Luke 4:9`,
    );
  });

  test('refuses a chapter the plan weighs otherwise, and one declared nowhere', () => {
    expect(refusalOf(DECLARED, () => declared({ core: [], supporting: [1, 3] }))).toBe(
      `content/${DECLARED}:1: gc: chapter 3 is supporting here and core in the plan`,
    );
    expect(refusalOf(DECLARED, () => declared({ core: [] }))).toBe(
      `content/${DECLARED}:1: gc: chapter 3 is marked written and has no class`,
    );
  });

  test('has no fault to find in a chapter begun and not marked, and holds it whole once it is asked for', () => {
    const begun = new Map(worked).set(GC, `${FIRST}\n`).set(DECLARED, declared({ written: [] }));
    const all = Effect.runSync(readQuestions(begun, { book: Option.some('gc') }));
    expect(all.faults).toEqual([]);
    expect(all.chapters.find(({ n }) => n === 3)).toMatchObject({ written: false, asked: 1 });
    expect(
      Effect.runSync(
        readQuestions(begun, { book: Option.some('gc'), chapter: Option.some(3) }),
      ).faults.map(({ says }) => says),
    ).toEqual([expect.stringContaining('chapter 3 has 1 questions')]);
  });
});

test('a mark of machine-written prose in a question or an answer is refused at its line', () => {
  const said = (from: string, to: string) =>
    Effect.runSync(
      plainCopy(new Map([[GC, textOf(GC).replace(from, to)]])).pipe(
        Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
      ),
    );
  expect(said('He tampered with the fourth.', 'He played a pivotal role.')).toBe(
    `content/${GC}:22: a stock word: pivotal`,
  );
  expect(said('What does Hosea say of', 'What does Hosea 4:6 show of')).toStartWith(
    `content/${GC}:51: a thing that does what a person does: `,
  );
});

test('a book’s questions are asked in its chapters from the files of its folder alone', () => {
  const words = Array.from({ length: 80 }, (_, at) => `w${String(at)}`).join(' ');
  const folder = 'pk-questions';
  const planted = new Map(committed)
    .set(
      recordFile.chapter('pk', 1),
      [
        '{"book":"pk","n":1,"title":"Solomon"}',
        `{"_tag":"Words","ref":"PK 25.1","runs":[{"text":"${words}"}]}`,
        `{"_tag":"Words","ref":"PK 34.3","runs":[{"text":"The king prayed."}]}`,
      ].join('\n'),
    )
    .set(
      `${folder}/book.json`,
      '{"book":"pk","asked":"written","scope":{"core":[],"supporting":[],"background":[1],"written":[1]}}',
    )
    .set(
      `${folder}/001.jsonl`,
      '{"chapter":1,"n":1,"parts":[{"question":"Who prayed?","reply":"The king did.","refcode":"PK 34.3","answer":["The king prayed"]}]}',
    );
  expect(Effect.runSync(readQuestions(planted, { book: Option.some('pk') }))).toEqual({
    faults: [],
    chapters: [{ book: 'pk', n: 1, class: 'background', written: true, asked: 1, due: 1 }],
  });
  const garden = Effect.runSync(compileGarden(planted, [{ book: 'pk', n: 1 }]));
  const chapter = garden.files.get('read-chapter-pk-1');
  expect(chapter?._tag === 'ReadChapter' && chapter.passages).toEqual([
    {
      blocks: ['pk-34-3'],
      asks: [
        {
          id: 'q1a',
          lead: '',
          question: 'Who prayed?',
          reply: 'The king did.',
          verses: [],
          words: ['The king prayed'],
        },
      ],
    },
  ]);
});
