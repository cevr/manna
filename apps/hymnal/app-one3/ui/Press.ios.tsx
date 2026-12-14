import { Gestures, useGesture } from 'one/gestures';
import { useCallback, useMemo, useRef } from 'react';

import { pressArea, type PressAreaProps } from './pressArea';

/** How far a finger may move, in points, and its press still open what it is on: UIKit's tap allows 10 (`allowableMovement`), and v2's Pressable held its press until the scroll took the touch, about as far. */
export const PRESS_MOVE = 10;

/** The longest press a held press (`held`) still opens on its lift: a finger held as long as it likes. */
const HELD_MS = 600_000;

/** The press areas laid now, whose touches' clicks from One's own tap are dropped. */
const areas = new WeakSet<EventTarget>();

/**
 * The phone's press for a control inside a scroll view, laid over the
 * control (`pressArea`; the control is `pressable`): One's tap for an
 * `onClick` fails once the finger moves past the scroll's touch slop, a
 * point or two, so a press that drifts as a real finger does opened
 * nothing. This tap allows UIKit's move (`PRESS_MOVE`) and, ending, clicks
 * the control as VoiceOver's activation does; the click One's own tap sends
 * for a touch on the area is dropped on its way through the control, so a
 * plain tap opens once. A drag past the move fails the tap, and the scroll
 * scrolls. The area takes no click listener of its own: One gives a node
 * with one its own tap, which wins over the area's. `held` opens a press
 * of any length; `onDown` hears the finger land.
 */
export function PressArea({ held = false, onDown }: PressAreaProps) {
  const down = useRef(onDown);
  down.current = onDown;
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const area = useRef<HTMLElement | null>(null);
  const attach = useGesture(
    useMemo(
      () =>
        Gestures.tap({
          maxDist: PRESS_MOVE,
          ...(held && { maxDurationMs: HELD_MS }),
          onBegin: () => down.current?.(),
          onEnd: (_event, success) => {
            if (success) area.current?.click();
          },
        }),
      [held],
    ),
  );
  const ref = useCallback(
    // oxlint-disable-next-line effect/noNullish -- React sets a ref with null as the node leaves
    (element: HTMLElement | null) => {
      area.current = element;
      if (!element) return attach(element);
      areas.add(element);
      const control = element.parentElement;
      control?.addEventListener('click', dropTouchClick, true);
      const detach = attach(element);
      return () => {
        control?.removeEventListener('click', dropTouchClick, true);
        detach?.();
      };
    },
    [attach],
  );
  return <div ref={ref} style={pressArea} />;
}

/** Drops the click One's own tap sends for a touch on a press area (`pointerType` `touch`): the area's tap clicks instead, with no pointer, as VoiceOver does. */
const dropTouchClick = (event: Event) => {
  const { target } = event;
  if (!target || !areas.has(target)) return;
  if (!('pointerType' in event) || event.pointerType !== 'touch') return;
  event.preventDefault();
  event.stopPropagation();
};
