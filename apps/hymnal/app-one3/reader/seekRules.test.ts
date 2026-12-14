import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import type { HoldState, HoldToken } from '~/player/word-seek';
import { BACK_STRIP, Contact, contactAfter, PointerInput, type Step } from '~/reader/seek-rules';

import { holdKey, isSeekAction, keyAction, onWords, seekActionsOf, SHORTCUTS } from './seekRules';

const token = Symbol('hold') as HoldToken;
const word = (line: number, w: number) =>
  ({ _tag: 'Word', line, word: w, ms: 1000 * line }) as const;
const Held = (
  target: Extract<HoldState, { _tag: 'Held' }>['target'],
  origin: number,
): HoldState => ({ _tag: 'Held', token, target, origin });
const any = () => true;

describe('the actions on the sung words', () => {
  test('offer seek while a hold would take, nothing when it would not', () => {
    expect(seekActionsOf({ available: true, via: Option.none(), canStep: any })).toEqual(['seek']);
    expect(seekActionsOf({ available: false, via: Option.none(), canStep: any })).toEqual([]);
  });

  test('offer each step that moves the choice, then release and cancel, while the keys hold', () => {
    const canStep = (step: Step) => step !== 'prev-line';
    expect(seekActionsOf({ available: false, via: Option.some('steps'), canStep })).toEqual([
      'next-line',
      'prev-word',
      'next-word',
      'release',
      'cancel',
    ]);
  });

  test('offer nothing while a finger holds', () => {
    expect(seekActionsOf({ available: true, via: Option.some('pointer'), canStep: any })).toEqual(
      [],
    );
  });

  test('run by name only an action of the seek', () => {
    expect(['seek', 'next-word', 'release', 'cancel'].every(isSeekAction)).toBe(true);
    expect(isSeekAction('activate')).toBe(false);
    expect(isSeekAction('toString')).toBe(false);
  });
});

describe('a key on the focused words', () => {
  test('Enter takes the hold, then plays from the choice', () => {
    expect(keyAction('Enter', false)).toEqual(Option.some('begin'));
    expect(keyAction('Enter', true)).toEqual(Option.some('release'));
  });

  test('an arrow steps the choice only while the keys hold', () => {
    expect(keyAction('ArrowUp', true)).toEqual(Option.some('prev-line'));
    expect(keyAction('ArrowDown', true)).toEqual(Option.some('next-line'));
    expect(keyAction('ArrowLeft', true)).toEqual(Option.some('prev-word'));
    expect(keyAction('ArrowRight', true)).toEqual(Option.some('next-word'));
    expect(keyAction('ArrowDown', false)).toEqual(Option.none());
  });

  test('any other key is left to the page', () => {
    expect(keyAction('PageDown', true)).toEqual(Option.none());
    expect(keyAction(' ', false)).toEqual(Option.none());
  });

  test('the words name each key they take', () => {
    expect(SHORTCUTS.split(' ')).toEqual([
      'Enter',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Escape',
    ]);
  });
});

describe('a press among the words', () => {
  // oxlint-disable-next-line effect/noNullish -- the DOM's closest answers null when no ancestor matches
  const none = null;
  const at = (control: boolean) => Option.some({ closest: () => (control && {}) || none });

  test('lands on the words unless a control (a chord) takes it', () => {
    expect(onWords(at(false))).toBe(true);
    expect(onWords(at(true))).toBe(false);
    expect(onWords(Option.none())).toBe(true);
  });
});

describe('the hold as the page draws it', () => {
  test('is the same value for a poll that changes neither stage nor choice', () => {
    const a = Held(word(2, 1), 500);
    const b = Held({ ...word(2, 1), ms: 9999 }, 800);
    expect(holdKey(a)).toBe(holdKey(b));
  });

  test('changes with the stage, the line and the word', () => {
    const keys = [
      { _tag: 'Free' },
      { _tag: 'Acquiring', token, target: word(2, 1) },
      Held(word(2, 1), 0),
      { _tag: 'Landing', token, target: word(2, 1), origin: 0 },
      Held(word(3, 1), 0),
      Held(word(2, 0), 0),
      Held({ _tag: 'Line', line: 2, ms: 0 }, 0),
    ].map((held) => holdKey(held as HoldState));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("the pointer hold's back strip", () => {
  const down = (x: number) =>
    contactAfter(
      Contact.Idle(),
      PointerInput.Down({ id: 1, primary: true, button: 0, x, y: 300, startable: true }),
    );
  test("a press in the screen's left BACK_STRIP pixels (the browser's back swipe) never starts a hold; one at its edge does", () => {
    expect(BACK_STRIP).toBe(20);
    expect(down(19)[0]._tag).toBe('Idle');
    expect(down(19)[1]._tag).toBe('None');
    expect(down(20)[0]._tag).toBe('Candidate');
    expect(down(20)[1]._tag).toBe('Arm');
  });
});
