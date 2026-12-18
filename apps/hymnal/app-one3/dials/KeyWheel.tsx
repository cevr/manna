/**
 * The key button's wheel on One 3, as v2's (`src/player/KeyWheel.tsx`):
 * drawn while a hold keeps it open (`~/player/wheel`) and on through its
 * exit. Its items are pills on the Arc, up and to the right of the key
 * button, which is the wheel's centre. The page over the bar dims (the
 * `shadow` role at `BACKDROP.opacity`), and the bar's other controls fade
 * with it (`dim`, which the bar reads). The item under the finger lifts: it
 * draws on the button's fill under its ink, grows to `LIFT` on a deeper
 * shadow, and a dotted ray in the button's role runs to it from the key
 * button's centre; the others draw on the panel under the ink, in its edge.
 *
 * The motion is `wheelmotion.ts`'s, read off one clock (`poseOn`, shared
 * with v2): the items spring out along their rays as the wheel opens and at
 * a release or a cancel go back in from where they stood, the picked one
 * last (each exit `EXIT.duration` ms, `EXIT.stagger` ms apart); with Reduce
 * Motion they stand at their slots and fade. The wheel takes no touch (the
 * key button's own gesture keeps the finger) and is hidden from assistive
 * technology, which reaches each item by the key button's actions.
 */

import { Option } from 'effect';
import { useDerive, useDeriveFields, type Value, useValue, Values } from 'one/values';
import { useEffect } from 'react';

import { type Item, ITEM, LIFT, type Point, slotOf, WORDS } from '~/player/wheel';
import { poseOn, type WheelDrawn } from '~/player/wheeldrawn';
import { backdropAt, enterEnd, exitEnd } from '~/player/wheelmotion';

import { pick } from '../player/pick';
import { TunerMark } from '../tuner/TunerMark';
import { useCappedTextSize } from '../ui/textSize';

/** How far a word may grow with the reader's text size and stay on one line in its pill. */
export const MOST_WORD_SCALE = 1.15;

/** A linear run of the clock over `duration` ms: the poses carry the easing. */
const run = (duration: number) => ({ duration, easing: [0, 0, 1, 1] as const });

/** The ray's thickness, in points, and how strongly it is seen: the button's role at 45 %. */
const RAY = 2;
const RAY_SEEN = 0.45;

/** The backdrop's height over the bar: past any screen's. */
const OVER = 4000;

/**
 * The wheel `drawn`, its origin `at` in the view it lies in (the bar, whose
 * top is the backdrop's foot). It drives `dim` with the backdrop's opacity
 * for the bar's controls to fade by, and calls `onClosed` once its exit has
 * run.
 */
export function KeyWheel({
  drawn,
  at,
  dim,
  reduced,
  onClosed,
}: {
  readonly drawn: WheelDrawn;
  readonly at: Point;
  readonly dim: Value<number>;
  /** Whether Reduce Motion is on, as the bar read it before the wheel opened. */
  readonly reduced: boolean;
  readonly onClosed: () => void;
}) {
  const { items, over } = drawn.shown;
  const picked = Option.getOrNull(drawn.picked);
  const lit = pick(drawn.closing, drawn.picked, over);
  const clock = useValue(0);
  const released = useValue(-1);
  const shade = useDerive(() => {
    if (released.get() < 0) return backdropAt('enter', clock.get(), reduced);
    return backdropAt('exit', clock.get() - released.get(), reduced);
  }, [clock, released, reduced]);
  useEffect(() => {
    const end = enterEnd(items, reduced);
    void clock.setSource(Values.timing(end, run(end)));
    void dim.setSource(shade);
    return () => {
      dim.set(0);
    };
  }, []);
  useEffect(() => {
    if (!drawn.closing) return;
    const from = clock.get();
    const end = exitEnd(items, reduced);
    released.set(from);
    void clock.setSource(Values.timing(from + end, run(end))).then((finished) => {
      if (finished) onClosed();
    });
  }, [drawn.closing]);
  return (
    <div
      data-testid="key-wheel"
      aria-hidden
      style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, pointerEvents: 'none' }}
    >
      <div
        data-testid="key-wheel-backdrop"
        motion={{ opacity: dim }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: -OVER,
          height: OVER,
          backgroundColor: 'var(--shadow)',
          opacity: 0,
        }}
      />
      {Option.match(lit, {
        onNone: () => <></>,
        onSome: (item) => (
          <Ray
            key={`ray-${item}`}
            item={item}
            items={items}
            at={at}
            clock={clock}
            released={released}
            reduced={reduced}
            picked={picked}
          />
        ),
      })}
      {items.map((item) => (
        <Place
          key={item}
          item={item}
          items={items}
          at={at}
          clock={clock}
          released={released}
          reduced={reduced}
          picked={picked}
          lit={Option.contains(lit, item)}
        />
      ))}
    </div>
  );
}

interface Clocked {
  readonly item: Item;
  readonly items: ReadonlyArray<Item>;
  readonly at: Point;
  readonly clock: Value<number>;
  readonly released: Value<number>;
  readonly reduced: boolean;
  // oxlint-disable-next-line effect/noNullish -- the picked item as a plain value, as the shared poses read it
  readonly picked: Item | null;
}

/** One item's box at its pose on the clock, lifted while lit. */
function Place({
  item,
  items,
  at,
  clock,
  released,
  reduced,
  picked,
  lit,
}: Clocked & { readonly lit: boolean }) {
  const grown = pick(lit, LIFT, 1);
  const pose = useDeriveFields(() => {
    const now = poseOn(item, items, clock.get(), released.get(), reduced, picked);
    return { opacity: now.opacity, translateX: now.x, translateY: now.y, scale: now.scale * grown };
  }, [item, items, clock, released, reduced, picked, grown]);
  return (
    <div
      aria-hidden
      data-testid={`key-wheel-place-${item}`}
      motion={{
        opacity: pose.opacity,
        translateX: pose.translateX,
        translateY: pose.translateY,
        scale: pose.scale,
      }}
      style={{
        position: 'absolute',
        left: at.x - ITEM.width / 2,
        top: at.y - ITEM.height / 2,
        width: ITEM.width,
        height: ITEM.height,
        zIndex: Number(lit),
        opacity: 0,
      }}
    >
      <Pill item={item} lit={lit} />
    </div>
  );
}

/** The dotted ray from the key button's centre to the lit item, as far as the item stands. */
function Ray({ item, items, at, clock, released, reduced, picked }: Clocked) {
  const slot = slotOf(item);
  const angle = Math.atan2(slot.y, slot.x);
  const reach = useDeriveFields(() => {
    const pose = poseOn(item, items, clock.get(), released.get(), reduced, picked);
    return { width: Math.hypot(pose.x, pose.y), opacity: RAY_SEEN * pose.opacity };
  }, [item, items, clock, released, reduced, picked]);
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        left: at.x,
        top: at.y - RAY / 2,
        width: 0,
        height: RAY,
        transformOrigin: '0px 1px',
        transform: `rotate(${angle}rad)`,
      }}
    >
      <div
        data-testid="key-wheel-ray"
        motion={{ width: reach.width, opacity: reach.opacity }}
        style={{
          height: 0,
          borderTopWidth: RAY,
          borderTopStyle: 'dotted',
          borderTopColor: 'var(--button)',
        }}
      />
    </div>
  );
}

/** One item: on the button's fill while lit, else on the panel. */
function Pill({ item, lit }: { readonly item: Item; readonly lit: boolean }) {
  const size = useCappedTextSize(15, MOST_WORD_SCALE);
  return (
    <div
      data-testid={`key-wheel-${item}`}
      style={{
        boxSizing: 'border-box',
        width: ITEM.width,
        height: ITEM.height,
        borderRadius: ITEM.height / 2,
        paddingLeft: 12,
        paddingRight: 12,
        borderWidth: 1.5,
        borderStyle: 'solid',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        borderColor: pick(lit, 'var(--button)', 'var(--edge)'),
        backgroundColor: pick(lit, 'var(--button)', 'var(--panel)'),
        boxShadow: pick(
          lit,
          '0 8px 14px rgb(from var(--shadow) r g b / 60%)',
          '0 4px 7px rgb(from var(--shadow) r g b / 45%)',
        ),
      }}
    >
      {item === 'tuner' && <TunerMark tint={pick(lit, 'var(--onButton)', 'var(--ink)')} />}
      <span
        style={{
          fontSize: size,
          textSizeAdjust: 'none',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          color: pick(lit, 'var(--onButton)', 'var(--ink)'),
        }}
      >
        {WORDS[item]}
      </span>
    </div>
  );
}
