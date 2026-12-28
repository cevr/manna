import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { readDecisions } from './decisions.ts';
import { jsonOf, textOf } from './fixtures.ts';

const text = textOf('decisions-questions.md');
const record = textOf('owner-decisions.md');
const read = (answers: string, words = text, changes = record) =>
  Effect.runSync(
    readDecisions(words, answers, changes).pipe(
      Effect.match({
        onFailure: (problem) => ({ refused: problem.message, decisions: [] }),
        onSuccess: (decisions) => ({ refused: '', decisions }),
      }),
    ),
  );
const answer = {
  decision: 18,
  choice: 'a',
  words: 'yeah teachers notes is good',
  on: '2026-12-27',
};

describe('the decisions', () => {
  test('are 21, each with its options and one of them recommended, with the committed answers', () => {
    const { decisions, refused } = read(textOf('decisions-answers.json'));
    expect(refused).toBe('');
    expect(decisions.map((each) => each.n)).toEqual(Array.from({ length: 21 }, (_, at) => at + 1));
    expect(
      decisions.filter((each) => each.options.filter((option) => option.recommended).length !== 1),
    ).toEqual([]);
  });

  test('all carry the owner’s answer, 8 of them his words, and what it changed', () => {
    const { decisions } = read(textOf('decisions-answers.json'));
    const answers = decisions.flatMap((each) => Option.toArray(each.answer));
    expect(answers.map((each) => each.choice).join('')).toBe('aaacabbcbaaaaaaababbb');
    expect(answers.filter((each) => each.words !== '').length).toBe(8);
    expect(answers.filter((each) => each.changed === '')).toEqual([]);
  });

  test('stand unanswered where he has given none', () => {
    const { decisions } = read(jsonOf([answer]));
    expect(decisions.filter((each) => Option.isSome(each.answer)).map((each) => each.n)).toEqual([
      18,
    ]);
  });

  test.each([
    { name: 'choice', from: '(a) What the text says', by: '(b) What the text says' },
    { name: 'words', from: 'yeah teachers notes is good', by: 'teachers notes are good' },
  ])('refuse a record that gives another $name than his answer', ({ from, by }) => {
    expect(record).toContain(from);
    expect(read(jsonOf([answer]), text, record.replace(from, by)).refused).toStartWith(
      'content/owner-decisions.md:',
    );
  });

  test.each([
    {
      name: 'an option there is none of',
      answers: [{ ...answer, choice: 'z' }],
      says: 'decision 18 has no option "z"',
    },
    {
      name: 'a decision there is none of',
      answers: [{ ...answer, decision: 22 }],
      says: 'there is no decision 22',
    },
    {
      name: 'one decision answered twice',
      answers: [answer, answer],
      says: 'decision 18 is answered twice',
    },
  ])('refuse $name', ({ answers, says }) => {
    expect(read(jsonOf(answers)).refused).toBe(`content/decisions-answers.json:1: ${says}`);
  });

  test('refuse a decision with no recommendation by its line', () => {
    const at = text.slice(0, text.indexOf('## 2. ')).split('\n').length;
    const without = text.replace(/(## 2\. [\s\S]*?)- \*\*I recommend:\*\*/, '$1- **Perhaps:**');
    expect(read('[]', without).refused).toBe(
      `content/decisions-questions.md:${String(at)}: decision 2 has no "I recommend" line`,
    );
  });
});
