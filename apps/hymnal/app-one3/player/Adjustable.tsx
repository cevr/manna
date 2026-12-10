/**
 * A drawn bar's adjustable element. On the web the drawn bar is itself the
 * slider (its role and value), so this adds nothing; iOS's is
 * `Adjustable.ios.tsx`.
 */

export interface AdjustableProps {
  readonly label: string;
  readonly said: string;
  readonly value: number;
  readonly max: number;
  readonly still: boolean;
  /** Steps the bar a nudge up (1) or down (-1), as VoiceOver's increment and decrement. */
  readonly onNudge: (way: 1 | -1) => void;
}

export function Adjustable(_: AdjustableProps) {
  return <></>;
}
