/**
 * The pill a hand scroll shows over a followed hymn page: a press brings the
 * page back to the line the follow stands on and follows again. It is an
 * opaque fill in the button role, as `Open` and the key button are, so it
 * reads over the hymn's words, 44 points tall with 20 points of padding
 * either side. It stands on the find bar's row, `HASH_GAP` over the player's
 * bar as it rises, centred on the screen where the folded find capsule at
 * the row's end leaves room and moved left just as far as it does not. Its
 * title grows with the text size to the player's cap. Only the pill takes a
 * touch.
 */

import { HASH, HASH_GAP, RISE } from '~/player/bar';

import { MOST_SCALE } from '../player/scale';
import { useCappedTextSize } from '../ui/textSize';
import './follow.css';

/** The row's room kept for the find bar's folded capsule, its two buttons, and the gap before it. */
const CAPSULE_ROOM = 2 * HASH + HASH_GAP;

export function ResumeFollow({ onPress }: { readonly onPress: () => void }) {
  const fontSize = useCappedTextSize(15, MOST_SCALE);
  return (
    <div
      data-testid="resume-follow-dock"
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: RISE + HASH_GAP,
        display: 'flex',
        flexDirection: 'row',
        pointerEvents: 'none',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }} />
      <button
        type="button"
        className="resume-follow"
        aria-label="Resume follow"
        onClick={onPress}
        style={{ fontSize, textSizeAdjust: 'none' }}
      >
        Resume follow
      </button>
      <div style={{ flex: 1, minWidth: CAPSULE_ROOM }} />
    </div>
  );
}
