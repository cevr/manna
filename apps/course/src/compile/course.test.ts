import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { readCourse } from './course.ts';
import { textOf } from './fixtures.ts';

const text = textOf('course.md');
const course = Effect.runSync(readCourse(text, (book) => book === 'sdp'));

/** What the plan's reader says of the plan changed so. */
const refusal = (from: string, by: string) => {
  expect(text).toContain(from);
  return Effect.runSync(
    readCourse(text.replace(from, () => by)).pipe(
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );
};
const lineOf = (words: string) => text.slice(0, text.indexOf(words)).split('\n').length;

describe('the plan', () => {
  test('holds 191 lessons, numbered without a gap, in 11 parts', () => {
    expect(course.lessons.map((lesson) => lesson.n)).toEqual(
      Array.from({ length: 191 }, (_, at) => at + 1),
    );
    expect(course.parts.map((part) => part.n)).toEqual(
      Array.from({ length: 11 }, (_, at) => at + 1),
    );
    expect(course.parts.at(-1)?.last).toBe(191);
  });

  test('gives every lesson each of its fields', () => {
    const bare = course.lessons.filter(
      (lesson) =>
        [
          lesson.title,
          lesson.can,
          lesson.scripture,
          lesson.history,
          lesson.types,
          lesson.handbook,
        ].includes('') ||
        lesson.sources.length === 0 ||
        lesson.visuals.length === 0 ||
        lesson.questions.length === 0,
    );
    expect(bare.map((lesson) => lesson.n)).toEqual([]);
  });

  test('rests every lesson after the first on earlier ones alone, and each is unlocked from there', () => {
    const [first, ...rest] = course.lessons;
    expect(first?.needs).toEqual([]);
    expect(
      rest.filter(
        (lesson) => lesson.needs.length === 0 || lesson.needs.some((need) => need.n >= lesson.n),
      ),
    ).toEqual([]);
    const unlocked = course.lessons.flatMap((lesson) =>
      lesson.unlocks.map((later) => `${String(lesson.n)}>${String(later.n)}`),
    );
    const needed = course.lessons.flatMap((lesson) =>
      lesson.needs.map((need) => `${String(need.n)}>${String(lesson.n)}`),
    );
    expect(unlocked.toSorted()).toEqual(needed.toSorted());
  });

  test('leads from a lesson to every chapter its questions are taken from', () => {
    const pieces = course.lessons[59]?.questions.flat() ?? [];
    expect(
      pieces.map((piece) => [
        piece.text,
        Option.getOrElse(
          Option.map(piece.sheet, (sheet) => sheet.chapter),
          () => 0,
        ),
      ]),
    ).toEqual([
      ['SDP X', 10],
      [', ', 0],
      ['XIII', 13],
      ['PK 45-46', 0],
    ]);
  });

  test('has 163 visuals, of the kinds its own count gives', () => {
    const count = (kind: string) => course.visuals.filter((visual) => visual.kind === kind).length;
    expect(course.visuals.length).toBe(163);
    expect(['have', 'found', 'map', 'draw', 'paint'].map(count)).toEqual([19, 70, 9, 37, 28]);
  });

  test('climbs six stages, from nothing to the last lesson', () => {
    expect(course.ladder.map((stage) => stage.at)).toEqual([0, 10, 25, 50, 75, 100]);
    expect(course.ladder.map((stage) => stage.last)).toEqual([0, 30, 56, 103, 154, 191]);
  });

  test('sizes nine guides of 446 chapters', () => {
    expect(course.guides.map((guide) => guide.code)).toEqual([
      'SDP',
      'SSP',
      'CIS',
      'PP',
      'PK',
      'DA',
      'AA',
      'GC',
      'DAR',
    ]);
    expect(course.guides.reduce((sum, guide) => sum + guide.chapters, 0)).toBe(446);
  });
});

describe('a plan that no longer reads is refused by its line', () => {
  test.each([
    {
      name: 'a lesson out of its number',
      from: '#### 4. Why a lamb?',
      by: '#### 5. Why a lamb?',
      reason: 'expected lesson 4, found lesson 5',
    },
    {
      name: 'a lesson with a line that is no field',
      from: '- **History:** Cain and Abel',
      by: '- **Histories:** Cain and Abel',
      reason: 'lesson 4 has a line that is none of its fields',
    },
    {
      name: 'a visual there is none of',
      from: '- **Visuals:** V4 The Cross',
      by: '- **Visuals:** V164 The Cross',
      reason: 'lesson 4 names no visual there is: "V164"',
    },
    {
      name: 'a part that says other lessons than it holds',
      from: '(lessons 14-30)',
      by: '(lessons 14-31)',
      reason: 'part 2 says lessons 14-31 and holds 14-30',
    },
    {
      name: 'a table row short of a cell',
      from: '| V4 | 4 | The Cross and its Shadow | found | CIS 1914 frontispiece | T S |',
      by: '| V4 | 4 | The Cross and its Shadow | found | CIS 1914 frontispiece |',
      reason: 'the row has 5 cells, its table 6',
    },
  ])('$name', ({ from, by, reason }) => {
    expect(refusal(from, by)).toStartWith(`content/course.md:${String(lineOf(from))}: ${reason}`);
  });

  test('a lesson that needs a later one, or wants a field', () => {
    const lamb = '#### 4. Why a lamb?';
    const block = text.slice(text.indexOf(lamb), text.indexOf('#### 5.'));
    const at = lineOf(lamb);
    expect(refusal(block, block.replace('first:** 3', 'first:** 9'))).toBe(
      `content/course.md:${String(at + 3)}: lesson 4 needs lesson 9, which is not before it`,
    );
    expect(refusal(block, block.replace(/- \*\*Scripture.*\n/, ''))).toBe(
      `content/course.md:${String(at)}: lesson 4 has no "Scripture" line`,
    );
  });
});
