import { Gestures, useGesture } from 'one/gestures';
import { useCallback, useMemo, useRef } from 'react';

import { pressArea, type PressAreaProps } from './pressArea';

/** How far a finger may move, in points, and its press still open what it is on: UIKit's tap allows 10 (`allowableMovement`), and v2's Pressable held its press until the scroll took the touch, about as far. */
export const PRESS_MOVE = 10;

/** The longest press that still opens on its lift: a finger held as long as it likes, as v2's Pressable opens on the lift of a press of any length. */
const HELD_MS = 600_000;

/** The press areas laid now, whose touches' clicks from One's own tap are dropped. */
const areas = new WeakSet<EventTarget>();

/** A pressed look, as the control's `:active` rule draws it on the web: the `soft` fill, or faded to 0.6. */
const LOOKS = {
  soft: { property: 'background-color', value: 'var(--soft)' },
  fade: { property: 'opacity', value: '0.6' },
} as const;

/**
 * The phone's press for a control inside a scroll view: laid over the
 * control (`pressArea`; the control is `pressable`), or, given `children`,
 * the control's content itself in flow (`style`), for a control One reads
 * by its container only while it is not positioned (a tab, whose tab role
 * holds inside its tablist; a positioned tab leaves it). One's tap for an
 * `onClick` fails once the finger moves past the scroll's touch slop, a
 * point or two, so a press that drifts as a real finger does opened
 * nothing. This tap allows UIKit's move (`PRESS_MOVE`) and, on the lift of
 * a press of any length (v2's Pressable; One's own tap gives up after
 * about half a second), clicks the control as VoiceOver's activation does;
 * the click One's own tap sends for a touch on the area is dropped on its
 * way through the control, so a plain tap opens once. A drag past the move
 * fails the tap, and the scroll scrolls. The area takes no click listener
 * of its own: One gives a node with one its own tap, which wins over the
 * area's. It is hidden from VoiceOver, so the control reads as it does
 * bare. From the finger's landing until the press ends or the scroll takes
 * the touch the control shows its pressed `look`, as `:active` draws it on
 * the web (One's iOS host draws no `:active`). `onDown` hears the finger
 * land.
 */
export function PressArea({ onDown, look = 'soft', children, style }: PressAreaProps) {
  const down = useRef(onDown);
  down.current = onDown;
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const area = useRef<HTMLElement | null>(null);
  const was = useRef('');
  const control = useCallback(() => area.current?.parentElement, []);
  const attach = useGesture(
    useMemo(
      () =>
        Gestures.tap({
          maxDist: PRESS_MOVE,
          maxDurationMs: HELD_MS,
          onBegin: () => {
            const shown = control();
            was.current =
              (look !== 'none' && shown?.style.getPropertyValue(LOOKS[look].property)) || '';
            if (look !== 'none') shown?.style.setProperty(LOOKS[look].property, LOOKS[look].value);
            down.current?.();
          },
          onEnd: (_event, success) => {
            if (success) control()?.click();
          },
          onFinalize: () => {
            if (look !== 'none') control()?.style.setProperty(LOOKS[look].property, was.current);
          },
        }),
      [control, look],
    ),
  );
  const ref = useCallback(
    // oxlint-disable-next-line effect/noNullish -- React sets a ref with null as the node leaves
    (element: HTMLElement | null) => {
      area.current = element;
      if (!element) return attach(element);
      areas.add(element);
      const inside = element.parentElement;
      if (inside) inside.addEventListener('click', dropTouchClick, true);
      const detach = attach(element);
      return () => {
        if (inside) inside.removeEventListener('click', dropTouchClick, true);
        detach?.();
      };
    },
    [attach],
  );
  return (
    <div ref={ref} aria-hidden style={(children && style) || pressArea}>
      {children}
    </div>
  );
}

/** Drops the click One's own tap sends for a touch on a press area (`pointerType` `touch`): the area's tap clicks instead, with no pointer, as VoiceOver does. */
const dropTouchClick = (event: Event) => {
  const { target } = event;
  if (!target || !areas.has(target)) return;
  if (!('pointerType' in event) || event.pointerType !== 'touch') return;
  event.preventDefault();
  event.stopPropagation();
};
