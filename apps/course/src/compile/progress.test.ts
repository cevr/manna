import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';

import { readCourse } from './course.ts';
import { jsonOf, recordOf, textOf } from './fixtures.ts';
import { readProgress } from './progress.ts';

const counted = {
  course: Effect.runSync(readCourse(textOf('course.md'))),
  research: 14,
  items: { sdp: 642, ssp: 797 },
  cross: { questions: 824, exercises: 215 },
  decisions: { asked: 21, answered: 0 },
};
const text = textOf('progress.json');
const read = (words: string) =>
  Effect.runSync(
    readProgress(words, counted).pipe(
      Effect.match({
        onFailure: (problem) => ({ refused: problem.message, figures: [] }),
        onSuccess: ({ work }) => ({ refused: '', figures: work.map((row) => row.figures) }),
      }),
    ),
  );

describe('the work so far', () => {
  test('is the committed file’s states with the content’s own counts', () => {
    const { figures, refused } = read(text);
    expect(refused).toBe('');
    expect(figures.length).toBe(9);
    expect(figures).toContain('14 files');
    expect(figures).toContain('824 questions, 215 exercises');
    expect(figures).toContain('21 asked, 0 answered');
  });

  test('counts lessons written and visuals made as the file is edited', () => {
    const edited = {
      ...recordOf(text),
      lessons: { state: 'under way', done: 1, note: '' },
      visuals: { state: 'under way', drawn: 8, painted: 1, note: '' },
    };
    const { figures } = read(jsonOf(edited));
    expect(figures).toContain('1 of 191 written');
    expect(figures).toContain('98 found, 29 to draw, 27 to paint');
  });

  test.each([
    {
      name: 'more lessons than there are',
      lessons: { state: 'under way', done: 192, note: '' },
      says: 'lessons: 192 done of 191 there are',
    },
    {
      name: 'a lesson written and none begun',
      lessons: { state: 'not started', done: 1, note: '' },
      says: 'lessons: "not started" with 1 done',
    },
    {
      name: 'all done with lessons left',
      lessons: { state: 'done', done: 190, note: '' },
      says: 'lessons: "done" with 190 of 191 done',
    },
  ])('refuses $name', ({ lessons, says }) => {
    expect(read(jsonOf({ ...recordOf(text), lessons })).refused).toBe(
      `content/progress.json:1: ${says}`,
    );
  });

  test('refuses a state there is none of', () => {
    expect(read(text.replace('"in review"', '"nearly"')).refused).toStartWith(
      'content/progress.json:1: ',
    );
  });
});
