import { expect, test } from 'bun:test';
import { Option } from 'effect';

import { tabNamed, tabsOf } from '~/home/tabs';

import {
  groupHint,
  rowHeight,
  rowName,
  tabRowHeight,
  tileHeight,
  tileRowOffset,
  titleHeight,
  topicOpening,
} from './look';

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

test("the title is v2's large title, 41 points and 8 under it, grown with the text size", () => {
  expect(titleHeight(1)).toBe(49);
  expect(titleHeight(3.12)).toBe(136);
});

test("a topic asked for opens the Topics tab with that topic's row at the top, or at its top when it has none", () => {
  const hymns = [1, 2, 3, 4, 5].map((number) => ({ number }));
  const tab = {
    name: 'Topics' as const,
    groups: [
      { name: 'Praise', hymns: [1, 2] },
      { name: 'Prayer', hymns: [3, 4, 5] },
    ],
  };
  expect(topicOpening(tab, hymns, 'Praise', 97, 1)).toBe(97);
  expect(topicOpening(tab, hymns, 'Prayer', 97, 1)).toBe(97 + 36 + 2 * 44);
  expect(topicOpening(tab, hymns, 'Prayer', 97, 1.5)).toBe(97 + 46 + 2 * 55);
  expect(topicOpening(tab, hymns, 'Grace', 97, 1)).toBe(0);
});

test("a row's name is v2's: number and title, favourite when starred, then the line it was found by", () => {
  const hymn = { number: 100, title: 'Great Is Thy Faithfulness' } as const;
  expect(rowName(hymn as never, false)).toBe('100, Great Is Thy Faithfulness');
  expect(rowName(hymn as never, true)).toBe('100, Great Is Thy Faithfulness, favourite');
  expect(rowName(hymn as never, true, Option.some('Morning by morning new mercies I see'))).toBe(
    '100, Great Is Thy Faithfulness, favourite, Morning by morning new mercies I see',
  );
});

test("a group row's hint is v2's words", () => {
  expect(groupHint).toBe('Shows every group at once');
});

test('the Scripture tab the home list draws names a book the Bible lacks Book <n>, each other by its name', () => {
  const tabs = tabsOf({
    hymns: [
      { number: 1, topic: 'Worship' },
      { number: 2, topic: 'Worship' },
    ],
    favourites: [],
    recent: [],
    indexes: {
      topics: [],
      metres: [],
      tunes: [],
      references: [
        { hymn: 2, passage: { _tag: 'Chapter', book: 99, chapter: 1, verses: [] } },
        { hymn: 1, passage: { _tag: 'Chapter', book: 1, chapter: 1, verses: [] } },
      ],
    },
  });
  expect(tabNamed(tabs, 'Scripture').groups.map((group) => group.name)).toEqual([
    'Genesis',
    'Book 99',
  ]);
});
