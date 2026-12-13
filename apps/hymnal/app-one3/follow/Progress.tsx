/**
 * A drawn progress bar's accessible element on the web: the drawn box is
 * itself the progress bar, as v2's react-native-web gives it (`role`
 * progressbar, its name, its bounds, its value now and its value's words).
 * iOS's is `Progress.ios.tsx`.
 */

import type { CSSProperties } from 'one/jsx';
import type { ReactNode } from 'react';

export interface ProgressProps {
  readonly label: string;
  readonly now: number;
  readonly max: number;
  readonly text: string;
  readonly testID: string;
  readonly style: CSSProperties;
  readonly children: ReactNode;
}

export function Progress({ label, now, max, text, testID, style, children }: ProgressProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={now}
      aria-valuetext={text}
      data-testid={testID}
      style={style}
    >
      {children}
    </div>
  );
}
