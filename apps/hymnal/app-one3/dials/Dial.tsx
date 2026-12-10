/**
 * A dial on One 3, as v2's (`src/player/DialView.tsx`): a row with its name
 * at the left and a row of detents, `DETENT` points apart, that slides past
 * a notch at the row's middle; the detent at the notch is the dial's value.
 * A finger drags the row sideways and flings it; let go, the row glides on
 * and snaps to a detent (`~/player/dial`, v2's physics, shared). A dial
 * either wraps (the keys) or stops at its ends (the capo, the tempo, the
 * placement), where a drag stops and cues a wall. The row's span is its
 * laid-out width (`clientWidth`), not its drawn one: the popover springs
 * open scaled, and a span read through that scale set the stop at the
 * notch off it.
 *
 * Each stop is drawn by its distance from the notch, as v2 draws it: the
 * stop at the notch 1.3 times its neighbours' size, the stops fading toward
 * the row's ends, faintest `FADE` detents away; a wrapping row's stops
 * stand on a ring (`ringOf`, `slotOf`). The notch stretches to 2.2 and
 * back over `NOTCH` ms on each detent the row reaches, but not with Reduce
 * Motion on. Each detent the finger or the glide passes is told as a
 * `detent` cue, in order, and `onTurn` once with the latest (`turnOf`).
 *
 * A value set from outside (the twin dial in the player sheet, a reset)
 * turns the row the short way to it over `FOLLOW_TURN` ms on the ease-out,
 * a reset over `RESET_TURN` ms on the strong ease-in-out; the dial's own
 * turns coming back are no outside value (`followOf`). A touch that stops
 * such a turn and lifts with no drag lets it go on. A double tap asks for a
 * reset.
 *
 * VoiceOver reads the dial as one adjustable element named `label`, its
 * value `said`, a swipe up or down turning it a stop (`nudgeOf`): on iOS a
 * range input over the row (`Adjustable`), on the web the row is the
 * slider. The name column is hidden from assistive technology; it is as wide
 * as the widest row's name (`ROW_TITLES`) at the text size showing, so the
 * rows' notches line up. Every text grows with the system's text size at
 * most `MOST_SCALE` times.
 */

import { Array as Arr, Option } from 'effect';
import { Gestures, useGesture } from 'one/gestures';
import { useDeriveFields, useValue, type Value, Values } from 'one/values';
import { memo, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { type DialName, useCue } from '~/feel/cue';
import {
  DETENT,
  detentAt,
  type Detents,
  dragTo,
  FRAME,
  glide,
  ownDetent,
  passed,
  placeOf,
  ringOf,
  slotOf,
} from '~/player/dial';

import { Adjustable } from '../player/Adjustable';
import { useReducedMotion } from '../player/motion';
import { pick } from '../player/pick';
import { MOST_SCALE } from '../player/scale';
import { onWeb } from '../ui/platform';
import { useCappedTextSize } from '../ui/textSize';
import { followOf, type Heard, nudgeOf, stopPose, turnOf } from './rules';

export interface DialProps<A> {
  /** Which dial it is: its detents' cues name it (`~/feel/cue`). */
  readonly dial: DialName;
  /** What VoiceOver names the dial by, and a test finds it by. */
  readonly label: string;
  /** The small word at the row's left. */
  readonly title: string;
  readonly stops: ReadonlyArray<A>;
  /** The stop at the notch. */
  readonly index: number;
  readonly wrap: boolean;
  /** What VoiceOver reads for the dial's value. */
  readonly said: string;
  /** A stop drawn in its detent; `current` while it sits at the notch. */
  readonly drawStop: (stop: A, current: boolean) => ReactNode;
  /** The row reached detent `n`: among the dial's own on a wrapping dial; on a stopping one, one past an end when VoiceOver turns it there. */
  readonly onTurn: (n: number) => void;
  /** A double tap. */
  readonly onReset?: () => void;
  /** A finger came down on the dial. */
  readonly onTouch?: () => void;
  /** How many resets the dial's owner has told: an index that comes with a new count is a reset, and the row turns home on the reset's curve. */
  readonly resets?: number;
  readonly testID: string;
}

/** The width of the dial's name at its left, in points, at the system's default text size. */
const TITLE = 58;

/** How long a reset turns the row home, on the strong ease-in-out: slow enough to see. */
export const RESET_TURN = { duration: 300, easing: [0.77, 0, 0.175, 1] } as const;

/** How long a value set from outside turns the row to it, on the cubic ease-out. */
export const FOLLOW_TURN = { duration: 240, easing: [0.33, 1, 0.68, 1] } as const;

/** A glide's ease: the exponential ease-out. */
const GLIDE_EASE = [0.19, 1, 0.22, 1] as const;

/** How long the notch stretches and settles on each detent, in milliseconds, and how far it stretches. */
export const NOTCH = 140;
export const NOTCH_STRETCH = 2.2;

/** The notch's ease each way: Reanimated's default, the quadratic ease-in-out. */
const NOTCH_EASE = [0.455, 0.03, 0.515, 0.955] as const;

/** The notch's swell on a detent: to `NOTCH_STRETCH` and back, each half `NOTCH / 2` ms. */
export const notchSwell = Values.timeline([
  { at: 0, value: 1, easing: NOTCH_EASE },
  { at: NOTCH / 2, value: NOTCH_STRETCH, easing: NOTCH_EASE },
  { at: NOTCH, value: 1 },
]);

/** The names of the rows drawn one over another, so every row's name column is as wide as the widest of them. */
const ROW_TITLES = ['KEY', 'CAPO', 'SIZE', 'PLACE', 'TEMPO'] as const;

/** How far a finger goes sideways before the row turns, and up or down before it lets the page scroll, in points. */
const SIDEWAYS = 6;
const UPWARDS = 14;

interface Hand {
  start: number;
  driven: boolean;
  glides: number;
  walled: boolean;
  dragged: boolean;
  following: boolean;
  stoppedFollow: boolean;
  aim: number;
  heard: Heard;
}

function Dial<A>(props: DialProps<A>) {
  const { dial, label, title, stops, index, wrap, said, drawStop, testID, resets = 0 } = props;
  const cue = useCue();
  const reduced = useReducedMotion();
  const detents: Detents = { name: dial, count: stops.length, wrap };
  const place = useValue(index * DETENT);
  const stretch = useValue(1);
  const [span, setSpan] = useState(0);
  const live = useRef({ props, detents, cue, reduced });
  live.current = { props, detents, cue, reduced };
  const hand = useRef<Hand>({
    start: 0,
    driven: false,
    glides: 0,
    walled: false,
    dragged: false,
    following: false,
    stoppedFollow: false,
    aim: index * DETENT,
    heard: { told: [], homed: resets },
  });

  const follow = (
    to: number,
    timing: {
      readonly duration: number;
      readonly easing: readonly [number, number, number, number];
    },
  ) => {
    hand.current.aim = to;
    hand.current.following = true;
    void place.setSource(Values.timing(to, timing)).then((finished) => {
      if (finished) hand.current.following = false;
    });
  };

  useEffect(() => {
    const meet = followOf(hand.current.heard, index, resets);
    hand.current.heard = meet.heard;
    const to = placeOf(live.current.detents, place.get(), index);
    hand.current.aim = to;
    if (meet.echo || hand.current.driven || place.get() === to) return;
    follow(to, pick<typeof FOLLOW_TURN | typeof RESET_TURN>(meet.byReset, RESET_TURN, FOLLOW_TURN));
  }, [index, resets]);

  useEffect(() => {
    let before = detentAt(place.get());
    return place.subscribe(() => {
      const now = detentAt(place.get());
      if (now === before) return;
      const was = before;
      before = now;
      if (!live.current.reduced) void stretch.setSource(notchSwell);
      if (!hand.current.driven) return;
      const told = turnOf(live.current.detents, passed(live.current.detents, was, now));
      for (const c of told.cues) live.current.cue(c);
      for (const last of Option.toArray(told.turn)) {
        hand.current.heard = { ...hand.current.heard, told: [...hand.current.heard.told, last] };
        live.current.props.onTurn(last);
      }
    });
  }, [place, stretch]);

  const wall = () => live.current.cue({ _tag: 'wall' });

  const settle = (speed: number) => {
    const rest = glide(live.current.detents, place.get(), speed);
    hand.current.glides += 1;
    const own = hand.current.glides;
    void place
      .setSource(Values.timing(rest.at, { duration: rest.frames * FRAME, easing: GLIDE_EASE }))
      .then((finished) => {
        if (hand.current.glides !== own) return;
        hand.current.driven = false;
        if (finished && rest.cues.some((told) => told._tag === 'wall')) wall();
      });
  };

  const gesture = useGesture(
    Gestures.race(
      Gestures.pan({
        activeOffsetX: [-SIDEWAYS, SIDEWAYS],
        failOffsetY: [-UPWARDS, UPWARDS],
        maxPointers: 1,
        onBegin: () => {
          const h = hand.current;
          place.stopAnimation();
          h.glides += 1;
          h.driven = false;
          h.stoppedFollow = h.following;
          h.following = false;
          h.start = place.get();
          h.walled = false;
          h.dragged = false;
          live.current.props.onTouch?.();
        },
        onStart: () => {
          hand.current.driven = true;
          hand.current.dragged = true;
        },
        onChange: ({ translation }) => {
          const to = dragTo(live.current.detents, hand.current.start - translation.x);
          place.set(to.place);
          if (to.wall && !hand.current.walled) wall();
          hand.current.walled = to.wall;
        },
        onEnd: ({ velocity }) => settle(-velocity.x),
        onFinalize: (_, success) => {
          const h = hand.current;
          if (h.dragged) {
            if (!success) h.driven = false;
            return;
          }
          if (h.following) return;
          if (h.stoppedFollow) follow(h.aim, FOLLOW_TURN);
          else settle(0);
        },
      }),
      Gestures.tap({
        taps: 2,
        onEnd: (_, success) => {
          if (success) live.current.props.onReset?.();
        },
      }),
    ),
  );

  const nudge = (by: 1 | -1) => {
    const now = live.current;
    const told = nudgeOf(now.detents, now.props.index, by);
    for (const c of told.cues) now.cue(c);
    for (const n of Option.toArray(told.turn)) now.props.onTurn(n);
  };

  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const windowRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const width = windowRef.current?.clientWidth ?? 0;
    if (width !== span) setSpan(width);
  });

  const ring = ringOf(detents, span);
  const drawn = Arr.makeBy(Math.max(Math.round(ring / DETENT), stops.length), (n) => ({
    n,
    stop: Arr.get(stops, ownDetent(detents, n)),
  }));

  return (
    <div
      ref={gesture}
      data-testid={testID}
      data-index={index}
      {...pick(onWeb, { role: 'slider', 'aria-label': label, 'aria-valuetext': said }, {})}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        height: DETENT,
        borderRadius: DETENT / 2,
        overflow: 'hidden',
        touchAction: 'pan-y',
      }}
    >
      <RowName title={title} />
      <div
        ref={windowRef}
        style={{ position: 'relative', flex: 1, height: DETENT, overflow: 'hidden' }}
      >
        <div
          data-testid={`${testID}-row`}
          style={{
            position: 'absolute',
            top: 0,
            left: span / 2 - DETENT / 2,
            height: DETENT,
            pointerEvents: 'none',
          }}
        >
          {drawn.map(({ n, stop }) => (
            <Stop
              key={n}
              n={n}
              own={ownDetent(detents, n)}
              place={place}
              ring={ring}
              testID={testID}
            >
              {Option.match(stop, {
                onNone: () => <></>,
                onSome: (shown) => drawStop(shown, ownDetent(detents, n) === index),
              })}
            </Stop>
          ))}
        </div>
        <div
          data-testid={`${testID}-notch`}
          motion={{ scaleY: stretch }}
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            marginLeft: -1,
            width: 2,
            height: 9,
            transformOrigin: 'top',
            backgroundColor: 'var(--chord)',
            pointerEvents: 'none',
          }}
        />
      </div>
      <Adjustable
        label={label}
        said={said}
        value={index + 1}
        max={stops.length + 1}
        still={false}
        onNudge={nudge}
      />
    </div>
  );
}

/** A row's name at its left, whole on one line, in a column as wide as the widest row's name at the text size showing; hidden from assistive technology (the dial carries the name). */
function RowName({ title }: { readonly title: string }) {
  const fontSize = useCappedTextSize(11, MOST_SCALE);
  const look = {
    paddingLeft: 16,
    fontSize,
    textSizeAdjust: 'none',
    fontWeight: 600,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    color: 'var(--muted)',
  } as const;
  return (
    <div
      aria-hidden
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minWidth: TITLE,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: 0,
          opacity: 0,
          overflow: 'hidden',
        }}
      >
        {ROW_TITLES.map((name) => (
          <span key={name} style={look}>
            {name}
          </span>
        ))}
      </div>
      <span aria-hidden style={{ ...look, position: 'absolute', left: 0 }}>
        {title}
      </span>
    </div>
  );
}

/** Drawn stop `n` in its slot on the row, drawn by its distance from the notch (`stopPose`); its test id names the stop among the dial's own. */
function Stop({
  n,
  own,
  place,
  ring,
  testID,
  children,
}: {
  readonly n: number;
  readonly own: number;
  readonly place: Value<number>;
  readonly ring: number;
  readonly testID: string;
  readonly children: ReactNode;
}) {
  const pose = useDeriveFields(() => stopPose(slotOf(n, place.get(), ring)), [n, place, ring]);
  return (
    <div
      data-testid={`${testID}-stop-${own}`}
      motion={{ translateX: pose.translateX, scale: pose.scale, opacity: pose.opacity }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: DETENT,
        height: DETENT,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 3,
          left: DETENT / 2,
          width: 1,
          height: 5,
          backgroundColor: 'var(--edge)',
        }}
      />
      {children}
    </div>
  );
}

/**
 * Whether a dial draws as it did: its handlers are read through `live`, so a
 * handler's new identity draws nothing again; a dial redraws when its stops,
 * its value, its words or its resets change.
 */
const same = <A,>(a: DialProps<A>, b: DialProps<A>) =>
  a.dial === b.dial &&
  a.label === b.label &&
  a.title === b.title &&
  a.stops === b.stops &&
  a.index === b.index &&
  a.wrap === b.wrap &&
  a.said === b.said &&
  a.resets === b.resets &&
  a.testID === b.testID;

// oxlint-disable-next-line effect/noAs -- memo erases a generic component's type parameter; this restores it.
export const DialView = memo(Dial, same) as <A>(props: DialProps<A>) => ReactNode;
