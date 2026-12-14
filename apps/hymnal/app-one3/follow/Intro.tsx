/**
 * The intro and the count-in over a hymn's lines, as v2's
 * (`src/follow/IntroLine.tsx`, `src/follow/CountIn.tsx`). Line `index`
 * shares a box with what is drawn over it, so the section's gap between its
 * rows is the same whether they show or not: the intro over line 0, the
 * count-in over the line the follow holds at the first sung line (line 0
 * with every stanza, the first kept line under a stanza choice).
 *
 * The intro: while the recording plays before the first line
 * (`src/follow/intro.ts`), a thin accent line over a hairline fills from
 * the share played to full at the first line, linearly, and holds while
 * paused or waiting; gone from the first line on. It is a progress bar named
 * `Introduction`: whole percent played, and whole seconds to the first line.
 *
 * The count-in: while the player holds the page's hymn there and counts one
 * bar in (`src/player/countin.ts`), a row of one mark per beat just above
 * the line. Each mark takes the accent as its beat comes and keeps it; the
 * newly lit one pulses by scale, which Reduce Motion drops (colour is not
 * motion, scale is). It is a progress bar, `Count-in`, read as `Beat <k>
 * of <n>`, with no live region. With the reader's `Click` on, each new beat
 * is told as a `beat` cue, the first the accent.
 */

import { RegistryContext } from '@effect/atom-react';
import { Array as Arr, Option } from 'effect';
import { useValue, Values } from 'one/values';
import { type ReactNode, use, useEffect } from 'react';

import { useCue } from '~/feel/cue';
import { type Intro as Shown, readingOf } from '~/follow/intro';
import type { Beat } from '~/player/countin';

import { useReducedMotion } from '../player/motion';
import { settings } from '../state/store';
import { useCountIn, useCountLine, useIntro } from './follow';
import { Progress } from './Progress';

/** How far the newly lit mark grows, and how long it takes to settle back, ms. */
export const PULSE = { from: 1.6, ms: 150 } as const;

/** CSS's `linear` and `ease-out-quad`, as cubic béziers. */
const linear = [0, 0, 1, 1] as const;
const outQuad = [0.25, 0.46, 0.45, 0.94] as const;

/** Line `index` of the page, with the intro over it when it is line 0 and the count-in over the line the follow holds at the first sung line. */
export function WithIntro({
  index,
  children,
}: {
  readonly index: number;
  readonly children: ReactNode;
}) {
  const counts = useCountLine() === index;
  if (index !== 0 && !counts) return children;
  return (
    <div style={{ position: 'relative' }}>
      {children}
      {index === 0 && <Intro />}
      {counts && <CountIn />}
    </div>
  );
}

function Intro() {
  const { intro, running } = useIntro();
  return Option.match(intro, {
    onNone: () => <></>,
    onSome: (shown) => <Fill intro={shown} running={running} />,
  });
}

function Fill({ intro, running }: { readonly intro: Shown; readonly running: boolean }) {
  const fill = useValue(intro.share);
  useEffect(() => {
    fill.set(intro.share);
    if (running) void fill.setSource(Values.timing(1, { duration: intro.left, easing: linear }));
  }, [fill, intro.share, intro.left, running]);
  const reading = readingOf(intro);
  return (
    <Progress
      label="Introduction"
      now={reading.now}
      max={100}
      text={reading.text}
      testID="intro"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: -5,
        height: 2,
        backgroundColor: 'var(--line)',
        overflow: 'hidden',
      }}
    >
      <div
        motion={{ scaleX: fill }}
        style={{
          height: 2,
          width: '100%',
          transformOrigin: 'left',
          backgroundColor: 'var(--accent)',
        }}
      />
    </Progress>
  );
}

function CountIn() {
  const { beat, onBeat } = useCountIn();
  const tell = useCue();
  const registry = use(RegistryContext);
  useEffect(
    () =>
      onBeat(({ index }) => {
        if (registry.get(settings.click)) tell({ _tag: 'beat', accent: index === 0 });
      }),
    [onBeat, tell, registry],
  );
  return Option.match(beat, {
    onNone: () => <></>,
    onSome: (at) => <Pulse beat={at} />,
  });
}

function Pulse({ beat }: { readonly beat: Beat }) {
  const reduced = useReducedMotion();
  return (
    <Progress
      label="Count-in"
      now={beat.index + 1}
      max={beat.of}
      text={`Beat ${beat.index + 1} of ${beat.of}`}
      testID="count-in"
      style={{
        position: 'absolute',
        left: 0,
        top: -18,
        display: 'flex',
        flexDirection: 'row',
        gap: 6,
      }}
    >
      {Arr.makeBy(beat.of, (m) => (
        <Mark key={m} lit={m <= beat.index} fresh={m === beat.index} reduced={reduced} />
      ))}
    </Progress>
  );
}

/** A beat's mark: the accent once lit, else the hairline's colour; the newly lit one pulses unless Reduce Motion is on. */
function Mark({
  lit,
  fresh,
  reduced,
}: {
  readonly lit: boolean;
  readonly fresh: boolean;
  readonly reduced: boolean;
}) {
  const scale = useValue(1);
  useEffect(() => {
    if (!fresh || reduced) return;
    scale.set(PULSE.from);
    void scale.setSource(Values.timing(1, { duration: PULSE.ms, easing: outQuad }));
  }, [fresh, reduced, scale]);
  const look = {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: (lit && 'var(--accent)') || 'var(--line)',
  } as const;
  if (reduced) return <div data-testid="count-in-mark" style={look} />;
  return <div data-testid="count-in-mark" motion={{ scale }} style={look} />;
}
