/**
 * `Use global` under the placement dial, as v2's
 * (`src/player/PlacementDial.tsx`): a button named `Use global chord
 * placement` showing `Use global` and, at its right, the global placement
 * (ticked while the hymn follows it), at least 44 points high; it reads
 * pressed while the hymn follows (`aria-pressed`, as react-native-web tells
 * v2's selected state). The iPhone's is `GlobalButton.ios.tsx`.
 */

import { MOST_SCALE } from '../player/scale';
import { useCappedTextSize } from '../ui/textSize';
import './dials.css';

export interface GlobalButtonProps {
  readonly following: boolean;
  readonly global: string;
  readonly onPress: () => void;
}

export function GlobalButton({ following, global, onPress }: GlobalButtonProps) {
  const label = useCappedTextSize(15, MOST_SCALE);
  const value = useCappedTextSize(13, MOST_SCALE);
  return (
    <button
      type="button"
      data-testid="placement-global"
      aria-label="Use global chord placement"
      aria-pressed={following}
      onClick={onPress}
      className="placement-global"
    >
      <span style={{ fontSize: label, textSizeAdjust: 'none', color: 'var(--ink)' }}>
        Use global
      </span>
      <span
        style={{ flexShrink: 1, fontSize: value, textSizeAdjust: 'none', color: 'var(--muted)' }}
      >
        {(following && '✓ ') || ''}
        {global}
      </span>
    </button>
  );
}
