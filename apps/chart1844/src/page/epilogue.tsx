import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createEffect, createSignal, onSettled, untrack } from 'solid-js';

import { leafOf, leavesOf } from './leaves.ts';
import { Cite, Verse } from './reader.tsx';
import { epilogue, pastTheRule } from './tour.ts';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const choose = <A,>(on: boolean, yes: A, no: A): A => [no, yes][Number(on)] ?? no;

/** Keys that turn the epilogue's leaves, and by how many. */
const TURNS = new Map([
  ['PageDown', 1],
  ['ArrowDown', 1],
  ['ArrowRight', 1],
  [' ', 1],
  ['PageUp', -1],
  ['ArrowUp', -1],
  ['ArrowLeft', -1],
]);

interface Press {
  readonly x: number;
  readonly y: number;
  readonly offset: number;
}

/**
 * The words after 1844, set in leaves the margin's size decides: the quotes flow down columns
 * as tall as the margin, a leaf is as many columns as stand side by side, and the wheel, a finger
 * or the keys turn them, the last leaf given to the last and largest sentence.
 */
export const EndMargin = () => {
  let leaves: Option.Option<HTMLOListElement> = Option.none();
  const [leaf, setLeaf] = createSignal(0);
  const [count, setCount] = createSignal(1);
  let offset = 0;
  let pressed: Option.Option<Press> = Option.none();

  const metrics = () =>
    Option.match(leaves, {
      onNone: () => ({ width: 1, height: 1, gap: 0, scroll: 1 }),
      onSome: (el) => ({
        width: el.clientWidth,
        height: el.clientHeight,
        gap: Number.parseFloat(getComputedStyle(el).columnGap) || 0,
        scroll: el.scrollWidth,
      }),
    });

  const limit = () => (untrack(count) - 1) * metrics().height;

  const measure = () => {
    const m = metrics();
    const total = leavesOf(m.scroll, m.width, m.gap);
    setCount(total);
    setLeaf((now) => Math.min(now, total - 1));
    offset = untrack(leaf) * m.height;
  };

  const turnTo = (next: number) => {
    const to = Math.max(0, Math.min(untrack(count) - 1, next));
    setLeaf(to);
    offset = to * metrics().height;
  };

  createEffect(leaf, (shown) => {
    const m = metrics();
    for (const el of Option.toArray(leaves))
      el.scrollTo({
        left: shown * (m.width + m.gap),
        behavior: choose<ScrollBehavior>(reduced(), 'auto', 'smooth'),
      });
  });

  onSettled(() => {
    const watch = new ResizeObserver(measure);
    for (const el of Option.toArray(leaves)) watch.observe(el);
    measure();
    return () => watch.disconnect();
  });

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const m = metrics();
    const scale = [1, 16, m.height][event.deltaMode] ?? 1;
    const along = choose(
      Math.abs(event.deltaY) >= Math.abs(event.deltaX),
      event.deltaY,
      event.deltaX,
    );
    const now = untrack(leaf);
    const moved = Math.max(0, Math.min(limit(), offset + along * scale));
    const next = Math.max(now - 1, Math.min(now + 1, leafOf(moved, m.height, untrack(count))));
    offset = Math.max((next - 0.49) * m.height, Math.min((next + 0.49) * m.height, moved));
    setLeaf(next);
  };

  const onKey = (event: KeyboardEvent) => {
    const ends = new Map([
      ['Home', 0],
      ['End', untrack(count) - 1],
    ]);
    const to = Option.orElse(
      Option.map(Option.fromNullishOr(TURNS.get(event.key)), (by) => untrack(leaf) + by),
      () => Option.fromNullishOr(ends.get(event.key)),
    );
    for (const next of Option.toArray(to)) {
      event.preventDefault();
      event.stopPropagation();
      turnTo(next);
    }
  };

  const onDown = (event: PointerEvent) => {
    pressed = Option.some({ x: event.clientX, y: event.clientY, offset }).pipe(
      Option.filter(() => event.pointerType !== 'mouse'),
    );
  };

  const onMove = (event: PointerEvent) => {
    for (const from of Option.toArray(pressed)) {
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      const m = metrics();
      const drag = choose(
        Math.abs(dy) >= Math.abs(dx),
        -dy,
        (-dx * m.height) / Math.max(1, m.width),
      );
      offset = Math.max(0, Math.min(limit(), from.offset + drag * 2));
    }
  };

  const onUp = () => {
    for (const _from of Option.toArray(pressed))
      turnTo(leafOf(offset, metrics().height, untrack(count)));
    pressed = Option.none();
  };

  return (
    <aside
      class="end-margin"
      aria-label="After 1844"
      tabindex="0"
      onWheel={onWheel}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div class="end-verse">
        <Verse scripture={pastTheRule} />
      </div>
      <ol class="epilogue" ref={(el) => (leaves = Option.some(el))}>
        <For each={epilogue}>
          {(quote, index) => (
            <li
              style={{ '--i': String(index()) }}
              data-finale={choose(index() === epilogue.length - 1, 'yes', 'no')}
            >
              <Cite quote={quote} />
            </li>
          )}
        </For>
      </ol>
      <Show when={count() > 1}>
        <nav class="leaf-pager" aria-label="The leaves after 1844">
          <button
            type="button"
            class="ctl leaf-turn"
            aria-label="Earlier"
            disabled={leaf() === 0}
            onClick={() => turnTo(untrack(leaf) - 1)}
          >
            ‹
          </button>
          <span class="leaf-count" aria-live="polite">
            {leaf() + 1} of {count()}
          </span>
          <button
            type="button"
            class="ctl leaf-turn"
            aria-label="Later"
            disabled={leaf() === count() - 1}
            onClick={() => turnTo(untrack(leaf) + 1)}
          >
            ›
          </button>
        </nav>
      </Show>
    </aside>
  );
};
