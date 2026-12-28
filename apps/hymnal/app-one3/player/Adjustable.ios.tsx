/**
 * A drawn bar's adjustable element on iOS, as v2's `accessibilityRole="adjustable"`
 * with its increment and decrement actions: One 3 gives a host view neither, so
 * SwiftUI's slider lies over the drawn bar, all but transparent (at 0.005 no
 * tint of its track shows) and taking no touch, named and valued as the bar. It
 * is SwiftUI's and no range input, since One 3.23 clears the track of a range
 * input's UISlider, which then stands at 0 whatever its value, and a step up
 * reads as a step down. The slider rests at the middle of its range whatever
 * the bar's place, which `said` tells; VoiceOver's increment or decrement moves
 * it off the middle, and the move is read as one nudge up or down (`onNudge`).
 * A double tap on it does nothing, and while the bar is still it is disabled.
 */

import { iOS } from 'one/ios';

import type { AdjustableProps } from './Adjustable';
import { pick } from './pick';

export type { AdjustableProps } from './Adjustable';

/** The slider's range, one step each side of where it rests. */
const RANGE = [0, 2] as const;
const MIDDLE = 1;

export function Adjustable({ label, said, still, onNudge }: AdjustableProps) {
  return (
    <iOS.Slider
      value={MIDDLE}
      in={RANGE}
      step={1}
      onValueChange={(to) => {
        if (to !== MIDDLE) onNudge(pick<1 | -1>(to > MIDDLE, 1, -1));
      }}
      swiftStyle={{
        accessibilityLabelWithText: label,
        accessibilityValueWithText: said,
        disabled: still,
      }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.005,
        pointerEvents: 'none',
      }}
    />
  );
}
