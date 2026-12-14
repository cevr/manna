import type { CSSProperties } from 'one/jsx';

/** A press area's options: `held` opens a press of any length, `onDown` hears the finger land. */
export interface PressAreaProps {
  readonly held?: boolean;
  readonly onDown?: () => void;
}

/** A press area covers its control, which `pressable` makes its containing block; drawn last, it is what a touch on the control lands on. */
export const pressArea: CSSProperties = {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

/** A control's style for the press area laid over it. */
export const pressable: CSSProperties = { position: 'relative' };
