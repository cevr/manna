import { areaStyle, type Look, type Reach } from './touch';

/** A press area's options: the look its control takes while pressed, and how far past the control's edges it is touched. */
export interface PressAreaProps {
  readonly look: Look;
  readonly reach: Reach;
}

/** Off the phone a press is the browser's own click, so the area adds only its reach. */
export function PressArea({ reach }: PressAreaProps) {
  return <span aria-hidden style={areaStyle(reach)} />;
}
