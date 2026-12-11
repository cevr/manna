/**
 * The topic row pinned at the list's top, as v2's `PinnedTopic`
 * (`src/reader/HymnList.native.tsx`): every topic's row stacked in a strip
 * one row tall, moved from the list's offset (`pinnedAt`) without a React
 * render, so the topic whose hymns pass under the top shows, pushed up as the
 * next topic's row meets it. Under the pinned tab row (`cover`) its line is
 * that row's bottom. Screen readers read the list's own topic rows, so the
 * copy is hidden from them. With `onPress` a tap on the shown copy is a tap
 * on its group's row; with none, and while no topic is pinned, touches pass
 * through it to the list. A topic taking the pin gives a `section` cue with
 * its place, unless the rail is held or felt it (`pinMoved`).
 */

import { Option } from 'effect';
import { useEffect, useRef, useState } from 'react';
import { useDeriveFields, type Value } from 'one/values';

import { useCue } from '~/feel/cue';
import { pinnedAt } from '~/reader/pin';

import { TopicRow } from './Rows';
import { pinMoved } from './moves';

export function PinnedTopic({
  names,
  starts,
  height,
  scale,
  scroll,
  cover,
  onPress,
  quiet,
  felt,
  gutter,
}: {
  readonly names: ReadonlyArray<string>;
  readonly starts: ReadonlyArray<number>;
  readonly height: number;
  readonly scale: number;
  readonly scroll: Value<number>;
  readonly cover: Value<number>;
  readonly onPress: Option.Option<() => void>;
  /** Held true while the rail is held: the pin gives no cue of its own then. */
  readonly quiet: { current: boolean };
  /** The topic last felt, by its place: the rail's own, so the pin does not feel it again. */
  readonly felt: { current: number };
  readonly gutter: number;
}) {
  const place = useDeriveFields(() => {
    const pinned = pinnedAt(starts, scroll.get(), height, cover.get());
    return {
      index: pinned.index,
      top: cover.get() + pinned.y,
      strip: -Math.max(0, pinned.index) * height,
      opacity: Math.min(1, pinned.index + 1),
    };
  }, [starts, height, scroll, cover]);
  const tell = useCue();
  const [shown, setShown] = useState(false);
  const before = useRef(place.index.get());
  useEffect(
    () =>
      place.index.subscribe(() => {
        const now = place.index.get();
        if (now === before.current) return;
        felt.current = pinMoved(tell, before.current, now, felt.current, quiet.current);
        before.current = now;
        setShown(now >= 0);
      }),
    [place.index, tell, felt, quiet],
  );
  const press = Option.filter(onPress, () => shown);
  return (
    <div
      aria-hidden
      motion={{ translateY: place.top, opacity: place.opacity }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: gutter,
        height,
        overflow: 'hidden',
        pointerEvents: Option.match(press, { onNone: () => 'none', onSome: () => 'auto' }),
      }}
      onClick={() => Option.map(press, (p) => p())}
    >
      <div motion={{ translateY: place.strip }}>
        {names.map((name, i) => (
          <TopicRow key={i} name={name} scale={scale} gutter={0} />
        ))}
      </div>
    </div>
  );
}
