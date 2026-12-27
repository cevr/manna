/**
 * The home list's tab row pinned over the list's top once the reader
 * scrolls up deep in the list, sent away by a downward scroll (v2's
 * `src/home/PinnedTabs.tsx` over `src/home/reveal.ts`): a layer on the
 * ground, so the rows pass under it and the list's content and offset never
 * move for it. A run of `travel` (8) points one way turns it; it slides in
 * or out in `revealTimes.slide` (200 ms, eased out), and with Reduce Motion
 * on it fades in place in `revealTimes.fade` (150 ms). At or above the
 * resting place (`rest`) the list's own row shows and the pinned one is
 * hidden at once. A tab chosen or a tile picked moves the list for the app
 * (`jump`), which turns nothing and holds the row until the reader's finger
 * meets the list (`touch`). While hidden it is untouchable and hidden from
 * assistive technology. Its tabs slide inside a row that stands still at the
 * list's top, as v2's do, so iOS never leaves it blurred under the status bar.
 */

import { useReducedMotion } from 'one';
import { useDerive, useDeriveFields, useValue, Values, type Value } from 'one/values';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import {
  hidden,
  inReach,
  jumped,
  type Reveal,
  revealAt,
  shownHeight,
  touched,
} from '~/home/reveal';

import { revealMotion } from './timing';

/** The pinned tab row's turn and cover, read from the list's offset. */
export interface TabReveal {
  readonly state: { current: Reveal };
  /** How far the row slid in: 0 hidden to 1 shown. */
  readonly progress: Value<number>;
  /** How many points of the list's top the row covers (`shownHeight`). */
  readonly cover: Value<number>;
  /** 1 while the row is shown and takes touches (`inReach`), else 0. */
  readonly reach: Value<number>;
  readonly rest: number;
  readonly height: number;
  readonly reduced: boolean;
  readonly scroll: Value<number>;
  /** Moves the list to `at` for the app: turns nothing, and holds the row. */
  readonly jump: (at: number) => void;
  /** The reader's finger met the list, by its press or by the scroll it makes (on iOS One gives the page around a list no press): the next run counts from where it stands. */
  readonly touch: () => void;
}

export function useTabReveal(scroll: Value<number>, rest: number, height: number): TabReveal {
  const reduced = useReducedMotion();
  const state = useRef(hidden(rest));
  const progress = useValue(0);
  const reach = useValue(0);
  useEffect(
    () =>
      scroll.subscribe(() => {
        const now = scroll.get();
        const next = revealAt(state.current, now, rest);
        if (!next.held && now <= rest) {
          if (progress.get() !== 0) progress.set(0);
        } else if (next.shown !== state.current.shown) {
          void progress.setSource(Values.timing(Number(next.shown), revealMotion(reduced)));
        }
        state.current = next;
        reach.set(Number(inReach(next, now, rest)));
      }),
    [scroll, rest, progress, reach, reduced],
  );
  const cover = useDerive(() => {
    const p = progress.get();
    if (reduced) return shownHeight(Math.ceil(p), height, scroll.get(), rest);
    return shownHeight(p, height, scroll.get(), rest);
  }, [progress, reduced, height, scroll, rest]);
  return {
    state,
    progress,
    cover,
    reach,
    rest,
    height,
    reduced,
    scroll,
    jump: (at) => {
      state.current = jumped(state.current, at);
    },
    touch: () => {
      const next = touched(state.current, scroll.get(), rest);
      if (state.current.shown && !next.shown) progress.set(0);
      state.current = next;
      reach.set(Number(inReach(next, scroll.get(), rest)));
    },
  };
}

/** Whether the pinned row is shown and takes touches. */
function usePinned(reveal: TabReveal): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => reveal.reach.subscribe(() => setShown(reveal.reach.get() === 1)), [reveal.reach]);
  return shown;
}

/**
 * The tab row in the list's head, which the list keeps mounted however far it
 * is scrolled: hidden from assistive technology while its pinned copy is
 * shown, so the tabs are read once, and once it is scrolled whole above the
 * list's top, where a press could not reach it.
 */
export function OwnTabs({
  reveal,
  children,
}: {
  readonly reveal: TabReveal;
  readonly children: ReactNode;
}) {
  const { scroll, rest, height } = reveal;
  const pinned = usePinned(reveal);
  const [above, setAbove] = useState(false);
  useEffect(
    () => scroll.subscribe(() => setAbove(scroll.get() >= rest + height)),
    [scroll, rest, height],
  );
  return <div aria-hidden={pinned || above}>{children}</div>;
}

/** The pinned layer (`shown-tabs`): `children` draws the tab row, its tabs sliding by `slide`. */
export function PinnedTabs({
  reveal,
  children,
}: {
  readonly reveal: TabReveal;
  readonly children: (slide: Value<number>) => ReactNode;
}) {
  const shown = usePinned(reveal);
  const place = useDeriveFields(() => {
    const layer = reveal.cover.get() - reveal.height;
    return {
      layer,
      steady: -layer,
      opacity: Number(!reveal.reduced) || reveal.progress.get(),
    };
  }, [reveal]);
  return (
    <div
      data-testid="shown-tabs"
      aria-hidden={!shown}
      motion={{ translateY: place.layer, opacity: place.opacity }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: reveal.height,
        overflow: 'hidden',
        backgroundColor: 'var(--ground)',
        pointerEvents: (shown && 'auto') || 'none',
      }}
    >
      <div motion={{ translateY: place.steady }} style={{ height: reveal.height }}>
        {children(place.layer)}
      </div>
    </div>
  );
}
