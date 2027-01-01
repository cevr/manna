import { Gestures, useGesture } from 'one/gestures';
import { useCallback, useMemo, useRef } from 'react';

import { areaStyle, type Look, LOOKS, PRESS_MOVE, type Reach } from './touch';

/** The longest press that still counts on its lift: a finger held as long as it likes, as v2's Pressable takes it. */
const HELD_MS = 600_000;

/** The press areas laid now, whose touches' clicks from One's own tap are dropped. */
const areas = new WeakSet<EventTarget>();

/** Drops the click One's own tap sends for a touch on a press area: the area's tap clicks instead, with no pointer, as VoiceOver does. */
const dropTouchClick = (event: Event) => {
  const { target } = event;
  if (!target || !areas.has(target)) return;
  if (!('pointerType' in event) || event.pointerType !== 'touch') return;
  event.preventDefault();
  event.stopPropagation();
};

/**
 * The phone's press, laid over its control. One's tap for an `onClick` fails
 * once the finger moves a point or two, so a press that drifts as a real
 * finger does would do nothing; this tap allows UIKit's move
 * (`PRESS_MOVE`) and, on the lift of a press of any length, clicks the
 * control as VoiceOver's activation does. A drag past the move fails the tap
 * and the scroll scrolls. From the finger's landing until the press ends or
 * the scroll takes the touch the control shows its pressed `look`, which
 * One's iOS host draws for no `:active`. The area is hidden from VoiceOver,
 * so the control reads as it does bare.
 */
export function PressArea({ look, reach }: { readonly look: Look; readonly reach: Reach }) {
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const area = useRef<HTMLElement | null>(null);
  const was = useRef('');
  const control = useCallback(() => area.current?.parentElement, []);
  const attach = useGesture(
    useMemo(() => {
      const { property, value } = LOOKS[look];
      return Gestures.tap({
        maxDist: PRESS_MOVE,
        maxDurationMs: HELD_MS,
        onBegin: () => {
          const shown = control();
          was.current = shown?.style.getPropertyValue(property) || '';
          shown?.style.setProperty(property, value);
        },
        onEnd: (_event, success) => {
          if (success) control()?.click();
        },
        onFinalize: () => {
          control()?.style.setProperty(property, was.current);
        },
      });
    }, [control, look]),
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
  return <div ref={ref} aria-hidden style={areaStyle(reach)} />;
}
