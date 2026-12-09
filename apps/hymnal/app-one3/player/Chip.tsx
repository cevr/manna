/**
 * The player's chip, as v2's (`src/player/Chip.tsx`): a pill 32 points
 * high, its width following its words and never under 44, with a hit area
 * of 44 (6 points of slop above and below: the button is 44 high round the
 * drawn pill). A `mark` drawn before the word sits in a row with it. A
 * button named `label`, with its hint; a chip given `checked` says whether
 * it is checked and stands on the chosen fill. Its 13-point word grows with
 * the system's text size to v2's cap of 1.3. What it draws is hidden from
 * assistive technology: the button's name says it.
 */

import type { ReactNode } from 'react';

import { useCappedTextSize } from '../ui/textSize';
import { MOST_SCALE } from './scale';
import './player.css';
import { checkable } from './checkable';
import { pick } from './pick';

export function Chip({
  testID,
  label,
  hint,
  mark,
  checked,
  onPress,
  children,
}: {
  readonly testID: string;
  readonly label: string;
  readonly hint: string;
  readonly mark?: ReactNode;
  readonly checked?: boolean;
  readonly onPress: () => void;
  readonly children: ReactNode;
}) {
  const fontSize = useCappedTextSize(13, MOST_SCALE);
  return (
    <button
      type="button"
      data-testid={testID}
      aria-label={label}
      {...checkable(checked)}
      aria-description={hint}
      onClick={onPress}
      className="chip"
    >
      <span
        aria-hidden
        data-testid={`${testID}-pill`}
        className={pick(checked === true, 'chip-pill chip-chosen', 'chip-pill')}
      >
        {mark}
        <span className="chip-word" style={{ fontSize, textSizeAdjust: 'none' }}>
          {children}
        </span>
      </span>
    </button>
  );
}
