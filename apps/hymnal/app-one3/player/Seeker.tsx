/**
 * The bar's seeker, under its buttons while a hymn sounds, as v2's
 * (`src/player/Seeker.tsx`): the time gone, a track with a knob to drag, and
 * the time left, the times hidden from assistive technology. The knob grows
 * under the finger (a spring of damping 12, stiffness 260) and settles back
 * as it lets go (damping 18, stiffness 180). The drag is the full player's own
 * (`useScrub`): the place under the finger is the drag, sent once the finger
 * lifts. The drag ticks at each five seconds of track the knob passes
 * (`seek-tick`); a tap jumps the knob to the place under it and lands there
 * (`seek-release`), with no grab and no tick. It is one adjustable element,
 * named `Seek`, its value the place; while the length is not known it is
 * still and says so.
 *
 * The touch is a pan that takes a sideways drag only (8 points sideways
 * before it seeks, failing 10 points up or down, so the bar's swipe up keeps
 * it), racing a tap that takes a touch that moves less than the drag takes.
 */

import { Option } from 'effect';
import { Gestures, useGesture } from 'one/gestures';
import { useValue, Values } from 'one/values';
import { useCallback, useRef } from 'react';

import { plain, useCue } from '~/feel/cue';
import { type ScrubberProps, useScrub } from '~/player/scrub';
import { nudged, placeAt } from '~/player/scrub-rules';
import { clock } from '~/player/time';

import { onWeb } from '../ui/platform';
import { useReducedMotion } from './motion';
import { Adjustable } from './Adjustable';
import { pick } from './pick';

/** The one touch the seeker follows. */
const TOUCH = 1;

/** How far a drag goes sideways before it seeks, and how far up or down before it is the bar's swipe, in points. */
const SIDEWAYS = 8;
const UPWARDS = 10;

const KNOB = 14;

/**
 * How much the knob grows under the finger, and the springs it grows and
 * settles on: v2's, whose mass is Reanimated 4's default of 4.
 */
const GROWN = 1.4;
export const GROW = { damping: 12, stiffness: 260, mass: 4 } as const;
export const SETTLE = { damping: 18, stiffness: 180, mass: 4 } as const;

/** The track's stretch, in seconds, whose boundary a dragged knob ticks at. */
const TICK = 5;

export function Seeker(props: ScrubberProps) {
  const cue = useCue();
  const scrub = useScrub(props);
  const share = placeAt(scrub.value, scrub.max, 1);
  const grown = useValue(1);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const track = useRef<HTMLDivElement | null>(null);
  const width = () => track.current?.getBoundingClientRect().width ?? 0;
  /** The place under the touch at `x`, along the track (the knob's half inset at each end). */
  const under = (x: number) => placeAt(x - KNOB / 2, width() - KNOB, scrub.max);
  const reduced = useReducedMotion();
  /** The knob's size moved to `to`: on its spring, or at once under Reduce Motion as v2's Reanimated springs. */
  const grow = (
    to: number,
    spring: { readonly damping: number; readonly stiffness: number; readonly mass: number },
  ) => {
    if (live.current.reduced) grown.set(to);
    else void grown.setSource(Values.spring(to, spring));
  };
  const live = useRef({ scrub, under, cue, reduced });
  live.current = { scrub, under, cue, reduced };
  const stretch = useRef(0);
  const ref = useGesture(
    Gestures.race(
      Gestures.pan({
        enabled: !scrub.still,
        activeOffsetX: [-SIDEWAYS, SIDEWAYS],
        failOffsetY: [-UPWARDS, UPWARDS],
        maxPointers: 1,
        cancelsWhenOutside: false,
        onStart: ({ x }) => {
          grow(GROWN, GROW);
          live.current.cue(plain('seek-grab'));
          live.current.scrub.press(TOUCH);
          const grabbed = live.current.under(x);
          stretch.current = Math.floor(grabbed / TICK);
          live.current.scrub.move(grabbed);
        },
        onChange: ({ x }) => {
          const seconds = live.current.under(x);
          const now = Math.floor(seconds / TICK);
          for (let k = 0; k < Math.abs(now - stretch.current); k += 1)
            live.current.cue(plain('seek-tick'));
          stretch.current = now;
          live.current.scrub.move(seconds);
        },
        onEnd: (_, success) => {
          grow(1, SETTLE);
          live.current.cue(plain('seek-release'));
          if (success) live.current.scrub.lift(TOUCH);
          else live.current.scrub.drop(TOUCH);
        },
      }),
      Gestures.tap({
        enabled: !scrub.still,
        maxDist: SIDEWAYS,
        onEnd: ({ x }, success) => {
          if (!success) return;
          live.current.cue(plain('seek-release'));
          live.current.scrub.press(TOUCH);
          live.current.scrub.move(live.current.under(x));
          live.current.scrub.lift(TOUCH);
        },
      }),
    ),
  );
  const bound = useCallback(
    // oxlint-disable-next-line effect/noNullish -- React calls a ref with null as the node leaves
    (node: HTMLDivElement | null) => {
      track.current = node;
      return ref(node);
    },
    [ref],
  );
  const left = Option.match(props.length, {
    onNone: () => '–:––',
    onSome: (length) => `−${clock(Math.max(length - scrub.value, 0))}`,
  });
  const tint = 'var(--accent)';
  return (
    <div className="seeker">
      <span className="seeker-time" aria-hidden>
        {clock(scrub.value)}
      </span>
      <div
        ref={bound}
        {...pick(
          onWeb,
          {
            role: 'slider',
            'aria-label': 'Seek',
            'aria-valuetext': scrub.said,
            'aria-disabled': scrub.still,
          },
          {},
        )}
        data-testid="seek"
        className="seeker-bar"
      >
        <div className="seeker-track">
          <div
            data-testid="seek-played"
            style={{ height: 3, width: `${share * 100}%`, backgroundColor: tint }}
          />
        </div>
        <Adjustable
          label="Seek"
          said={scrub.said}
          value={scrub.value}
          max={scrub.max}
          still={scrub.still}
          onNudge={(way) => scrub.step(nudged(scrub.value, scrub.max, way))}
        />
        <div
          className="seeker-knob"
          motion={{ scale: grown }}
          style={{ left: `calc((100% - ${KNOB}px) * ${share})`, backgroundColor: tint }}
        />
      </div>
      <span className="seeker-time seeker-end" aria-hidden>
        {left}
      </span>
    </div>
  );
}
