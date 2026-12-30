import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { DETENT } from '~/player/dial';
import { actionsOf } from '~/player/keyactions';
import { ThumbEvent } from '~/player/thumb';
import { Out } from '~/player/wheel';

import {
  CLOSE,
  FROM_SCALE,
  OPEN,
  panelPose,
  REDUCED_FADE,
  ROW_FADE,
  ROW_STAGGER,
  rowFrames,
} from './motion';
import {
  eventOf,
  followOf,
  namesOf,
  nudgeOf,
  pressCue,
  resetCue,
  stopPose,
  tapCue,
  turnOf,
} from './rules';

const keys = { name: 'key', count: 12, wrap: true } as const;
const capo = { name: 'capo', count: 12, wrap: false } as const;

describe('a dial tells its turns (I2, I3, I9)', () => {
  test('a drag past three detents tells a detent cue for each, in order, and one turn to the last', () => {
    const told = turnOf(keys, [1, 2, 3]);
    expect(told.cues).toEqual([1, 2, 3].map((at) => ({ _tag: 'detent', dial: 'key', at })));
    expect(Option.getOrUndefined(told.turn)).toBe(3);
  });
  test('no detent passed tells nothing', () => {
    expect(turnOf(keys, [])).toEqual({ cues: [], turn: Option.none() });
  });
});

describe("VoiceOver's increment and decrement (I16)", () => {
  test('the key dial wraps from B to C', () => {
    const told = nudgeOf(keys, 11, 1);
    expect(told.cues).toEqual([{ _tag: 'detent', dial: 'key', at: 0 }]);
    expect(Option.getOrUndefined(told.turn)).toBe(0);
  });
  test('the capo dial asks one past its end, which the model holds with a wall', () => {
    expect(Option.getOrUndefined(nudgeOf(capo, 11, 1).turn)).toBe(12);
    expect(Option.getOrUndefined(nudgeOf(capo, 0, -1).turn)).toBe(-1);
    expect(Option.getOrUndefined(nudgeOf(capo, 3, -1).turn)).toBe(2);
  });
});

describe('a value set from outside (I2)', () => {
  test("the dial's own turn coming back is an echo: the row stays", () => {
    const meet = followOf({ told: [4, 5], homed: 0 }, 4, 0);
    expect(meet.echo).toBe(true);
    expect(meet.heard.told).toEqual([5]);
  });
  test('another value is followed, and a new reset count turns home on the reset curve', () => {
    expect(followOf({ told: [4], homed: 0 }, 7, 0)).toEqual({
      heard: { told: [], homed: 0 },
      echo: false,
      byReset: false,
    });
    const reset = followOf({ told: [0], homed: 0 }, 0, 1);
    expect(reset.byReset).toBe(true);
    expect(reset.echo).toBe(false);
  });
});

describe('a stop drawn by its distance from the notch (I5)', () => {
  test('the stop at the notch is 1.3 times its size and wholly seen; 3.6 detents out it is faintest', () => {
    expect(stopPose(0)).toEqual({ translateX: 0, scale: 1.3, opacity: 1 });
    const far = stopPose(3.6 * DETENT);
    expect(far.scale).toBe(1);
    expect(far.opacity).toBeCloseTo(0.2);
    expect(stopPose(-DETENT).scale).toBe(1);
    expect(stopPose(-1.8 * DETENT).opacity).toBeCloseTo(0.6);
  });
  test('the placements, words to choose among, all stand at one size and strength', () => {
    const poses = [-DETENT, 0, DETENT, 2 * DETENT].map((x) => stopPose(x, true));
    expect(poses.map((pose) => [pose.scale, pose.opacity])).toEqual(poses.map(() => [1, 1]));
  });
});

describe('the placement names keep their room', () => {
  test('the stops spread as the text grows, so the gap between the names grows with it', () => {
    expect(namesOf(11, 336)).toEqual({ size: 11, spread: 1 });
    expect(namesOf(13, 336)).toEqual({ size: 13, spread: 1 });
    expect(namesOf(16.9, 336).size).toBe(16.9);
    expect(namesOf(16.9, 336).spread).toBeCloseTo(1.3);
  });
  test('on the narrowest phone the text gives way before a name is cut or the gap closes', () => {
    const { size, spread } = namesOf(16.9, 320 - 66);
    expect(size).toBeGreaterThan(13);
    expect(size).toBeLessThan(16.9);
    expect(spread).toBeCloseTo(size / 13);
    expect(2 * DETENT * spread + 1.2 * size).toBeLessThan((320 - 66) / 2);
  });
});

describe("the dials' popover in motion (I1, I18, Q3, Q5)", () => {
  test('it opens from 0.55 of its size, 10 points low, solid by 0.4 of the way', () => {
    expect(panelPose(0, true, false)).toEqual({ opacity: 0, translateY: 10, scale: FROM_SCALE });
    expect(panelPose(0.2, true, false).opacity).toBeCloseTo(0.5);
    expect(panelPose(0.4, true, false).opacity).toBe(1);
    expect(panelPose(1, true, false)).toEqual({ opacity: 1, translateY: 0, scale: 1 });
  });
  test('closing it fades over the whole way back', () => {
    expect(panelPose(0.2, false, false).opacity).toBeCloseTo(0.2);
  });
  test("its springs are v2's (Q3): the open 0.4 s with bounce 0.3, the close 0.35 s with none", () => {
    const spring = (duration: number, bounce: number) => ({
      stiffness: ((2 * Math.PI) / duration) ** 2,
      damping: (4 * Math.PI * (1 - bounce)) / duration,
    });
    expect(OPEN.stiffness).toBeCloseTo(spring(0.4, 0.3).stiffness, 0);
    expect(OPEN.damping).toBeCloseTo(spring(0.4, 0.3).damping, 0);
    expect(CLOSE.stiffness).toBeCloseTo(spring(0.35, 0).stiffness, 0);
    expect(CLOSE.damping).toBeCloseTo(spring(0.35, 0).damping, 0);
  });
  test('with Reduce Motion it is a fade alone', () => {
    expect(panelPose(0.3, true, true)).toEqual({ opacity: 0.3, translateY: 0, scale: 1 });
    expect(REDUCED_FADE).toBe(150);
  });
  test('its rows fade in from the bottom one up, 40 ms apart, each over 200 ms on the strong ease-out', () => {
    expect(rowFrames(0)).toEqual([
      { at: 0, value: 0, easing: [0.23, 1, 0.32, 1] },
      { at: ROW_FADE, value: 1 },
    ]);
    expect(rowFrames(2)).toEqual([
      { at: 0, value: 0 },
      { at: 2 * ROW_STAGGER, value: 0, easing: [0.23, 1, 0.32, 1] },
      { at: 2 * ROW_STAGGER + ROW_FADE, value: 1 },
    ]);
  });
});

describe('cues the dials tell (I9, I13, I14, G9)', () => {
  test("a finger entering a wheel's item ticks with choose; a tap, a hold and a pick tell none here", () => {
    expect(Option.getOrUndefined(pressCue(Out.Enter({ item: 'keyUp' })))).toEqual({
      _tag: 'choose',
    });
    expect(Option.isNone(pressCue(Out.Tap()))).toBe(true);
    expect(Option.isNone(pressCue(Out.Pick({ item: 'reset' })))).toBe(true);
  });
  test('a reset chip tells reset; a tap on Tap tells press', () => {
    expect(resetCue).toEqual({ _tag: 'reset' });
    expect(tapCue).toEqual({ _tag: 'press' });
  });
});

describe("the key button's VoiceOver actions (I12)", () => {
  test('with the wheel offered and no ear: Key down, Key up, Reset key, Turn chords off', () => {
    expect(actionsOf(true, false, true).map((a) => a.label)).toEqual([
      'Key down',
      'Key up',
      'Reset key',
      'Turn chords off',
    ]);
  });
  test('with chords off: Turn chords on alone', () => {
    expect(actionsOf(false, false, false).map((a) => a.label)).toEqual(['Turn chords on']);
  });
});

describe("each VoiceOver action, and each wheel pick, asks the key model as v2's does (I12, G10)", () => {
  test('Key down and Key up step a semitone, Reset key resets, the chords action holds, Open tuner tunes', () => {
    expect(eventOf('keyDown')).toEqual(ThumbEvent.StepKey({ by: -1 }));
    expect(eventOf('keyUp')).toEqual(ThumbEvent.StepKey({ by: 1 }));
    expect(eventOf('reset')).toEqual(ThumbEvent.Reset());
    expect(eventOf('chords')).toEqual(ThumbEvent.Hold());
    expect(eventOf('tuner')).toEqual(ThumbEvent.Tune());
  });
});
