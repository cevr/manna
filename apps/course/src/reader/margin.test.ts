import { describe, expect, test } from 'bun:test';
import { Option, Schema } from 'effect';

import {
  arranged,
  BARE,
  type Beside,
  folded,
  type Margin,
  moveToShow,
  NO_SEATS,
  seatedAgain,
} from './margin.ts';
import { Goal, type Landing, leftOf, type Screen, Stand, stepOf } from './stand.ts';

const APART = 24;
const WINDOW = 844;
const PAGE = '/books/gc/18';

/** A line with a link, or a row that keeps a card: how far down the page it is, and what stands beside it. */
interface Line {
  readonly name: string;
  readonly level: number;
  readonly height: number;
  /** A row's own card stands there whatever is open. */
  readonly isCard: boolean;
}

/** Something that is open: its link's name, one inside another's box as `a/0`, and its turn. */
interface Open {
  readonly at: string;
  readonly turn: number;
}

/** A page as its reader has it: what is open, in the order he opened it, where the page stands, and its margin. */
interface Reading {
  readonly open: ReadonlyArray<Open>;
  readonly scroll: number;
  readonly margin: Margin;
  readonly tops: Readonly<Record<string, number>>;
}

const isOf = (name: string, at: string) => at === name || at.startsWith(`${name}/`);
const isIn = (open: ReadonlyArray<Open>, name: string) => open.some(({ at }) => at === name);
const namesOf = (open: ReadonlyArray<Open>) => open.map(({ at }) => at);

/** How tall what stands beside a line is: taller while something is open inside it. */
const tallOf = ({ name, height }: Line, open: ReadonlyArray<Open>) =>
  height + 60 * Number(isIn(open, `${name}/0`));

const besidesOf = (lines: ReadonlyArray<Line>, open: ReadonlyArray<Open>) =>
  lines
    .filter(({ name, isCard }) => isCard || isIn(open, name))
    .map((line): Beside => ({
      name: line.name,
      level: line.level,
      height: tallOf(line, open),
      turns: open.filter(({ at }) => isOf(line.name, at)).map(({ turn }) => turn),
    }));

/** The page measured again, and its margin set. */
const measured = (
  lines: ReadonlyArray<Line>,
  was: Omit<Reading, 'tops'>,
  width = 1024,
): Reading => {
  const things = besidesOf(lines, was.open);
  const view = { width, top: was.scroll, bottom: was.scroll + WINDOW };
  const { margin, tops } = arranged(was.margin, things, view);
  const named = Object.fromEntries(things.map(({ name }, n) => [name, tops[n] ?? -1]));
  return { open: was.open, scroll: was.scroll, margin, tops: named };
};

const blank = (lines: ReadonlyArray<Line>, scroll = 0): Reading =>
  measured(lines, { open: [], scroll, margin: BARE });

/** Presses a link: it opens what is closed, last of all, and closes what is open with what is inside it. */
const toggled = (open: ReadonlyArray<Open>, name: string) => {
  const turn = 1 + Math.max(0, ...open.map((each) => each.turn));
  if (!isIn(open, name)) return [...open, { at: name, turn }];
  return open.filter(({ at }) => !isOf(name, at));
};
const pressed = (lines: ReadonlyArray<Line>, was: Reading, at: string) =>
  measured(lines, { ...was, open: toggled(was.open, at) });
const walk = (lines: ReadonlyArray<Line>, presses: ReadonlyArray<string>, scroll = 0) =>
  presses.reduce((now, at) => pressed(lines, now, at), blank(lines, scroll));

const screenOf = (lines: ReadonlyArray<Line>, { open, scroll, margin }: Reading): Screen => {
  const names = namesOf(open);
  const inside = names.filter((at) => !at.includes('/')).map((at) => `${at}/0`);
  const closed = [...lines.map(({ name }) => name), ...inside].filter((at) => !names.includes(at));
  return {
    page: Option.some(PAGE),
    top: scroll,
    seats: margin.seats,
    folds: [
      ...closed.map((at) => ({ at, isOpen: false })),
      ...names.map((at) => ({ at, isOpen: true })),
    ],
  };
};

/**
 * Leaves the page as it stands, and comes back to it with `open` already open on it: only the record
 * written as it was left crosses over.
 */
const returned = (
  lines: ReadonlyArray<Line>,
  left: Reading,
  open: ReadonlyArray<string> = [],
): Reading => {
  const kept = Schema.encodeSync(Schema.fromJsonString(Stand))(
    Option.getOrThrow(leftOf({ page: PAGE, goal: Goal.Stay() }, screenOf(lines, left))),
  );
  const stand = Schema.decodeSync(Schema.fromJsonString(Stand))(kept);
  const landing: Landing = { page: PAGE, goal: Goal.Again({ stand }) };
  const start = walk(lines, open, 40);
  const landed = Array.from({ length: 2 + left.open.length }).reduce<Reading>(
    (now) =>
      stepOf(landing, screenOf(lines, now)).press.reduce((was, at) => pressed(lines, was, at), now),
    start,
  );
  const margin = seatedAgain(besidesOf(lines, landed.open), stand.seats);
  return measured(lines, { open: landed.open, scroll: stand.top, margin });
};

const isSeen = (top: number, height: number, scroll: number) =>
  top < scroll + WINDOW && top + height > scroll;

const line = (name: string, level: number, height: number, isCard = false): Line => ({
  name,
  level,
  height,
  isCard,
});

describe('the margin', () => {
  test('sets each thing level with its line, or under the one before it, while nothing is open', () => {
    const cards = [line('m0', 100, 50, true), line('m1', 120, 50, true), line('m2', 900, 50, true)];
    expect(blank(cards).tops).toEqual({ m0: 100, m1: 174, m2: 900 });
  });

  test('sets what is opened level with its line, and what is in its way under it', () => {
    const lines = [
      line('m0', 0, 40, true),
      line('a', 100, 500),
      line('b', 400, 80),
      line('c', 410, 60),
    ];
    expect(walk(lines, ['a', 'c', 'b']).tops).toEqual({ m0: 0, a: 504, b: 400, c: 1028 });
  });

  test('leaves what is in sight where it stands when the box opened last is closed', () => {
    const lines = [line('a', 217, 522), line('b', 374, 206), line('c', 740, 300)];
    const open = walk(lines, ['a', 'b', 'c'], 900);
    const { a, b } = pressed(lines, open, 'c').tops;
    expect({ a, b }).toEqual({ a: open.tops['a'], b: open.tops['b'] });
  });

  test('takes a card out of sight back to its line, once the box that pushed it down is closed', () => {
    const lines = [line('a', 100, 900), line('m0', 200, 80, true), line('m1', 1100, 80, true)];
    const open = pressed(lines, blank(lines), 'a');
    expect(open.tops).toEqual({ a: 100, m0: 1024, m1: 1128 });
    expect(pressed(lines, open, 'a').tops).toEqual({ m0: 200, m1: 1100 });
    const inSight = { ...open, scroll: 900 };
    expect(pressed(lines, inSight, 'a').tops).toEqual({ m0: 1024, m1: 1128 });
  });

  test('puts a thing under one that has grown into it, and back once that is small again', () => {
    const lines = [line('a', 100, 200), line('b', 330, 100)];
    const open = walk(lines, ['b', 'a']);
    const grown = measured([line('a', 100, 300), line('b', 330, 100)], open);
    expect(grown.tops).toEqual({ a: 100, b: 424 });
    expect(measured(lines, grown).tops).toEqual(open.tops);
  });

  test('stands at another width as an open would set it, and as it was at its own again', () => {
    const lines = [line('a', 217, 522), line('b', 374, 206), line('c', 740, 300)];
    const left = walk(lines, ['a', 'b', 'c', 'c'], 900);
    const resized = measured(lines, left, 900);
    expect(resized.tops).toEqual({ a: 604, b: 374 });
    expect(measured(lines, resized).tops).toEqual(left.tops);
    expect(left.tops).not.toEqual(resized.tops);
  });

  test('keeps its seats through a narrow window, unless something is opened or closed there', () => {
    const lines = [line('a', 100, 300), line('b', 150, 200)];
    const open = walk(lines, ['a', 'b']);
    expect(folded(open.margin, besidesOf(lines, open.open)).seats).toEqual(open.margin.seats);
    expect(folded(open.margin, besidesOf(lines, open.open.slice(1))).seats).toEqual(NO_SEATS);
  });
});

/** Numbers under a limit, the same for the same seed. */
const drawn = (seed: number) => {
  let now = seed;
  return (under: number) => {
    now = (Math.imul(now, 1_103_515_245) + 12_345) >>> 0;
    return (now >>> 8) % under;
  };
};

/** A page of twelve lines near one another, a third of them rows with a card. */
const pageOf = (draw: (under: number) => number) => {
  let level = 0;
  return Array.from({ length: 12 }, (_, n) => {
    level += draw(260);
    const isCard = n % 3 === 2;
    return line(
      [`l${String(n)}`, `m${String(n)}`][Number(isCard)] ?? '',
      level,
      60 + draw(700),
      isCard,
    );
  });
};

const scrolled = (now: Reading, scroll: number): Reading => ({ ...now, scroll });

/** A walk of thirty presses, each from a window moved at random to where the pressed line shows. */
const walked = (
  seed: number,
  each: (step: { lines: ReadonlyArray<Line>; at: string; before: Reading; after: Reading }) => void,
) => {
  const draw = drawn(seed);
  const lines = pageOf(draw);
  const links = lines.filter(({ isCard }) => !isCard);
  return Array.from({ length: 30 }).reduce<Reading>((now) => {
    const link = links[draw(links.length)] ?? line('l0', 0, 0);
    const at =
      [link.name, `${link.name}/0`][Number(isIn(now.open, link.name) && draw(3) === 0)] ?? '';
    const before = scrolled(now, Math.max(0, link.level - draw(WINDOW)));
    const after = pressed(lines, before, at);
    each({ lines, at, before, after });
    return after;
  }, blank(lines));
};
const SEEDS = Array.from({ length: 50 }, (_, n) => 7919 * (n + 1));

describe('the margin, whatever is opened and closed from whatever window', () => {
  test('stands after a return as it was left, whatever was open on the page', () => {
    for (const seed of SEEDS) {
      let n = 0;
      walked(seed, ({ lines, after }) => {
        n += 1;
        if (n % 5 !== 0) return;
        const links = lines.filter(({ isCard }) => !isCard).map(({ name }) => name);
        for (const open of [
          [],
          links.slice(0, 2),
          namesOf(after.open)
            .filter((at) => !at.includes('/'))
            .toReversed(),
        ]) {
          const back = returned(lines, after, open);
          expect(namesOf(back.open)).toEqual(namesOf(after.open));
          expect(back.tops).toEqual(after.tops);
          expect(returned(lines, back).tops).toEqual(after.tops);
        }
      });
    }
  });

  test('moves nothing that is in sight when one is closed, and the rest only towards its line', () => {
    let closes = 0;
    for (const seed of SEEDS)
      walked(seed, ({ lines, at, before, after }) => {
        if (after.open.length > before.open.length) return;
        closes += 1;
        const others = lines.filter(({ name }) => name in after.tops && !isOf(name, at));
        for (const each of others) {
          const was = before.tops[each.name] ?? -1;
          const is = after.tops[each.name] ?? -1;
          if (isSeen(was, tallOf(each, before.open), before.scroll)) expect(is).toBe(was);
          expect(is).toBeLessThanOrEqual(was);
          expect(is).toBeGreaterThanOrEqual(each.level);
        }
      });
    expect(closes).toBeGreaterThan(250);
  });

  test('shows a pressed line and the box it opened, level with it', () => {
    for (const seed of SEEDS)
      walked(seed, ({ lines, at, before, after }) => {
        const [link] = lines.filter(({ name }) => name === at && isIn(after.open, at));
        if (!link) return;
        const top = after.tops[at] ?? -1;
        expect(top).toBe(link.level);
        const inWindow = link.level - before.scroll;
        const by = moveToShow(
          { top: inWindow },
          { top: inWindow, bottom: inWindow + link.height },
          WINDOW,
        );
        expect(isSeen(top, 1, before.scroll + by)).toBe(true);
        expect(link.level).toBeGreaterThanOrEqual(before.scroll + by);
      });
  });

  test('never sets one thing on another', () => {
    for (const seed of SEEDS)
      walked(seed, ({ lines, after }) => {
        const spans = besidesOf(lines, after.open)
          .map(({ name, height }) => ({ top: after.tops[name] ?? -1, height }))
          .toSorted((a, b) => a.top - b.top);
        spans.slice(1).forEach(({ top }, n) => {
          const { top: over = 0, height = 0 } = spans[n] ?? {};
          expect(top).toBeGreaterThanOrEqual(over + height + APART);
        });
      });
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
