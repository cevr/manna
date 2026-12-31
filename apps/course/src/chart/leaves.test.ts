import { describe, expect, test } from 'bun:test';

import { leafOf, leavesOf } from './leaves.ts';

describe('the leaves after 1844', () => {
  test('a strip of columns makes as many leaves as it holds widths', () => {
    expect(leavesOf(400, 400, 32)).toBe(1);
    expect(leavesOf(400 * 3 + 32 * 2, 400, 32)).toBe(3);
    expect(leavesOf(0, 0, 0)).toBe(1);
    expect(leavesOf(3149, 1325, 43)).toBe(3);
    expect(leavesOf(400 * 3 + 32 * 2 + 1, 400, 32)).toBe(3);
  });

  test('a turn lands on the nearest leaf, never past the first or the last', () => {
    expect(leafOf(0, 500, 4)).toBe(0);
    expect(leafOf(260, 500, 4)).toBe(1);
    expect(leafOf(240, 500, 4)).toBe(0);
    expect(leafOf(99_999, 500, 4)).toBe(3);
    expect(leafOf(-50, 500, 4)).toBe(0);
  });
});
