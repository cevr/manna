/**
 * The bar's key button, at its left end, for the page's hymn: v2's frame
 * (`src/player/KeyButton.tsx`), a pill 44 points high round the guitar's
 * head, outlined and dim while chords are off, lit while they are on. It
 * presses in under a finger as a mechanical switch does: it shrinks steadily
 * to `PRESSED_IN` of its size over the hold's 350 ms, and lets go over 200 ms
 * on the strong ease-out (`LET_GO`), Reduce Motion or not.
 *
 * What a tap and a hold do (the dials, the KEY wheel, chords on and off),
 * its hint, its spoken key and its actions are the dials' (one3-hy-dials,
 * `app-one3/dials/KeyControl.tsx`): they come in through `onTap`, `value`,
 * `hint`, `face`, `hold` (the hold's gesture on the button), `ringed` (the
 * ring it draws as the open wheel's hub) and `press` (its scale and whether
 * a hold sprang it out, so the release does not let it go again).
 */

import { useValue, type Value, Values } from 'one/values';
import type { useGesture } from 'one/gestures';
import { type ReactNode, useRef } from 'react';

import { GuitarHead } from './GuitarHead';
import { pick } from './pick';

/** How far the button shrinks under a finger, and over how long: the hold's 350 ms. */
export const PRESSED_IN = 0.9;
export const PRESS_MS = 350;

/** The let-go: 200 ms on the strong ease-out. */
export const LET_GO = { duration: 200, easing: [0.23, 1, 0.32, 1] as const };

/** The button's scale and whether a hold has sprung it out since the finger came down. */
export interface Press {
  readonly scale: Value<number>;
  readonly held: { current: boolean };
}

/** The ring's width and the gap of the page between it and the button, in points. */
const RING = 2;
const RING_GAP = 3;

export function KeyButton({
  chords,
  value,
  expanded,
  hint,
  face,
  hold,
  ringed = false,
  press,
  onTap,
}: {
  readonly chords: boolean;
  readonly value: string;
  readonly expanded: boolean;
  readonly hint?: string;
  readonly face?: ReactNode;
  readonly hold?: ReturnType<typeof useGesture>;
  readonly ringed?: boolean;
  readonly press?: Press;
  readonly onTap: () => void;
}) {
  const own = useValue(1);
  const ownHeld = useRef(false);
  const scale = press?.scale ?? own;
  const held = press?.held ?? ownHeld;
  const pressIn = () => {
    held.current = false;
    void scale.setSource(Values.timing(PRESSED_IN, { duration: PRESS_MS }));
  };
  const letGo = () => {
    if (held.current) return;
    void scale.setSource(Values.timing(1, LET_GO));
  };
  return (
    <button
      ref={hold}
      type="button"
      aria-label="Key"
      aria-valuetext={value}
      aria-expanded={expanded}
      aria-description={hint}
      data-testid="key-button"
      onPointerDown={pressIn}
      onPointerUp={letGo}
      onPointerCancel={letGo}
      onPointerLeave={letGo}
      onClick={() => {
        if (!held.current) onTap();
      }}
      className="key-button"
    >
      <div
        data-testid="key-face"
        motion={{ scale }}
        className={pick(chords, 'key-face key-lit', 'key-face key-off')}
      >
        {ringed && <Ring />}
        <div style={{ opacity: pick(chords, 1, 0.5) }}>
          <GuitarHead on={chords} />
        </div>
        {face}
      </div>
    </button>
  );
}

/** The ring round the button while it is the open wheel's hub: `RING` points in the button's role outside a `RING_GAP`-point gap of the page. */
function Ring() {
  return (
    <div
      data-testid="key-ring"
      aria-hidden
      style={{
        position: 'absolute',
        top: -RING - RING_GAP,
        bottom: -RING - RING_GAP,
        left: -RING - RING_GAP,
        right: -RING - RING_GAP,
        boxSizing: 'border-box',
        borderRadius: 22 + RING + RING_GAP,
        borderWidth: RING,
        borderStyle: 'solid',
        borderColor: 'var(--button)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          boxSizing: 'border-box',
          borderRadius: 22 + RING_GAP,
          borderWidth: RING_GAP,
          borderStyle: 'solid',
          borderColor: 'var(--ground)',
        }}
      />
    </div>
  );
}
