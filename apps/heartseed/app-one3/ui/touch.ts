/**
 * A control's press, as numbers and styles: how it looks while a finger is
 * on it, how it stands while it takes no press, how tall it is and how far
 * past its edge it is touched. `Press.tsx` draws by them.
 */

import type { CSSProperties } from 'one/jsx';

import { role } from './tokens';

/** How far a finger may move, in points, and its press still count: UIKit's own tap allows 10 (`allowableMovement`), and v2's Pressable about as far. */
export const PRESS_MOVE = 10;

/** Each pressed look, as the one property it changes: `dim` for pills, buttons and text controls; `shrink` for the big round button; `hearing` for a list's head, a plant and a single verse; `card` for a list page's verse and Remove this list. */
export const LOOKS = {
  dim: { property: 'opacity', value: '0.8' },
  shrink: { property: 'transform', value: 'scale(0.97)' },
  hearing: { property: 'background-color', value: role('hearing') },
  card: { property: 'background-color', value: role('card') },
} as const;

export type Look = keyof typeof LOOKS;

/** Whether a control takes a press: `open`, `disabled` (drawn so), or `held` while something is pending, with nothing drawn of it. */
export type Taking = 'open' | 'disabled' | 'held';

/** How a control stands by whether it takes a press: a disabled one at 0.6, a held one as an open one. */
export const standing = (taking: Taking): CSSProperties => {
  if (taking === 'disabled') return { opacity: 0.6 };
  return {};
};

/** The least heights of controls, in points: any (`control`), the Today card's and the welcome's buttons and home's end rows (`tall`), a list page's verse, a shelf's head and the chooser's Plant (`row`), and the big round button. */
export const HEIGHTS = { control: 44, tall: 52, row: 56, big: 132 } as const;

/** How far past its edges, in points, a control is touched: none, a word's `peek`, and `text` for Done, Settings' text buttons, a missed word, and the ways back of About, Licences and the chooser. */
export const REACH = { none: 0, peek: 4, text: 10 } as const;

export type Reach = keyof typeof REACH;

/** A press area's place over its control: its edges, `reach` past them on each side. */
export const areaStyle = (reach: Reach): CSSProperties => ({
  position: 'absolute',
  top: -REACH[reach],
  right: -REACH[reach],
  bottom: -REACH[reach],
  left: -REACH[reach],
});
