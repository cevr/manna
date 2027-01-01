import * as BunServices from '@effect/platform-bun/BunServices';
import { expect, test } from 'bun:test';
import { Effect, FileSystem } from 'effect';

import { drawWall, placeOf, shownAt, spread, WALL, wallFiles } from './wall.ts';

test('the picture of review 43 is the one the data draws', () =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    yield* Effect.forEach(wallFiles(43), ({ size, file }) =>
      Effect.map(fs.readFileString(`${import.meta.dirname}/../content/${file}`), (drawn) =>
        expect(drawn).toBe(drawWall(WALL, 43, size)),
      ),
    );
  }).pipe(Effect.provide(BunServices.layer), Effect.runPromise));

test('an entry of a later review changes no earlier picture, and takes the place of its own name after', () => {
  const later = { name: 'Rome', lesson: 45, review: 56, metal: 'iron' } as const;
  const grown = {
    ...WALL,
    kingdoms: [
      ...WALL.kingdoms,
      { ...later, from: { year: 161, era: 'BC' }, to: { year: 476, era: 'AD' } } as const,
    ],
  };
  expect(drawWall(grown, 43, 'wide')).toBe(drawWall(WALL, 43, 'wide'));
  expect(shownAt(grown.kingdoms, 56).filter(({ name }) => name === 'Rome')).toMatchObject([later]);
});

test('A.D. 1 comes straight after 1 B.C.', () => {
  expect(placeOf({ year: 1, era: 'AD' }) - placeOf({ year: 1, era: 'BC' })).toBe(1);
});

test('labels keep their order, stand clear of each other and stay between the edges', () => {
  const labels = [0, 98, 99, 100, 100].map((mark) => ({ at: mark, height: 20 }));
  expect(spread(labels, 0, 110)).toEqual([0, 30, 50, 70, 90]);
  expect(spread(labels.slice(0, 2), 0, 200)).toEqual([0, 88]);
});
