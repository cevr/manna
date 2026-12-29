import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { NO_SEATS } from './margin.ts';
import { Goal, type Landing, landingOf, leftOf, type Screen, type Stand, stepOf } from './stand.ts';

const EIGHT = '/books/sdp/8';
const NINE = '/books/sdp/9';
const seats = { width: 1024, under: { '1': 40, '3': 0 } };
const stand: Stand = { top: 1664, open: ['3', '1', '3/0'], seats };
const again: Landing = { page: EIGHT, goal: Goal.Again({ stand }) };
const top: Landing = { page: NINE, goal: Goal.Top() };
const done = (page: string): Landing => ({ page, goal: Goal.Stay() });

type Folds = ReadonlyArray<readonly [at: string, isOpen: boolean]>;

const screen = (page: string, folds: Folds, at = 0): Screen => ({
  page: Option.some(page),
  top: at,
  seats,
  folds: folds.map(([fold, isOpen]) => ({ at: fold, isOpen })),
});
const blank: Screen = { page: Option.none(), top: 0, seats: NO_SEATS, folds: [] };
const shut: Folds = [
  ['a', false],
  ['1', false],
  ['3', false],
];

const none = { section: Option.none(), left: Option.none() };
const kept = { section: Option.some('path' as const), left: Option.some(stand) };

describe('what an entry asks', () => {
  test.each([
    ['Back or Forward to another page', 'traverse', Option.some(NINE)],
    ['Back or Forward on the same page', 'traverse', Option.some(EIGHT)],
    ['a reload, or a return from the workshop', 'load', Option.none()],
  ] as const)('%s: to stand as it was left', (_, navigation, before) => {
    expect(landingOf({ ...kept, page: EIGHT, navigation, before })).toEqual(again);
  });

  test('a link, or the way to the next chapter: its section or its top, whatever was kept', () => {
    const opened = { page: NINE, navigation: 'push', before: Option.some(EIGHT) } as const;
    expect(landingOf({ ...kept, ...opened }).goal).toEqual(Goal.At({ section: 'path' }));
    expect(landingOf({ ...none, ...opened, left: kept.left })).toEqual(top);
  });

  test('nothing, on the page it is already on, and on a first load', () => {
    const here = { page: NINE, before: Option.some(NINE) };
    expect(landingOf({ ...kept, ...here, navigation: 'push' })).toEqual(done(NINE));
    expect(landingOf({ ...none, ...here, navigation: 'traverse' })).toEqual(done(NINE));
    const first = { page: NINE, before: Option.none(), navigation: 'load' } as const;
    expect(landingOf({ ...none, ...first })).toEqual(done(NINE));
  });

  test('its top, when it is come back to and nothing was kept of it', () => {
    const back = { page: NINE, before: Option.some(EIGHT), navigation: 'traverse' } as const;
    expect(landingOf({ ...none, ...back })).toEqual(top);
  });
});

describe('what is done on the screen', () => {
  test.each([
    ['the chapter before', screen(NINE, shut)],
    ['no page', blank],
  ])('nothing, and nothing is lost, while it still shows %s', (_, shown) => {
    for (const landing of [again, { ...top, page: EIGHT }])
      expect(stepOf(landing, shown)).toEqual({ press: [], move: Goal.Stay(), next: landing });
  });

  test('opens what was open in the order it was opened, a box before what is inside it', () => {
    const first = stepOf(again, screen(EIGHT, shut));
    expect(first).toEqual({ press: ['3', '1'], move: again.goal, next: again });
    const inside: Folds = [
      ['3', true],
      ['1', true],
      ['3/0', false],
      ['a', false],
    ];
    expect(stepOf(first.next, screen(EIGHT, inside)).press).toEqual(['3/0']);
    expect(
      stepOf(
        first.next,
        screen(
          EIGHT,
          inside.map(([at]) => [at, at !== 'a']),
        ),
      ).press,
    ).toEqual([]);
  });

  test('closes what was not open, and with a box what is inside it', () => {
    const open: Folds = [
      ['a', true],
      ['a/0', true],
      ['3', true],
      ['1', true],
      ['3/0', true],
      ['3/1', true],
    ];
    expect(stepOf(again, screen(EIGHT, open)).press).toEqual(['a', '3/1']);
  });

  test('opens again, in their order, what was opened in another one', () => {
    const open: Folds = [
      ['1', true],
      ['3', true],
    ];
    expect(stepOf(again, screen(EIGHT, open)).press).toEqual(['1', '3', '3', '1']);
  });

  test('has what was opened after a part inside a box wait for that part', () => {
    const landing = {
      ...again,
      goal: Goal.Again({ stand: { ...stand, open: ['3', '3/0', '1'] } }),
    };
    expect(stepOf(landing, screen(EIGHT, shut)).press).toEqual(['3']);
    const opened: Folds = [
      ['1', false],
      ['3/0', false],
      ['3', true],
    ];
    expect(stepOf(landing, screen(EIGHT, opened)).press).toEqual(['3/0', '1']);
  });

  test('passes over a part the page no longer has', () => {
    const landing = {
      ...again,
      goal: Goal.Again({ stand: { ...stand, open: ['9', '9/0', '1'] } }),
    };
    expect(stepOf(landing, screen(EIGHT, shut)).press).toEqual(['1']);
  });

  test('goes to the top or the section once, so the reader is not taken back there', () => {
    const step = stepOf(top, screen(NINE, shut));
    expect(step).toEqual({ press: [], move: Goal.Top(), next: done(NINE) });
    expect(stepOf(step.next, screen(NINE, shut)).move).toEqual(Goal.Stay());
  });
});

describe('what is kept of a page that is left', () => {
  const whole: Folds = [
    ['3', true],
    ['1', true],
    ['3/0', true],
    ['a', false],
  ];

  test('how it stands, the parts in the order they were opened, and their seats', () => {
    for (const landing of [done(EIGHT), again])
      expect(leftOf(landing, screen(EIGHT, whole, 900))).toEqual(
        Option.some({ top: 900, open: ['3', '1', '3/0'], seats }),
      );
  });

  test('how it was to stand, while it is still being put back', () => {
    expect(leftOf(again, screen(EIGHT, shut, 900))).toEqual(Option.some(stand));
  });

  test('nothing, where it never came on the screen', () => {
    expect(leftOf(again, screen(NINE, whole, 900))).toEqual(Option.none());
    expect(leftOf(again, blank)).toEqual(Option.none());
  });
});
