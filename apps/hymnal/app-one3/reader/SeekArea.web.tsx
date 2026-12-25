/* oxlint-disable effect/noGlobals -- the web's hold adapter: the area's own pointer and key listeners and the hold's host timer, as v2's `src/reader/WordSeek.tsx`. */

/**
 * The held seek's area on the web, over the page's sung words, as v2's
 * (`src/reader/WordSeek.tsx`): one focusable region named `Sung words`
 * with its key shortcuts, which the keys hold (no control is drawn for
 * it): Enter takes the hold, the arrows step the choice a line or a word,
 * Enter plays from it and Escape cancels, each through the same seek. A
 * primary pointer's main button that stays within `SLOP` for `HOLD_MS`
 * on the words takes the hold (`contactAfter` decides each pointer event);
 * a press on a control among the words (a chord's button, a link) never
 * does (`onWords`). From then the pointer is captured, the page's own touch
 * scroll and wheel held back; its lift plays from the choice, and a cancel,
 * a lost capture or Escape cancels.
 */

import { Option } from 'effect';
import { type ReactNode, useCallback, useEffect, useRef } from 'react';

import { Contact, contactAfter, HOLD_MS, PointerEffect, PointerInput } from '~/reader/seek-rules';

import type { WordSeek } from './seek';
import { keyAction, onWords, SHORTCUTS } from './seekRules';

export function SeekArea({
  seek,
  children,
}: {
  readonly seek: WordSeek;
  readonly children: ReactNode;
}) {
  const now = useRef(seek);
  now.current = seek;
  const node = useRef(Option.none<HTMLElement>());
  // oxlint-disable-next-line effect/noNullish -- React sets a ref with null as the node leaves
  const keep = useCallback((view: HTMLElement | null) => {
    node.current = Option.fromNullishOr(view);
  }, []);
  useEffect(() => {
    if (Option.isNone(node.current)) return () => {};
    const area = node.current.value;
    let contact: Contact = Contact.Idle();
    let timer = Option.none<ReturnType<typeof setTimeout>>();
    const disarm = () => {
      Option.map(timer, clearTimeout);
      timer = Option.none();
    };
    const letGo = (id: number) => {
      area.style.touchAction = 'pan-y';
      if (area.hasPointerCapture(id)) area.releasePointerCapture(id);
    };
    const run = (input: PointerInput) => {
      const [next, effect] = contactAfter(contact, input);
      contact = next;
      perform(effect);
    };
    const deadline = (id: number) => () => {
      timer = Option.none();
      const waiting = contact._tag === 'Candidate' && contact.id === id;
      const acquired = waiting && now.current.begin('pointer');
      run(PointerInput.Deadline({ id, acquired }));
    };
    const perform = (effect: PointerEffect) =>
      PointerEffect.$match(effect, {
        Arm: () => {
          if (contact._tag !== 'Candidate') return;
          disarm();
          timer = Option.some(setTimeout(deadline(contact.id), HOLD_MS));
        },
        Disarm: disarm,
        Capture: ({ id }) => {
          area.style.touchAction = 'none';
          area.setPointerCapture(id);
        },
        Drag: ({ dx, dy }) => now.current.drag(dx, dy),
        Release: ({ id }) => {
          now.current.release();
          letGo(id);
        },
        Cancel: ({ id }) => {
          now.current.cancel();
          letGo(id);
        },
        None: () => {},
      });
    const down = (event: Event) => {
      if (!(event instanceof PointerEvent)) return;
      run(
        PointerInput.Down({
          id: event.pointerId,
          primary: event.isPrimary,
          button: event.button,
          x: event.clientX,
          y: event.clientY,
          startable:
            now.current.available() &&
            onWords(
              Option.filter(Option.fromNullishOr(event.target), (one) => one instanceof Element),
            ),
        }),
      );
    };
    const move = (event: Event) => {
      if (event instanceof PointerEvent)
        run(PointerInput.Move({ id: event.pointerId, x: event.clientX, y: event.clientY }));
    };
    const up = (event: Event) => {
      if (event instanceof PointerEvent)
        run(PointerInput.Up({ id: event.pointerId, button: event.button }));
    };
    const lost = (event: Event) => {
      if (event instanceof PointerEvent) run(PointerInput.Lost({ id: event.pointerId }));
    };
    const held = (event: Event) => {
      if (contact._tag === 'Held') event.preventDefault();
    };
    const menu = (event: Event) => {
      if (contact._tag !== 'Idle') event.preventDefault();
    };
    const key = (event: Event) => {
      if (!(event instanceof KeyboardEvent) || event.key !== 'Escape') return;
      if (contact._tag !== 'Idle') run(PointerInput.Escape());
      else if (Option.contains(now.current.via, 'steps')) now.current.cancel();
    };
    const typed = (event: Event) => {
      if (!(event instanceof KeyboardEvent)) return;
      if (event.target !== area || contact._tag !== 'Idle') return;
      const action = keyAction(event.key, Option.contains(now.current.via, 'steps'));
      if (Option.isNone(action)) return;
      event.preventDefault();
      const seek = now.current;
      if (action.value === 'begin') seek.begin('steps');
      else if (action.value === 'release') seek.release();
      else seek.step(action.value);
    };
    area.style.touchAction = 'pan-y';
    area.addEventListener('pointerdown', down);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerup', up);
    area.addEventListener('pointercancel', lost);
    area.addEventListener('lostpointercapture', lost);
    area.addEventListener('touchmove', held, { passive: false });
    area.addEventListener('wheel', held, { passive: false });
    area.addEventListener('contextmenu', menu);
    area.addEventListener('keydown', typed);
    document.addEventListener('keydown', key);
    return () => {
      disarm();
      area.removeEventListener('pointerdown', down);
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerup', up);
      area.removeEventListener('pointercancel', lost);
      area.removeEventListener('lostpointercapture', lost);
      area.removeEventListener('touchmove', held);
      area.removeEventListener('wheel', held);
      area.removeEventListener('contextmenu', menu);
      area.removeEventListener('keydown', typed);
      document.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <div
      ref={keep}
      data-testid="reader-word-seek-area"
      tabIndex={0}
      role="region"
      aria-label="Sung words"
      aria-keyshortcuts={SHORTCUTS}
      style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
    >
      {children}
    </div>
  );
}
