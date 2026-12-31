import * as BunServices from '@effect/platform-bun/BunServices';
import { expect, test } from 'bun:test';
import { Effect, FileSystem, Option } from 'effect';

import { drawSideBySide, SIDE_BY_SIDE, sideBySideFiles, taughtAt } from './side-by-side.ts';

test('the pictures of lesson 44 are the ones the data draws', () =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    yield* Effect.forEach(sideBySideFiles(44), ({ copy, size, file }) =>
      Effect.map(fs.readFileString(`${import.meta.dirname}/../content/${file}`), (drawn) =>
        expect(drawn).toBe(drawSideBySide(SIDE_BY_SIDE, 44, size, copy)),
      ),
    );
  }).pipe(Effect.provide(BunServices.layer), Effect.runPromise));

test('what a later lesson teaches changes no earlier picture, and takes the place of the earlier word after', () => {
  const later = { lesson: 45, said: 'Rome' };
  const grown = {
    ...SIDE_BY_SIDE,
    rows: SIDE_BY_SIDE.rows.map((row) => ({ ...row, names: [later, ...row.names] })),
  };
  expect(drawSideBySide(grown, 44, 'wide', 'full')).toBe(
    drawSideBySide(SIDE_BY_SIDE, 44, 'wide', 'full'),
  );
  expect(grown.rows.map(({ names }) => taughtAt(names, 45))).toEqual(
    grown.rows.map(() => Option.some(later)),
  );
});

test('at lesson 44 Daniel 2 and 7 are filled, and Daniel 8 and 11 are still empty', () => {
  const drawn = drawSideBySide(SIDE_BY_SIDE, 44, 'narrow', 'full');
  expect(drawn.match(/>still</g)).toHaveLength(2);
  expect(drawn.match(/stroke-dasharray/g)).toHaveLength(8);
});

test('the blank copy has none of the answers', () => {
  const blank = drawSideBySide(SIDE_BY_SIDE, 44, 'wide', 'blank');
  const answers = SIDE_BY_SIDE.rows.flatMap(({ names, cells }) => [...names, ...cells]);
  expect(answers.filter(({ said }) => blank.includes(said))).toEqual([]);
});
