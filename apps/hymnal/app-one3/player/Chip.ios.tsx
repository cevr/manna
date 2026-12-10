/**
 * The player's chip on the iPhone, as v2's (`src/player/Chip.tsx`): the
 * button is 44 points high round the drawn pill, 32 high, its width following
 * its words and never under 44, so the hit area is 44 (6 points of slop above
 * and below). A `mark` drawn before the word sits in a row with it. A button
 * named `label`, with its hint; a chip given `checked` says whether it is
 * checked and stands on the chosen fill. Its 13-point word grows with the
 * system's text size to v2's cap of 1.3. What it draws is hidden from
 * assistive technology: the button's name says it.
 */

import { useCappedTextSize } from '../ui/textSize';
import { MOST_SCALE } from './scale';
import './player.css';
import type { ChipProps } from './Chip';
import { checkable } from './checkable';
import { pick } from './pick';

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
      className="chip-hit"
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
