/**
 * The held seek's page rules on One 3 apart from React, as v2's
 * (`src/reader/word-seek.ts`, `src/reader/WordSeek.tsx`): the actions a
 * screen reader is offered on the sung words and their names, what a key
 * on the focused words does, and whether a press lands on the words or on a
 * control among them.
 */

import { Option } from 'effect';

import type { HoldState } from '~/player/word-seek';
import type { Step } from '~/reader/seek-rules';

/** What a screen reader's actions on the sung words do: take the hold, step it, play from it or cancel it. */
export type SeekAction = Step | 'seek' | 'release' | 'cancel';

export const actionLabels: Record<SeekAction, string> = {
  seek: 'Seek by line or word',
  'prev-line': 'Previous line',
  'next-line': 'Next line',
  'prev-word': 'Previous word',
  'next-word': 'Next word',
  release: 'Play from here',
  cancel: 'Cancel',
};

const steps: ReadonlyArray<Step> = ['prev-line', 'next-line', 'prev-word', 'next-word'];

/** The page's held seek as its actions read it. */
export interface Offer {
  /** Whether a hold takes now. */
  readonly available: boolean;
  /** How the page holds now, if it does. */
  readonly via: Option.Option<'pointer' | 'steps'>;
  readonly canStep: (step: Step) => boolean;
}

/**
 * The actions offered on the sung words now: `seek` while a hold would
 * take, each step that moves the choice, `release` and `cancel` while a
 * hold this way is open; none while a finger holds.
 */
export const seekActionsOf = (offer: Offer): ReadonlyArray<SeekAction> => {
  if (Option.isNone(offer.via)) return (offer.available && ['seek']) || [];
  if (offer.via.value !== 'steps') return [];
  return [...steps.filter((step) => offer.canStep(step)), 'release', 'cancel'];
};

export const isSeekAction = (name: string): name is SeekAction => Object.hasOwn(actionLabels, name);

/** The keys the focused words take: Enter holds and plays from the choice, the arrows step it, Escape cancels. */
export const SHORTCUTS = 'Enter ArrowUp ArrowDown ArrowLeft ArrowRight Escape';

const stepKeys = new Map<string, Step>([
  ['ArrowUp', 'prev-line'],
  ['ArrowDown', 'next-line'],
  ['ArrowLeft', 'prev-word'],
  ['ArrowRight', 'next-word'],
]);

/**
 * What `key` on the focused words does: Enter takes the hold, or plays from
 * the choice while the keys hold; an arrow steps the choice while they hold.
 * None for any other key, so the page scrolls by its keys as before.
 */
export const keyAction = (
  key: string,
  held: boolean,
): Option.Option<'begin' | 'release' | Step> => {
  if (key === 'Enter') return Option.some((held && 'release') || 'begin');
  if (!held) return Option.none();
  return Option.fromUndefinedOr(stepKeys.get(key));
};

/** The controls a press among the words may land on: a chord's button, a link, a field. */
export const CONTROLS = '[role="button"], a, input, button';

/**
 * Whether a press that lands on `target` lands on the words, not on a
 * control among them (a chord), `closest` finding the nearest ancestor (or
 * the element itself) matching a selector.
 */
export const onWords = (
  target: Option.Option<{ readonly closest: (selector: string) => unknown }>,
): boolean =>
  Option.match(target, {
    onNone: () => true,
    onSome: (one) => Option.isNone(Option.fromNullishOr(one.closest(CONTROLS))),
  });

const FREE = 'Free';

/** The hold as the page draws it: its stage and choice, as a value, so a poll that changes neither draws nothing. */
export const holdKey = (held: HoldState): string => {
  if (held._tag === 'Free') return FREE;
  const word = Option.getOrElse(
    Option.map(
      Option.liftPredicate(held.target, (target) => target._tag === 'Word'),
      (target) => target.word,
    ),
    () => -1,
  );
  return `${held._tag} ${held.target.line} ${word}`;
};
