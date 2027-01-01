import * as BunServices from '@effect/platform-bun/BunServices';
import { expect, test } from 'bun:test';
import { Effect, FileSystem } from 'effect';

import { drawHornMarks, HORN_MARKS, hornMarksFiles } from './horn-marks.ts';

test.each([48, 49])('the pictures of lesson %d are the ones the data draws', (lesson) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    yield* Effect.forEach(hornMarksFiles(lesson), ({ copy, size, file }) =>
      Effect.map(fs.readFileString(`${import.meta.dirname}/../content/${file}`), (drawn) =>
        expect(drawn).toBe(drawHornMarks(HORN_MARKS, lesson, size, copy)),
      ),
    );
  }).pipe(Effect.provide(BunServices.layer), Effect.runPromise),
);

test('the marks lesson 49 teaches change nothing in the picture of lesson 48', () => {
  const taught = { marks: HORN_MARKS.marks.filter(({ lesson }) => lesson <= 48) };
  expect(taught.marks.length).toBeLessThan(HORN_MARKS.marks.length);
  expect(drawHornMarks(HORN_MARKS, 48, 'wide', 'full')).toBe(
    drawHornMarks(taught, 48, 'wide', 'full'),
  );
});

test('the blank copy has none of the answers', () => {
  const blank = drawHornMarks(HORN_MARKS, 49, 'wide', 'blank');
  const answers = HORN_MARKS.marks.flatMap(({ happened, year = happened }) => [
    ...happened.split(' ').filter((word) => /^[A-Z]\w{4,}/.test(word)),
    year,
  ]);
  expect(answers.filter((answer) => blank.includes(answer))).toEqual([]);
});
