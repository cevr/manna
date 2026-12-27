import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { readDecisions } from './decisions.ts';
import { jsonOf, textOf } from './fixtures.ts';

const text = textOf('owner-decisions.md');
const read = (answers: string, words = text) =>
  Effect.runSync(
    readDecisions(words, answers).pipe(
      Effect.match({
        onFailure: (problem) => ({ refused: problem.message, decisions: [] }),
        onSuccess: ({ decisions }) => ({ refused: '', decisions }),
      }),
    ),
  );
const answer = { decision: 4, choice: 'b', words: 'after the first lesson', on: '2026-12-28' };

describe('the decisions', () => {
  test('are 21, each with its options and one of them recommended, with the committed answers', () => {
    const { decisions, refused } = read(textOf('decisions-answers.json'));
    expect(refused).toBe('');
    expect(decisions.map((each) => each.n)).toEqual(Array.from({ length: 21 }, (_, at) => at + 1));
    expect(
      decisions.filter((each) => each.options.filter((option) => option.recommended).length !== 1),
    ).toEqual([]);
  });

  test('carry the owner’s answer where he has given one', () => {
    const { decisions } = read(jsonOf([answer]));
    expect(decisions.filter((each) => Option.isSome(each.answer)).map((each) => each.n)).toEqual([
      4,
    ]);
    expect(Option.map(decisions[3]?.answer ?? Option.none(), (each) => each.words)).toEqual(
      Option.some('after the first lesson'),
    );
  });

  test.each([
    {
      name: 'an option there is none of',
      answers: [{ ...answer, choice: 'z' }],
      says: 'decision 4 has no option "z"',
    },
    {
      name: 'a decision there is none of',
      answers: [{ ...answer, decision: 22 }],
      says: 'there is no decision 22',
    },
    {
      name: 'one decision answered twice',
      answers: [answer, answer],
      says: 'decision 4 is answered twice',
    },
  ])('refuse $name', ({ answers, says }) => {
    expect(read(jsonOf(answers)).refused).toBe(`content/decisions-answers.json:1: ${says}`);
  });

  test('refuse a decision with no recommendation by its line', () => {
    const at = text.slice(0, text.indexOf('## 2. ')).split('\n').length;
    const without = text.replace(/(## 2\. [\s\S]*?)- \*\*I recommend:\*\*/, '$1- **Perhaps:**');
    expect(read('[]', without).refused).toBe(
      `content/owner-decisions.md:${String(at)}: decision 2 has no "I recommend" line`,
    );
  });
});
