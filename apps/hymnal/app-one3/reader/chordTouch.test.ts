import { expect, test } from 'bun:test';

import { chordTouchOf } from './chordTouch';

test("a chord's press lets the page's waiting hold go as it begins", () => {
  const told: string[] = [];
  const touch = chordTouchOf(
    () => 0,
    () => told.push('let go'),
  );
  expect(told).toEqual([]);
  touch.pressed();
  expect(told).toEqual(['let go']);
});
