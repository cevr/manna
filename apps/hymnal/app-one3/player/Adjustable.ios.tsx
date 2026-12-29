/**
 * A drawn bar's adjustable element on iOS, as v2's `accessibilityRole="adjustable"`
 * with its increment and decrement actions: One 3 makes only a range input an
 * adjustable element (a UISlider), so one lies over the drawn bar, all but
 * transparent (at 0.005 no tint of its track shows) and taking no touch, named and valued as the bar. VoiceOver's
 * increment or decrement moves it, and the move is read as one nudge up or
 * down (`onNudge`); the input keeps the bar's place. A double tap on it does
 * nothing, and while the bar is still it is disabled.
 */

import type { AdjustableProps } from './Adjustable';
import { pick } from './pick';

export type { AdjustableProps } from './Adjustable';

export function Adjustable({ label, said, value, max, still, onNudge }: AdjustableProps) {
  const at = Math.floor(value);
  return (
    <input
      type="range"
      aria-label={label}
      aria-valuetext={said}
      min={0}
      max={Math.max(max, 1)}
      step={1}
      value={at}
      disabled={still}
      onChange={(event) => {
        const to = Number(event.currentTarget.value);
        if (to !== at) onNudge(pick<1 | -1>(to > at, 1, -1));
      }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 0,
        opacity: 0.005,
        pointerEvents: 'none',
      }}
    />
  );
}
