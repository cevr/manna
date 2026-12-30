import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';

import { readCourse } from './course.ts';
import { jsonOf, recordOf, textOf } from './fixtures.ts';
import { readProgress } from './progress.ts';

const counted = {
  course: Effect.runSync(readCourse(textOf('course.md'))),
  research: 15,
  items: { sdp: 642, ssp: 797 },
  begun: [],
  cross: { questions: 824, exercises: 215 },
  decisions: { asked: 21, answered: 21 },
  written: 1,
  slides: 1,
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
    expect(figures).toContain('15 files');
    expect(figures).toContain('824 questions, 215 exercises');
    expect(figures).toContain('21 asked, 21 answered');
  });

  test('counts lessons written and visuals made as the file is edited', () => {
    const edited = {
      ...recordOf(text),
      visuals: { state: 'under way', drawn: 8, painted: 1, note: '' },
    };
    const { figures } = read(jsonOf(edited));
    expect(figures).toContain('1 of 191 written');
    expect(figures).toContain('98 found, 29 to draw, 27 to paint, verse slides painted: 1');
  });

  test.each([
    {
      name: 'a lesson written and none begun',
      change: { lessons: { state: 'not started', note: '' } },
      says: 'lessons: "not started" with 1 done',
    },
    {
      name: 'all done with lessons left',
      change: { lessons: { state: 'done', note: '' } },
      says: 'lessons: "done" with 1 of 191 done',
    },
    {
      name: 'more drawn than there are to make',
      change: { visuals: { state: 'under way', drawn: 66, painted: 0, note: '' } },
      says: 'visuals: 66 done of 65 there are',
    },
    {
      name: 'decisions waiting when all are answered',
      change: { decisions: { state: 'waiting for the owner', note: '' } },
      says: 'decisions: "waiting for the owner" with 21 of 21 done',
    },
  ])('refuses $name', ({ change, says }) => {
    expect(read(jsonOf({ ...recordOf(text), ...change })).refused).toBe(
      `content/progress.json:1: ${says}`,
    );
  });

  test('refuses a state there is none of', () => {
    expect(read(text.replace('"done"', '"nearly"')).refused).toStartWith(
      'content/progress.json:1: ',
    );
  });
});
