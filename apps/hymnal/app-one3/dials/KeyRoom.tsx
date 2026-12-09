/**
 * The bar's key button and what it opens, on One 3, as v2's
 * (`src/player/PlayerBar.tsx`'s `Overlay`, `src/player/KeyButton.tsx`):
 * one key model for the page shown (`useThumb`), held by the bar
 * (`useKeyRoom`), so a page turn keeps the bar and only the key and the
 * dials follow the page.
 *
 * The key button (`KeyControl`): with chords on it shows the guitar's head
 * and the key, a small `KEY` over the sounding key or `CAPO n` over the key
 * played; its value is the spoken key (`saidOf`), `No chords` on a hymn
 * with none, `Chords off` with chords off; its hint says what the next tap
 * does (`hintOf`); it tells whether the dials are open (`aria-expanded`). A
 * tap opens the key and capo dials above the bar, and closes them; with
 * chords off it turns chords on. A hold (`HOLD`, 350 ms, within `SLOP`
 * points) with chords on, on a hymn with a printed key, opens the KEY wheel
 * out of the button (`KeyWheel`), the button ringed as its hub; the finger
 * slides to Key ♭, Key ♯, Reset or Chords off and lets go to do it, a
 * `choose` tick as it enters each; otherwise a hold turns chords on or off.
 * At the hold the button springs back out (`SPRING_OUT`), or with Reduce
 * Motion lets go on `LET_GO`. The Tuner, offered only on a device with the
 * tuner's ear, is one3-hy-native's: no ear is offered here yet (`EAR`).
 *
 * Over the bar (`KeyOverlay`): while the dials are open a press on the page
 * over the bar closes them (a backdrop hidden from assistive technology),
 * and the dials stand on their popover (`DialPopover`), which opens out of
 * the key button's centre and closes back into it; while the wheel is up
 * the bar's other controls fade by `FADE` for each step of its backdrop
 * (`fade`), and the find bar is told (`useWheelOpen`); while the dials are
 * open the `#` gives way (`useRaised`).
 */

import { Match, Option } from 'effect';
import { Gestures, useGesture } from 'one/gestures';
import { useDerive, useValue, type Value, Values } from 'one/values';
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useCue } from '~/feel/cue';
import { REST } from '~/player/bar';
import { useRaised, useWheelOpen } from '~/player/context';
import type { Track } from '~/player/player';
import { faceOf, hintOf, saidOf, ThumbEvent } from '~/player/thumb';
import {
  HOLD,
  idle,
  type Item,
  ORIGIN_X,
  Out,
  SLOP,
  step,
  Wheel,
  WheelEvent,
} from '~/player/wheel';
import { drawnAfter, type Shown, type WheelDrawn } from '~/player/wheeldrawn';
import { FADE } from '~/player/wheelmotion';

import { KeyButton, LET_GO, type Press } from '../player/KeyButton';
import { useReducedMotion } from '../player/motion';
import { pick } from '../player/pick';
import { Dials } from './Dials';
import { KeyWheel } from './KeyWheel';
import { DialPopover } from './Panel';
import { type BoundThumb, useThumb } from './reader';
import { keyActions } from './actions';
import { pressCue } from './rules';

/** The hymn number the key model is held on off a hymn page: no hymn has it, so it has no chords and no dials. */
const NO_PAGE = 0;

/** The dials' panel's inset from the screen's sides, and its gap over the bar's top, in points. */
const SIDE = 12;
const PANEL_GAP = 10;

/** Whether the device has the tuner's ear, so the wheel offers the Tuner: the tuner is one3-hy-native's. */
export const EAR = false;

/**
 * The spring-out at the hold: 0.35 s, bounce 0.3, from the press's depth at
 * 3.5 a second, so it overshoots its size by about 3 % and rests by 300 ms.
 */
export const SPRING_OUT = { stiffness: 322, damping: 25.1, mass: 1, velocity: 3.5 } as const;

/** The key button's centre in the bar, and its centre on the screen. */
interface KeyPlace {
  readonly x: number;
  readonly y: number;
  readonly screenY: number;
}

export interface KeyRoom {
  readonly thumb: Option.Option<BoundThumb>;
  readonly wheel: Option.Option<WheelDrawn>;
  readonly setWheel: (next: (was: Option.Option<WheelDrawn>) => Option.Option<WheelDrawn>) => void;
  readonly dim: Value<number>;
  /** The bar's other controls' opacity while the wheel is up. */
  readonly fade: Value<number>;
  readonly key: KeyPlace;
  readonly setKey: (place: KeyPlace) => void;
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  readonly bar: RefObject<HTMLElement | null>;
}

/** The bar's key model for the page `shown`, its wheel, and where its key button stands. */
export const useKeyRoom = (shown: Option.Option<Track>): KeyRoom => {
  const model = useThumb(
    Option.match(shown, { onNone: () => NO_PAGE, onSome: (hymn) => hymn.number }),
  );
  const thumb = Option.map(shown, () => model);
  useRaised(Option.exists(thumb, (bound) => bound.state.open));
  const [wheel, setWheel] = useState(Option.none<WheelDrawn>());
  useWheelOpen(Option.exists(wheel, (drawn) => !drawn.closing));
  const dim = useValue(0);
  const fade = useDerive(() => 1 - FADE * dim.get(), [dim]);
  const [key, setKey] = useState<KeyPlace>({ x: SIDE + 35, y: REST / 2, screenY: 0 });
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const bar = useRef<HTMLElement | null>(null);
  return { thumb, wheel, setWheel, dim, fade, key, setKey, bar };
};

/** The wheel open in `wheel`, as the bar draws it; none while it is shut. */
const shownOf = (wheel: Wheel): Option.Option<Shown> =>
  Wheel.$match(wheel, {
    Idle: () => Option.none(),
    Pressing: () => Option.none(),
    Open: ({ origin, items, over }) => Option.some({ origin, items, over }),
  });

/** The item `outs` pick, if one does. */
const pickedOf = (outs: ReadonlyArray<Out>): Option.Option<Item> =>
  Option.map(Option.fromUndefinedOr(outs.find(Out.$is('Pick'))), (picked) => picked.item);

/** The page's key button, bound to the bar's key model. */
export function KeyControl({
  room,
  bound,
}: {
  readonly room: KeyRoom;
  readonly bound: BoundThumb;
}) {
  const { printed, state } = bound;
  const reduced = useReducedMotion();
  const cue = useCue();
  const scale = useValue(1);
  const held = useRef(false);
  const press: Press = { scale, held };
  const wheel = useRef<Wheel>(idle);
  const landed = useRef(0);
  const now = useRef({ bound, room, reduced, cue });
  now.current = { bound, room, reduced, cue };
  const face = Option.map(printed, (key) => faceOf(key, state));
  const said = Option.match(printed, {
    onNone: () => pick(state.chords, 'No chords', 'Chords off'),
    onSome: (key) => saidOf(key, state),
  });
  const hint = Option.getOrUndefined(hintOf(printed, state));
  const springOut = () => {
    held.current = true;
    scale.stopAnimation();
    void scale.setSource(
      pick(now.current.reduced, Values.timing(1, LET_GO), Values.spring(1, SPRING_OUT)),
    );
  };
  const choose = (item: Item) => {
    const model = now.current.bound;
    Match.value(item).pipe(
      Match.when('tuner', () => model.send(ThumbEvent.Tune())),
      Match.when('keyDown', () => model.send(ThumbEvent.StepKey({ by: -1 }))),
      Match.when('keyUp', () => model.send(ThumbEvent.StepKey({ by: 1 }))),
      Match.when('reset', () => model.send(ThumbEvent.Reset())),
      Match.when('chords', () => model.send(ThumbEvent.Hold())),
      Match.exhaustive,
    );
  };
  const run = (out: Out) =>
    Out.$match(out, {
      Tap: () => now.current.bound.send(ThumbEvent.Tap()),
      Hold: () => {
        now.current.bound.send(ThumbEvent.Hold());
        springOut();
      },
      Enter: () => {
        for (const told of Option.toArray(pressCue(out))) now.current.cue(told);
      },
      Pick: ({ item }) => choose(item),
    });
  const feed = (event: WheelEvent) => {
    const was = wheel.current;
    const next = step(was, event);
    wheel.current = next.wheel;
    if (!Wheel.$is('Open')(was) && Wheel.$is('Open')(next.wheel)) springOut();
    for (const out of next.outs) run(out);
    if (Wheel.$is('Open')(was) || Wheel.$is('Open')(next.wheel)) {
      const shown = shownOf(next.wheel);
      const picked = pickedOf(next.outs);
      now.current.room.setWheel((drawn) => drawnAfter(drawn, shown, picked));
    }
  };
  useEffect(
    () => () => {
      if (Wheel.$is('Open')(wheel.current))
        now.current.room.setWheel((drawn) => drawnAfter(drawn, Option.none(), Option.none()));
      wheel.current = idle;
    },
    [],
  );
  // oxlint-disable-next-line effect/noGlobals -- the touch path's clock: a sync read for the hold's start and its tick
  const clock = () => performance.now();
  const setup = () => ({
    wheel: now.current.bound.state.chords && Option.isSome(now.current.bound.printed),
    ear: EAR,
    origin: { x: ORIGIN_X, y: now.current.room.key.screenY },
  });
  const hold = useGesture(
    Gestures.pan({
      maxPointers: 1,
      activateAfterLongPressMs: HOLD,
      failOffsetX: [-SLOP, SLOP],
      failOffsetY: [-SLOP, SLOP],
      cancelsWhenOutside: false,
      onBegin: ({ windowX, windowY }) => {
        landed.current = clock();
        feed(WheelEvent.Down({ x: windowX, y: windowY, t: landed.current, setup: setup() }));
      },
      onStart: () => feed(WheelEvent.Tick({ t: Math.max(clock(), landed.current + HOLD) })),
      onChange: ({ windowX, windowY }) =>
        feed(WheelEvent.Move({ x: windowX, y: windowY, t: clock() })),
      onEnd: (_, success) =>
        feed(pick<WheelEvent>(success, WheelEvent.Up({ t: clock() }), WheelEvent.Cancel())),
      onFinalize: (_, success) => {
        if (!success && !Wheel.$is('Idle')(wheel.current)) feed(WheelEvent.Cancel());
      },
    }),
  );
  const tap = () => {
    const t = clock();
    if (!Wheel.$is('Pressing')(wheel.current))
      feed(WheelEvent.Down({ x: 0, y: 0, t, setup: setup() }));
    feed(WheelEvent.Up({ t }));
  };
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const box = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const both = Option.all([
      Option.fromNullishOr(box.current),
      Option.fromNullishOr(room.bar.current),
    ]);
    for (const [key, bar] of Option.toArray(both))
      placed(key.getBoundingClientRect(), bar.getBoundingClientRect());
  });
  const placed = (at: DOMRect, frame: DOMRect) => {
    const place = {
      x: at.left - frame.left + at.width / 2,
      y: at.top - frame.top + at.height / 2,
      screenY: at.top + at.height / 2,
    };
    if (place.x !== room.key.x || place.y !== room.key.y || place.screenY !== room.key.screenY)
      room.setKey(place);
  };
  return (
    <div ref={box} style={{ display: 'flex' }}>
      {keyActions({
        offered: state.chords && Option.isSome(printed),
        ear: EAR,
        chords: state.chords,
        run: choose,
        children: (
          <KeyButton
            chords={state.chords}
            value={said}
            expanded={state.open}
            hint={hint}
            hold={hold}
            ringed={Option.isSome(room.wheel)}
            press={press}
            face={Option.match(face, {
              onNone: () => <></>,
              onSome: (shown) => <Words face={shown} />,
            })}
            onTap={tap}
          />
        ),
      })}
    </div>
  );
}

/** The small word over the key; nothing with chords off. */
function Words({ face }: { readonly face: ReturnType<typeof faceOf> }) {
  if (face._tag === 'Off') return <></>;
  return (
    <div aria-hidden style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <span
        style={{
          fontSize: 9.5,
          lineHeight: '11px',
          fontWeight: 600,
          letterSpacing: 0.8,
          color: 'var(--onPill)',
        }}
      >
        {face.over}
      </span>
      <span style={{ fontSize: 15, lineHeight: '17px', fontWeight: 700, color: 'var(--onPill)' }}>
        {face.key}
      </span>
    </div>
  );
}

/** Over the bar: the page's press that closes the open dials, the dials' popover, and the KEY wheel. */
export function KeyOverlay({ room }: { readonly room: KeyRoom }) {
  const reduced = useReducedMotion();
  const open = Option.filter(room.thumb, (bound) => bound.state.open);
  const dials = Option.flatMap(room.thumb, (bound) =>
    Option.map(bound.printed, (printed) => ({ bound, printed })),
  );
  return (
    <>
      {Option.match(open, {
        onNone: () => <></>,
        onSome: (bound) => (
          <div
            data-testid="dials-backdrop"
            aria-hidden
            onClick={() => bound.send(ThumbEvent.TapPage())}
            style={{ position: 'absolute', left: 0, right: 0, bottom: '100%', height: 4000 }}
          />
        ),
      })}
      <div
        style={{
          position: 'absolute',
          left: SIDE,
          right: SIDE,
          bottom: '100%',
          paddingBottom: PANEL_GAP,
          pointerEvents: 'none',
        }}
      >
        <DialPopover
          open={Option.exists(dials, ({ bound }) => bound.state.open)}
          keyAt={room.key.x - SIDE}
          below={PANEL_GAP + room.key.y}
        >
          {Option.match(dials, {
            onNone: () => <></>,
            onSome: ({ bound, printed }) => <Dials thumb={bound} printed={printed} />,
          })}
        </DialPopover>
      </div>
      {Option.match(room.wheel, {
        onNone: () => <></>,
        onSome: (drawn) => (
          <KeyWheel
            drawn={drawn}
            at={{ x: ORIGIN_X, y: room.key.y }}
            dim={room.dim}
            reduced={reduced}
            onClosed={() => room.setWheel((was) => Option.filter(was, (shut) => !shut.closing))}
          />
        ),
      })}
    </>
  );
}
