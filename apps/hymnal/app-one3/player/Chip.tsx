/**
 * The player's chip, as v2's (`src/player/Chip.tsx`): a pill 32 points high,
 * its width following its words and never under 44, with a hit area of 44
 * (6 points of slop above and below). A `mark` drawn before the word sits in
 * a row with it. A button named `label`, with its hint; a chip given
 * `checked` says whether it is checked and stands on the chosen fill. Its
 * 13-point word grows with the system's text size to v2's cap of 1.3. The
 * iPhone's is `Chip.ios.tsx`.
 */

import type { ReactNode } from 'react';

import { useCappedTextSize } from '../ui/textSize';
import { MOST_SCALE } from './scale';
import './player.css';
import { checkable } from './checkable';
import { pick } from './pick';

/** A chip's name, hint, look and press. */
export interface ChipProps {
  readonly testID: string;
  readonly label: string;
  readonly hint: string;
  readonly mark?: ReactNode;
  readonly checked?: boolean;
  readonly onPress: () => void;
  readonly children: ReactNode;
}

export function Chip({ testID, label, hint, mark, checked, onPress, children }: ChipProps) {
  const fontSize = useCappedTextSize(13, MOST_SCALE);
  return (
    <button
      type="button"
      data-testid={testID}
      aria-label={label}
      {...checkable(checked)}
      aria-description={hint}
      onClick={onPress}
      className={pick(checked === true, 'chip chip-chosen', 'chip')}
    >
      {mark}
      <span className="chip-word" style={{ fontSize, textSizeAdjust: 'none' }}>
        {children}
      </span>
    </button>
  );
}
