import type { PressAreaProps } from './pressArea';

/** The web's press is the browser's own click, which a drifting finger keeps, so it lays nothing over the control; content given as `children` is laid out as `style` says (`Press.ios.tsx` is the phone's). */
export function PressArea({ children, style }: PressAreaProps) {
  return (children && <span style={{ display: 'block', ...style }}>{children}</span>) || <></>;
}
