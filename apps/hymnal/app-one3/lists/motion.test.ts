import { expect, test } from 'bun:test';

import { revealMotion, tilesMotion } from './timing';

test('the pinned tab row slides in 200 ms eased out, and with Reduce Motion fades in 150 ms', () => {
  expect(revealMotion(false)).toEqual({ duration: 200, easing: [0.33, 1, 0.68, 1] });
  expect(revealMotion(true)).toEqual({ duration: 150, easing: [0, 0, 1, 1] });
});

test('All at once grows in from 1.06 in 180 ms and leaves to 1.06 in 140 ms; with Reduce Motion it fades in 150 ms', () => {
  expect(tilesMotion(false, 'in')).toEqual({ from: 1.06, duration: 180 });
  expect(tilesMotion(false, 'out')).toEqual({ from: 1.06, duration: 140 });
  expect(tilesMotion(true, 'in')).toEqual({ from: 1, duration: 150 });
  expect(tilesMotion(true, 'out')).toEqual({ from: 1, duration: 150 });
});
