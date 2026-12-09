/**
 * The key button's VoiceOver actions, pure: the wheel's items, in the
 * wheel's order, while a hold offers the wheel (the Tuner only with the
 * ear), then the chords switch. No view, so the v2 app (`KeyButton.tsx`)
 * and the One 3 app share them.
 */

import type { Item } from './wheel';

/** The wheel's items VoiceOver reaches as the key button's actions, in the wheel's order. */
export const ACTIONS: ReadonlyArray<{ readonly name: Item; readonly label: string }> = [
  { name: 'tuner', label: 'Open tuner' },
  { name: 'keyDown', label: 'Key down' },
  { name: 'keyUp', label: 'Key up' },
  { name: 'reset', label: 'Reset key' },
];

/** The key button's actions: the wheel's items while a hold offers the wheel (the Tuner with the ear), and the chords switch. */
export const actionsOf = (
  offered: boolean,
  ear: boolean,
  chords: boolean,
): ReadonlyArray<{ readonly name: Item; readonly label: string }> => [
  ...ACTIONS.filter(({ name }) => offered && (name !== 'tuner' || ear)),
  { name: 'chords', label: (chords && 'Turn chords off') || 'Turn chords on' },
];
