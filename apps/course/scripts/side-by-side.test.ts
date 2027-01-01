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

test('at lesson 45 the fourth row alone has changed: it is Rome, with ten toes and ten horns', () =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    yield* Effect.forEach(
      sideBySideFiles(45).filter(({ copy }) => copy === 'full'),
      ({ copy, size, file }) =>
        Effect.map(fs.readFileString(`${import.meta.dirname}/../content/${file}`), (drawn) =>
          expect(drawn).toBe(drawSideBySide(SIDE_BY_SIDE, 45, size, copy)),
        ),
    );
    const said = SIDE_BY_SIDE.rows.map(({ names, cells }) => [
      ...Option.toArray(taughtAt(names, 45)),
      ...[2, 7].flatMap((chapter) =>
        Option.toArray(
          taughtAt(
            cells.filter((cell) => cell.chapter === chapter),
            45,
          ),
        ),
      ),
    ]);
    expect(
      said.map((row) => row.filter(({ lesson }) => lesson === 45).map((each) => each.said)),
    ).toEqual([[], [], [], ['Rome', 'Iron legs, ten toes', 'Beast with ten horns']]);
  }).pipe(Effect.provide(BunServices.layer), Effect.runPromise));

test('at lesson 58 Daniel 8 is filled with the ram, the goat and the little horn, and the lesson shows it', () =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    yield* Effect.forEach(
      sideBySideFiles(58).filter(({ copy }) => copy === 'full'),
      ({ copy, size, file }) =>
        Effect.map(fs.readFileString(`${import.meta.dirname}/../content/${file}`), (drawn) =>
          expect(drawn).toBe(drawSideBySide(SIDE_BY_SIDE, 58, size, copy)),
        ),
    );
    expect(
      SIDE_BY_SIDE.rows.map(({ cells }) =>
        cells.filter(({ chapter }) => chapter === 8).map(({ said, verse }) => [said, verse]),
      ),
    ).toEqual([[], [['Ram', '8:20']], [['Goat', '8:21']], [['Little horn', '8:9']]]);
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
