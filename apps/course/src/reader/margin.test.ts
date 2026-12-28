import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { moveToShow, placed } from './margin.ts';

describe('the margin', () => {
  test('sets each thing level with its line, or under the one before it', () => {
    const things = [
      { level: 100, height: 50 },
      { level: 120, height: 50 },
      { level: 900, height: 50 },
    ];
    expect(placed(things, Option.none())).toEqual([100, 174, 900]);
  });

  test('keeps the box in hand level with its line, and sends what is in its way under it', () => {
    const things = [
      { level: 0, height: 40 },
      { level: 100, height: 500 },
      { level: 400, height: 80 },
      { level: 410, height: 60 },
    ];
    expect(placed(things, Option.some({ at: 2, top: 400 }))).toEqual([0, 504, 400, 1028]);
  });

  test('leaves the thing in hand where it stood, away from its line', () => {
    const things = [
      { level: 100, height: 50 },
      { level: 120, height: 300 },
    ];
    expect(placed(things, Option.some({ at: 1, top: 174 }))).toEqual([100, 174]);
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
