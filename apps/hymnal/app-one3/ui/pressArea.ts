import type { CSSProperties } from 'one/jsx';
import type { ReactNode } from 'react';

/** A press area's options: `onDown` hears the finger land; `look` is the control's pressed look (`soft` by default, as most rows' `:active`; `fade` for one that fades; `none`); `children` makes the area the control's content in flow, laid out by `style`, not a positioned layer over it. */
export interface PressAreaProps {
  readonly look?: 'soft' | 'fade' | 'none';
  readonly children?: ReactNode;
  readonly style?: CSSProperties;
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
