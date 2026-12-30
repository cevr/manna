/**
 * What a One 3 dial tells as it turns, pure, as v2's `src/player/DialView.tsx`
 * tells it: a `detent` cue for each detent its row passed, in order, and
 * one turn to the last (`turnOf`); VoiceOver's increment or decrement, one
 * detent cue and one turn a stop over, past an end on a stopping dial
 * (`nudgeOf`); and whether an outside value is the dial's own turn coming
 * back (an echo, the row stays) or a value to follow, a reset's on the
 * slower curve (`followOf`).
 */

import { Match, Option } from 'effect';

import type { Cue } from '~/feel/cue';
import { plain } from '~/feel/cue';
import { DETENT, type Detents, ownDetent } from '~/player/dial';
import { ThumbEvent } from '~/player/thumb';
import { type Item, Out } from '~/player/wheel';

import { pick } from '../player/pick';

/** A turn's cues and the stop it tells, if any. */
export interface Told {
  readonly cues: ReadonlyArray<Cue>;
  readonly turn: Option.Option<number>;
}

/** The row passed `crossed` (own detents, in order): a cue for each, one turn to the last. */
export const turnOf = (dial: Detents, crossed: ReadonlyArray<number>): Told => ({
  cues: crossed.map((at) => ({ _tag: 'detent', dial: dial.name, at })),
  turn: Option.fromUndefinedOr(crossed.at(-1)),
});

/**
 * VoiceOver's increment (`by` 1) or decrement (-1) at stop `index`: the
 * cue of the detent it reaches and the turn it asks for, wrapped on a
 * wrapping dial, one past an end on a stopping one (the model holds it and
 * cues the wall).
 */
export const nudgeOf = (dial: Detents, index: number, by: 1 | -1): Told => {
  const reached = ownDetent(dial, index + by);
  return {
    cues: [{ _tag: 'detent', dial: dial.name, at: reached }],
    turn: Option.some(pick(dial.wrap, reached, index + by)),
  };
};

/** The turns the dial told that have not come back yet, and the resets it has seen. */
export interface Heard {
  readonly told: ReadonlyArray<number>;
  readonly homed: number;
}

/** How the row meets a value set from outside: `echo` (its own turn come back: it stays), else it follows, a reset's turn when `byReset`. */
export interface Meet {
  readonly heard: Heard;
  readonly echo: boolean;
  readonly byReset: boolean;
}

/** The row meeting value `index` with `resets` told, having `heard` what it has. */
export const followOf = (heard: Heard, index: number, resets: number): Meet => {
  const byReset = heard.homed !== resets;
  const back = heard.told.indexOf(index);
  const echo = !byReset && back >= 0;
  return {
    heard: { told: (echo && heard.told.slice(back + 1)) || [], homed: resets },
    echo,
    byReset,
  };
};

/** How far a stop is drawn from the notch, in detents, before it is at its faintest. */
export const FADE = 3.6;

/** Where a stop drawn `x` points from the notch stands, as v2 draws it: its shift, its size (1.3 at the notch) and how seen (faintest `FADE` detents away); an `even` stop only shifts. */
export const stopPose = (x: number, even = false) => {
  if (even) return { translateX: x, scale: 1, opacity: 1 };
  const d = Math.abs(x / DETENT);
  return {
    translateX: x,
    scale: 1 + 0.3 * Math.max(0, 1 - d),
    opacity: 0.2 + 0.8 * Math.max(0, 1 - d / FADE),
  };
};

/** The placement names' text size at the default system size, the one their stops stand `DETENT` apart at. */
export const NAME_SIZE = 13;

/** The room the row needs either side of its notch to show all three names whole, in text sizes: two stops over and half the last name, with a little to spare. */
const NAMES_REACH = 9.3;

/** The placement names drawn at `size` points on a row `width` points wide: their stops spread as the text grows, so the gap between two names grows with it; where the row is too narrow for that, the text gives way and no name is cut. */
export const namesOf = (size: number, width: number) => {
  const fitted = Math.min(size, Math.max(NAME_SIZE, width / 2 / NAMES_REACH));
  return { size: fitted, spread: Math.max(1, fitted / NAME_SIZE) };
};

/** The cue a step of the key button's press tells itself: a `choose` tick as the finger enters a wheel's item; a tap, a hold and a pick tell theirs through the key model. */
export const pressCue = (out: Out): Option.Option<Cue> =>
  Option.liftPredicate(plain('choose'), () => Out.$is('Enter')(out));

/** The cue a reset chip tells (the tempo's `Reset tempo`, the placement's `Use global`): `reset`. */
export const resetCue: Cue = plain('reset');

/** The cue the tempo's `Tap` tells at each press: `press`. */
export const tapCue: Cue = plain('press');

/** What picking a wheel's `item`, or VoiceOver's action of that name on the key button, asks of the key model. */
export const eventOf = (item: Item): ThumbEvent =>
  Match.value(item).pipe(
    Match.when('tuner', () => ThumbEvent.Tune()),
    Match.when('keyDown', () => ThumbEvent.StepKey({ by: -1 })),
    Match.when('keyUp', () => ThumbEvent.StepKey({ by: 1 })),
    Match.when('reset', () => ThumbEvent.Reset()),
    Match.when('chords', () => ThumbEvent.Hold()),
    Match.exhaustive,
  );
