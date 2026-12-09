/**
 * The bar's key button, at its left end, for the page's hymn: v2's frame
 * (`src/player/KeyButton.tsx`), a pill 44 points high round the guitar's
 * head, outlined and dim while chords are off, lit while they are on. It
 * presses in under a finger as a mechanical switch does: it shrinks steadily
 * to `PRESSED_IN` of its size over the hold's 350 ms, and lets go over 200 ms
 * on the strong ease-out (`LET_GO`), Reduce Motion or not.
 *
 * What a tap and a hold do (the dials, the KEY wheel, chords on and off),
 * its hint, its spoken key and its actions are the dials' (one3-hy-dials):
 * they come in through `onTap`, `value` and `face`.
 */

import { useValue, Values } from 'one/values';
import type { ReactNode } from 'react';

import { GuitarHead } from './GuitarHead';
import { pick } from './pick';

/** How far the button shrinks under a finger, and over how long: the hold's 350 ms. */
export const PRESSED_IN = 0.9;
export const PRESS_MS = 350;

/** The let-go: 200 ms on the strong ease-out. */
export const LET_GO = { duration: 200, easing: [0.23, 1, 0.32, 1] as const };

export function KeyButton({
  chords,
  value,
  expanded,
  face,
  onTap,
}: {
  readonly chords: boolean;
  readonly value: string;
  readonly expanded: boolean;
  readonly face?: ReactNode;
  readonly onTap: () => void;
}) {
  const scale = useValue(1);
  const pressIn = () => void scale.setSource(Values.timing(PRESSED_IN, { duration: PRESS_MS }));
  const letGo = () => void scale.setSource(Values.timing(1, LET_GO));
  return (
    <button
      type="button"
      aria-label="Key"
      aria-valuetext={value}
      aria-expanded={expanded}
      data-testid="key-button"
      onPointerDown={pressIn}
      onPointerUp={letGo}
      onPointerCancel={letGo}
      onPointerLeave={letGo}
      onClick={onTap}
      className="key-button"
    >
      <div
        data-testid="key-face"
        motion={{ scale }}
        className={pick(chords, 'key-face key-lit', 'key-face key-off')}
      >
        <div style={{ opacity: pick(chords, 1, 0.5) }}>
          <GuitarHead on={chords} />
        </div>
        {face}
      </div>
    </button>
  );
}
