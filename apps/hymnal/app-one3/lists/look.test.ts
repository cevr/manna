import { expect, test } from 'bun:test';

import { rowHeight, tabRowHeight, tileHeight, tileRowOffset } from './look';

test("rows are v2's heights: a hymn 44, a topic and a shelf 36, the tab row 48, grown with the text size", () => {
  expect(rowHeight('hymn', 1)).toBe(44);
  expect(rowHeight('topic', 1)).toBe(36);
  expect(rowHeight('shelf', 1)).toBe(36);
  expect(tabRowHeight(1)).toBe(48);
  expect(rowHeight('hymn', 1.5)).toBe(55);
  expect(rowHeight('topic', 3.12)).toBe(79);
});

test("a tile is v2's height, and the grid opens with tile `at` in its first row", () => {
  expect(tileHeight(1)).toBe(94);
  expect(tileRowOffset(0, 1)).toBe(0);
  expect(tileRowOffset(1, 1)).toBe(0);
  expect(tileRowOffset(5, 1)).toBe(208);
});
