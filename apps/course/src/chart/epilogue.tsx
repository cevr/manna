import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createEffect, createMemo, createSignal, onSettled, untrack } from 'solid-js';

import { busyOf, Waiting } from './arriving.tsx';
import { journeyAnnouncement, journeyWords } from './bodies-browser.ts';
import { leafOf, leavesOf } from './leaves.ts';
import { arrivalOf, arrived } from './loader.ts';
import { pastTheRule } from './records.ts';
import { Cite, Verse } from './reader.tsx';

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

/** How far one gesture of the wheel must sweep, in pixels, to turn a leaf. */
const WHEEL_TURN = 40;

/**
 * How long the wheel rests before its next sweep is a new gesture, in milliseconds and in frames
 * drawn: a burst of notches, or a trackpad's glide, turns one leaf, and a page busy drawing (the
 * arrival at 1844) draws few frames in a long pause, so the pause does not end the burst.
 */
const GESTURE_QUIET = 220;
const QUIET_FRAMES = 8;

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
  let swept = 0;
  let turned = false;
  let lastWheel = Number.NEGATIVE_INFINITY;
  let gesture = false;
  let quietFrames = 0;
  let quietWatch = 0;
  const [resting, setResting] = createSignal(true);
  let pressed: Option.Option<Press> = Option.none();

  const registry = useRegistry();
  const words = useAtomValue(() => journeyWords);
  const said = useAtomValue(() => journeyAnnouncement);
  const arrival = createMemo(() => arrivalOf(words(), (all) => Option.some(all.epilogue)));
  const quotes = () => Option.getOrElse(arrived(arrival()), () => []);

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

  createEffect(quotes, () => measure());

  onSettled(() => {
    const watch = new ResizeObserver(measure);
    for (const el of Option.toArray(leaves)) watch.observe(el);
    measure();
    return () => {
      watch.disconnect();
      cancelAnimationFrame(quietWatch);
    };
  });

  const rest = (now: number) => {
    quietFrames += 1;
    if (quietFrames >= QUIET_FRAMES && now - lastWheel > GESTURE_QUIET) {
      gesture = false;
      quietWatch = 0;
      setResting(true);
      return;
    }
    quietWatch = requestAnimationFrame(rest);
  };

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const scale = [1, 16, metrics().height][event.deltaMode] ?? 1;
    const along = choose(
      Math.abs(event.deltaY) >= Math.abs(event.deltaX),
      event.deltaY,
      event.deltaX,
    );
    const fresh = !gesture;
    gesture = true;
    quietFrames = 0;
    lastWheel = event.timeStamp;
    setResting(false);
    if (quietWatch === 0) quietWatch = requestAnimationFrame(rest);
    swept = choose(fresh, 0, swept);
    turned = turned && !fresh;
    if (turned) return;
    swept += along * scale;
    if (Math.abs(swept) < WHEEL_TURN) return;
    turned = true;
    turnTo(untrack(leaf) + Math.sign(swept));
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
      data-awaits
      aria-busy={busyOf(arrival())}
      data-wheel-rest={choose(resting(), 'yes', 'no')}
      onWheel={onWheel}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <p class="sources-status" role="status">
        {said()}
      </p>
      <div class="end-verse">
        <Verse scripture={pastTheRule} />
      </div>
      <Show when={arrival()._tag !== 'loaded'}>
        <Waiting
          what="the words after 1844"
          arrival={arrival()}
          again={() => registry.refresh(journeyWords)}
        />
      </Show>
      <ol class="epilogue" ref={(el) => (leaves = Option.some(el))}>
        <For each={quotes()}>
          {(quote, index) => (
            <li
              style={{ '--i': String(index()) }}
              data-finale={choose(index() === quotes().length - 1, 'yes', 'no')}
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
