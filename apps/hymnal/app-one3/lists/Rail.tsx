/**
 * The Sections list's number rail in its own gutter at the list's right
 * edge (`GUTTER`), as v2's (`src/reader/Rail.tsx`): a few hymn numbers,
 * faint, from the first to the last. A pan on the rail, taken at once
 * (`minDist` 0, one finger), takes the list to the hymn under the thumb
 * (`railTo`: one equal band per hymn), a `rail-tick` for each topic it
 * passes; while it is held the list's pin gives no cue of its own (`quiet`).
 * A thumb and a bubble beside it show that hymn's number and its topic. The
 * rail's top follows the header pulled past the list's top (`railShift`).
 * Each label's box is its line at the reader's text size, its type capped at
 * `LABEL_SCALE` (`labelHeight`). Screen readers do not see the rail: the
 * list's own topic rows carry the numbers.
 */

import { useCallback, useMemo, useRef, useState } from 'react';
import { Gestures, useGesture } from 'one/gestures';
import { useDerive, useValue, type Value } from 'one/values';

import { useCue } from '~/feel/cue';
import {
  GUTTER,
  LABEL_SCALE,
  LABEL_SIZE,
  labelAt,
  labelHeight,
  labelsOf,
  type Mark,
  railShift,
} from '~/reader/rail-marks';

import { railTo, type RailHeld } from './moves';

/** How many numbers the rail shows. */
const LABELS = 6;
const BUBBLE = 56;
const THUMB = 10;

export function Rail({
  marks,
  sections,
  scroll,
  rest,
  top,
  bottom,
  scale,
  quiet,
  felt,
  onMark,
}: {
  readonly marks: ReadonlyArray<Mark>;
  /** Each topic's name, by its place among the topics. */
  readonly sections: ReadonlyArray<string>;
  readonly scroll: Value<number>;
  readonly rest: number;
  readonly top: number;
  readonly bottom: number;
  readonly scale: number;
  readonly quiet: { current: boolean };
  readonly felt: { current: number };
  readonly onMark: (mark: Mark) => void;
}) {
  const tell = useCue();
  const at = useValue(-1);
  const y = useValue(0);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const node = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(-1);
  const shift = useDerive(() => railShift(rest, scroll.get()), [rest, scroll]);
  const thumbY = useDerive(() => y.get() - THUMB / 2, [y]);
  const bubbleY = useDerive(() => shift.get() + y.get() - BUBBLE / 2, [shift, y]);
  const lit = useDerive(() => Math.min(1, at.get() + 1), [at]);
  const to = (touch: number) => {
    const height = node.current?.getBoundingClientRect().height ?? 0;
    const held: RailHeld = { at: at.get(), felt: felt.current };
    const next = railTo(tell, held, touch, height, marks, onMark);
    y.set(Math.max(0, Math.min(height, touch)));
    if (next === held) return;
    at.set(next.at);
    felt.current = next.felt;
    setShown(next.at);
  };
  const live = useRef(to);
  live.current = to;
  const enabled = marks.length > 0;
  const plan = useMemo(
    () =>
      Gestures.pan({
        enabled,
        minDist: 0,
        maxPointers: 1,
        cancelsWhenOutside: false,
        onBegin: (event) => {
          quiet.current = true;
          live.current(event.y);
        },
        onChange: (event) => {
          if (at.get() >= 0) live.current(event.y);
        },
        onFinalize: () => {
          at.set(-1);
          quiet.current = false;
        },
      }),
    [enabled, at, quiet],
  );
  const gesture = useGesture(plan);
  const attach = useCallback(
    // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
    (element: HTMLDivElement | null) => {
      node.current = element;
      return gesture(element);
    },
    [gesture],
  );
  const box = labelHeight(scale);
  const mark = marks[shown];
  return (
    <>
      <div aria-hidden style={{ position: 'absolute', right: 0, width: GUTTER, top, bottom }}>
        <div
          ref={attach}
          data-testid="rail"
          motion={{ top: shift }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            touchAction: 'none',
          }}
        >
          {labelsOf(marks.length, LABELS).map((index) => (
            <span
              key={index}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: `${labelAt(index, marks.length)}%`,
                height: box,
                marginTop: -box / 2,
                fontSize: LABEL_SIZE * Math.min(scale, LABEL_SCALE),
                lineHeight: `${box}px`,
                textSizeAdjust: 'none',
                textAlign: 'center',
                fontVariantNumeric: 'tabular-nums',
                color: 'var(--muted)',
              }}
            >
              {marks[index]?.number}
            </span>
          ))}
          <div
            motion={{ translateY: thumbY, opacity: lit }}
            style={{
              position: 'absolute',
              top: 0,
              left: (GUTTER - THUMB) / 2,
              width: THUMB,
              height: THUMB,
              borderRadius: THUMB / 2,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>
      </div>
      <div
        aria-hidden
        motion={{ translateY: bubbleY, opacity: lit }}
        style={{
          position: 'absolute',
          top,
          right: GUTTER + 12,
          maxWidth: 220,
          minHeight: BUBBLE,
          boxSizing: 'border-box',
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 8,
          paddingBottom: 8,
          borderRadius: 14,
          border: '0.5px solid var(--edge)',
          backgroundColor: 'var(--panel)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            color: 'var(--accent)',
          }}
        >
          {mark?.number}
        </span>
        <span style={{ fontSize: 13, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
          {sections[mark?.section ?? 0]}
        </span>
      </div>
    </>
  );
}
