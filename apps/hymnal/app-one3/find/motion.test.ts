import { expect, mock, test } from 'bun:test';

import { BACKDROP, REDUCED } from '~/player/wheelmotion';

import { MOST_SCALE } from '../player/scale';

for (const name of [
  'virtual:hymnal',
  'virtual:hymnal-chords',
  'virtual:hymnal-timing',
  'virtual:hymnal-indexes',
])
  // oxlint-disable-next-line effect/noModuleMocks -- test:one3 runs with no bundler, so the hymnal's bundled data modules the bar's rules reach through the player's types are given empty, as no rule here reads them
  mock.module(name, () => ({ default: [] }));
// oxlint-disable-next-line effect/noAsyncFunction -- the motion is imported once the bundled modules are in place
const motion = await import('./motion');
const {
  BOX_FADE,
  BOX_HINT,
  capsuleWidthAt,
  dimOf,
  FOLDED,
  GLIDE,
  GROWTH,
  liftOf,
  MARK_FADE,
  markAcross,
  openWidthOf,
  REDUCED_FADE,
  springOf,
  wordsRoomOf,
} = motion;

test("the find bar's springs settle as v2's: critically damped, 300 ms for the growth and 350 ms for the glide", () => {
  expect(GROWTH.mass).toBe(1);
  expect(GROWTH.stiffness).toBeCloseTo(438.65, 1);
  expect(GROWTH.damping).toBeCloseTo(41.89, 1);
  expect(GLIDE.stiffness).toBeCloseTo(322.27, 1);
  expect(GLIDE.damping).toBeCloseTo(35.9, 1);
  const { stiffness, damping, mass } = springOf(300, 1);
  expect(damping / (2 * Math.sqrt(stiffness * mass))).toBeCloseTo(1, 6);
  expect([MARK_FADE.duration, BOX_FADE.duration, REDUCED_FADE.duration]).toEqual([150, 120, 150]);
});

test('the capsule grows from its two buttons to the row less the Cancel disk and its gap, and the chosen mark rides to its leading end', () => {
  expect(FOLDED).toBe(88);
  expect(openWidthOf(370)).toBe(314);
  expect(openWidthOf(100)).toBe(FOLDED);
  expect(capsuleWidthAt(298, 0)).toBe(FOLDED);
  expect(capsuleWidthAt(298, 1)).toBe(298);
  expect(markAcross(298, 1, 1)).toBe(-(298 - 44));
  expect(markAcross(298, 1, 0)).toBe(-0);
  expect(markAcross(298, 0, 1)).toBe(-44);
});

test("the box's placeholder fits between the magnifier's disk and the # on every phone 320 to 430 points wide, at the usual text size and at the cap", () => {
  const emOfFindAHymn = 5.45;
  for (let phone = 320; phone <= 430; phone++) {
    const room = wordsRoomOf(openWidthOf(phone - 32));
    expect(BOX_HINT).toBe('Find a hymn');
    for (const size of [17, 17 * MOST_SCALE]) expect(room).toBeGreaterThan(emOfFindAHymn * size);
  }
});

test('the bar rides 8 points over the keyboard, and never below its place', () => {
  const numbers = {
    add: (a: number, b: number) => a + b,
    subtract: (a: number, b: number) => a - b,
    max: (a: number, b: number) => Math.max(a, b),
    multiply: (a: number, b: number) => a * b,
    greaterThan: (a: number, b: number) => Number(a > b),
  };
  expect(liftOf(numbers, 0, 40)).toBeCloseTo(0);
  expect(liftOf(numbers, 336, 40)).toBe(-304);
  expect(liftOf(numbers, 20, 40)).toBeCloseTo(0);
});

test("the bar fades with the wheel's backdrop: an ease-out in, a line out, a line both ways under Reduce Motion", () => {
  expect(dimOf(true, false)).toEqual({ duration: BACKDROP.enter, easing: [0.33, 1, 0.68, 1] });
  expect(dimOf(false, false)).toEqual({ duration: BACKDROP.exit, easing: [0, 0, 1, 1] });
  expect(dimOf(true, true)).toEqual({ duration: REDUCED.enter, easing: [0, 0, 1, 1] });
  expect(dimOf(false, true)).toEqual({ duration: REDUCED.exit, easing: [0, 0, 1, 1] });
});
