/**
 * A drawn progress bar's accessible element on iOS, as v2's
 * `role="progressbar"` with its value: One 3 makes no DOM role a progress
 * element for VoiceOver, so SwiftUI's `ProgressView` lies over the drawn
 * box, all but transparent and taking no touch, named and valued as the
 * bar (its value read as the bar's words, through SwiftUI's accessibility
 * label and value, the view's own label being drawn text). The marks inside are
 * plain boxes, which VoiceOver does not read.
 */

import { iOS } from 'one/ios';

import type { ProgressProps } from './Progress';

export type { ProgressProps } from './Progress';

export function Progress({ label, now, max, text, testID, style, children }: ProgressProps) {
  return (
    <div data-testid={testID} style={style}>
      {children}
      <iOS.ProgressView
        value={Math.min(Math.max(now, 0), max)}
        total={Math.max(max, 1)}
        swiftStyle={{ accessibilityLabelWithText: label, accessibilityValueWithText: text }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.02,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
