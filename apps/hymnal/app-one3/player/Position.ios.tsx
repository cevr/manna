/**
 * The player sheet's position bar on iOS, as v2's (`src/player/Scrubber.ios.tsx`),
 * drawn here: a track, the part played in the accent, and a thumb; no tick
 * line under it. It knows the touch that drags it: the place under the
 * finger is the drag, sent once the finger lifts, and a tap sends the place
 * under it at once. The drag is a pan from the first touch (one finger, no
 * distance to travel first), so while it holds the finger the sheet does not
 * move; a tap races it for a touch that never moves. It is one adjustable
 * element named `Position`, its value the place. While the length is not
 * known it is still, drawn in the muted role, its touch off, and disabled
 * to assistive technology.
 */

import { Gestures, useGesture } from 'one/gestures';
import { useCallback, useRef } from 'react';

import { type ScrubberProps, useScrub } from '~/player/scrub';
import { nudged, placeAt } from '~/player/scrub-rules';

import { Adjustable } from './Adjustable';
import { pick } from './pick';

/** The one touch the bar follows. */
const TOUCH = 1;

const THUMB = 20;

export function Position(props: ScrubberProps) {
  const scrub = useScrub(props);
  const share = placeAt(scrub.value, scrub.max, 1);
  const tint = pick(scrub.still, 'var(--muted)', 'var(--accent)');
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const bar = useRef<HTMLDivElement | null>(null);
  const under = (x: number) =>
    placeAt(x - THUMB / 2, (bar.current?.getBoundingClientRect().width ?? 0) - THUMB, scrub.max);
  const live = useRef({ scrub, under });
  live.current = { scrub, under };
  const ref = useGesture(
    Gestures.race(
      Gestures.pan({
        enabled: !scrub.still,
        minDist: 0,
        maxPointers: 1,
        cancelsWhenOutside: false,
        onBegin: ({ x }) => {
          live.current.scrub.press(TOUCH);
          live.current.scrub.move(live.current.under(x));
        },
        onChange: ({ x }) => live.current.scrub.move(live.current.under(x)),
        onFinalize: (_, success) => {
          if (success) live.current.scrub.lift(TOUCH);
          else live.current.scrub.drop(TOUCH);
        },
      }),
      Gestures.tap({
        enabled: !scrub.still,
        onEnd: ({ x }, success) => {
          if (!success) return;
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
      bar.current = node;
      return ref(node);
    },
    [ref],
  );
  return (
    <div
      ref={bound}
      data-testid="position"
      style={{
        position: 'relative',
        height: 32,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          marginLeft: THUMB / 2,
          marginRight: THUMB / 2,
          height: 4,
          borderRadius: 2,
          overflow: 'hidden',
          backgroundColor: 'var(--line)',
        }}
      >
        <div style={{ height: 4, width: `${share * 100}%`, backgroundColor: tint }} />
      </div>
      <Adjustable
        label="Position"
        said={scrub.said}
        value={scrub.value}
        max={scrub.max}
        still={scrub.still}
        onNudge={(way) => scrub.step(nudged(scrub.value, scrub.max, way))}
      />
      <div
        style={{
          position: 'absolute',
          top: 6,
          left: `calc((100% - ${THUMB}px) * ${share})`,
          width: THUMB,
          height: THUMB,
          borderRadius: THUMB / 2,
          backgroundColor: tint,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
