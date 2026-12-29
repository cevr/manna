import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { moveToShow, placed } from './margin.ts';
import { Goal, type Landing, leftOf, type Screen, stepOf } from './stand.ts';

const APART = 24;

describe('the margin', () => {
  test('sets each thing level with its line, or under the one before it', () => {
    const things = [
      { level: 100, height: 50, turn: 0 },
      { level: 120, height: 50, turn: 0 },
      { level: 900, height: 50, turn: 0 },
    ];
    expect(placed(things)).toEqual([100, 174, 900]);
  });

  test('sets what was opened last level with its line, and what is in its way under it', () => {
    const things = [
      { level: 0, height: 40, turn: 0 },
      { level: 100, height: 500, turn: 1 },
      { level: 400, height: 80, turn: 3 },
      { level: 410, height: 60, turn: 2 },
    ];
    expect(placed(things)).toEqual([0, 504, 400, 1028]);
  });
});

/** Four links near one another, each with a link inside its box: the level of its line, and how tall its box is. */
const LINKS = { a: [100, 300], b: [150, 200], c: [200, 250], d: [210, 100] } as const;
const NAMES = ['a', 'b', 'c', 'd'] as const;
const PAGE = '/books/gc/18';

/** Presses a link: it opens what is closed, last of all, and closes what is open with what is inside it. */
const pressed = (open: ReadonlyArray<string>, at: string) => {
  if (!open.includes(at)) return [...open, at];
  return open.filter((each) => each !== at && !each.startsWith(`${at}/`));
};

/** The page with these boxes open, in the order they were opened. */
const screenOf = (open: ReadonlyArray<string>): Screen => {
  const inside = open.filter((at) => !at.includes('/')).map((at) => `${at}/0`);
  const closed = [...NAMES, ...inside].filter((at) => !open.includes(at));
  return {
    page: Option.some(PAGE),
    top: 900,
    folds: [
      ...closed.map((at) => ({ at, isOpen: false })),
      ...open.map((at) => ({ at, isOpen: true })),
    ],
  };
};

/** Where the open boxes stand, by the links they belong to. */
const standing = (open: ReadonlyArray<string>) => {
  const names = NAMES.filter((name) => open.includes(name));
  const tops = placed(
    names.map((name) => ({
      level: LINKS[name][0],
      height: LINKS[name][1] + 60 * Number(open.includes(`${name}/0`)),
      turn: 1 + open.findLastIndex((at) => at.startsWith(name)),
    })),
  );
  return names.map((name, at) => [name, tops[at] ?? -1] as const);
};

/** Leaves the page as it stands, and comes back to it with `open` already open on it. */
const returned = (left: ReadonlyArray<string>, open: ReadonlyArray<string>) => {
  const stand = Option.getOrThrow(leftOf({ page: PAGE, goal: Goal.Stay() }, screenOf(left)));
  const landing: Landing = { page: PAGE, goal: Goal.Again({ stand }) };
  return Array.from({ length: 9 }).reduce<ReadonlyArray<string>>(
    (now) => stepOf(landing, screenOf(now)).press.reduce(pressed, now),
    open,
  );
};

const WALKS = [
  ['nothing is closed', ['a', 'b', 'c']],
  ['the last is closed', ['a', 'b', 'c', 'c']],
  ['a middle one is closed', ['a', 'b', 'c', 'b']],
  ['the first is closed', ['c', 'a', 'b', 'c']],
  ['one is closed and opened again', ['a', 'b', 'c', 'b', 'b']],
  ['one is opened and closed at once', ['b', 'a', 'd', 'd']],
  ['the last two are closed', ['c', 'a', 'b', 'd', 'd', 'b']],
  ['one is opened inside another', ['a', 'b', 'a/0', 'c', 'c']],
  ['one inside another is closed', ['b', 'a', 'b/0', 'b/0']],
  [
    'some are opened inside others, out of the order of these',
    ['a', 'a/0', 'b', 'b/0', 'c', 'c/0', 'd'],
  ],
] as const;

describe('the margin of a page come back to', () => {
  test.each(WALKS)('stands as it was left when %s', (_, walk) => {
    const left = walk.reduce<ReadonlyArray<string>>(pressed, []);
    expect(returned(left, [])).toEqual(left);
    expect(standing(returned(left, []))).toEqual(standing(left));
  });

  test.each(WALKS)('stands so whatever was open on it, when %s', (_, walk) => {
    const left = walk.reduce<ReadonlyArray<string>>(pressed, []);
    for (const open of [
      ['b', 'a'],
      ['d', 'd/0', 'c'],
      left.toReversed().filter((at) => !at.includes('/')),
    ])
      expect(standing(returned(left, open))).toEqual(standing(left));
  });

  test('stands after a close as if what was closed had not been opened', () => {
    for (const [open, last] of [
      [['a', 'b', 'c'], 'c'],
      [['b', 'a', 'a/0'], 'a'],
    ] as const) {
      const before = open.filter((at) => !at.startsWith(last));
      expect(standing(open)).toContainEqual([last, LINKS[last][0]]);
      expect(standing(pressed(open, last))).toEqual(standing(before));
      expect(standing(before)).toContainEqual(['b', LINKS.b[0]]);
    }
  });

  test('never sets one box on another', () => {
    for (const [, walk] of WALKS) {
      const left = walk.reduce<ReadonlyArray<string>>(pressed, []);
      const spans = standing(left)
        .map(([name, top]) => [top, top + LINKS[name][1]] as const)
        .toSorted(([a], [b]) => a - b);
      spans.slice(1).forEach(([top], at) => {
        expect(top).toBeGreaterThanOrEqual((spans[at]?.[1] ?? 0) + APART);
      });
    }
  });
});

describe('the page', () => {
  test('stays where it is when what was opened is in sight', () => {
    expect(moveToShow({ top: 440 }, { top: 440, bottom: 700 }, 900)).toBe(0);
  });

  test('moves as far as the end of the box needs, and no farther', () => {
    expect(moveToShow({ top: 700 }, { top: 700, bottom: 1000 }, 900)).toBe(116);
  });

  test('keeps the line in the window when the box is taller than it', () => {
    expect(moveToShow({ top: 440 }, { top: 470, bottom: 2400 }, 900)).toBe(368);
    expect(moveToShow({ top: 20 }, { top: 50, bottom: 2400 }, 900)).toBe(0);
  });
});
