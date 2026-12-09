/**
 * A phone's home list, as v2's (`src/home/Home.native.tsx`'s `TabList` over
 * `src/reader/HymnList.native.tsx`): the tab row (`TabRow`, kept as
 * `settings.home.tab`) at the list's top, then the tab's list. Sections
 * names each section over its hymns under the Recent shelf (`rowsOf`), with
 * the number rail at its right edge (`Rail`); every other tab names its
 * groups (`groupRowsOf`), each group's row a heading that zooms out to
 * `All at once`, and says `No hymns here yet.` with none. A favourite's row
 * is starred in every tab.
 *
 * Each tab mounts its own list and opens where the reader left it in this
 * run of the app, else where the list was when the tab was chosen
 * (`openingOffset`), no further than its end allows (`clampedStart`). A
 * topic's row stays pinned while its hymns scroll (`PinnedTopic`). Deep in
 * the list an upward scroll pins a copy of the tab row (`PinnedTabs`). A
 * pinch in on the list, a tap on a group's row, or the title's VoiceOver
 * action zooms out to `All at once` (`AllAtOnce`) with the list's place
 * read then; the list stays mounted beneath it, out of reach. After the
 * last row the list keeps the end space over the bottom inset (`ListEnd`).
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useSafeAreaInsets, useWindowSize, type VirtualListHandle } from 'one';
import { Gestures, useGesture } from 'one/gestures';
import { VirtualList } from 'one/ui';
import type { Value } from 'one/values';
import { type ReactNode, useLayoutEffect, useMemo, useRef, useState } from 'react';

import bundled from 'virtual:hymnal-indexes';

import { showTiles, type Stood, Tiles, tiles as tilesAtom } from '~/home/finding';
import { groupAt, openingOffset, type TabName, tabNamed, tabsOf } from '~/home/tabs';
import { hymnAt, hymns } from '~/hymns/hymns';
import { listEndSpace } from '~/reader/end';
import { shelvesOf } from '~/reader/lists';
import { clampedStart, topicStarts } from '~/reader/pin';
import { GUTTER, type Mark, marksOf } from '~/reader/rail-marks';
import { groupRowsOf, type Row, rowsOf } from '~/reader/rows';
import type { HymnText } from '~/hymns/hymns';
import { useCue } from '~/feel/cue';

import { settings } from '../state/store';
import { AllAtOnce } from './AllAtOnce';
import { rowHeight, tabRowHeight } from './look';
import { pinchOf, zoomOf } from './moves';
import { PinnedTabs, type TabReveal } from './PinnedTabs';
import { PinnedTopic } from './PinnedTopic';
import { Rail } from './Rail';
import { ListRow } from './Rows';
import { TabRow } from './TabRow';

const hymnOf = (n: number) => hymnAt(String(n));

/** The home list's zoom out to `All at once` and back in, with their cues; the title's VoiceOver action zooms out through it. */
export const useZoom = (scroll: Value<number>, cover: Value<number>) => {
  const [, setTiles] = useAtom(tilesAtom);
  const tell = useCue();
  return zoomOf(
    tell,
    () => setTiles((state) => showTiles(state, { offset: scroll.get(), cover: cover.get() })),
    () => setTiles(Tiles.Hidden()),
  );
};

export function TabList({
  scale,
  scroll,
  reveal,
  zoom,
  enabled,
}: {
  readonly scale: number;
  readonly scroll: Value<number>;
  readonly reveal: TabReveal;
  readonly zoom: ReturnType<typeof useZoom>;
  /** Whether the list takes a pinch: off while search shows over it. */
  readonly enabled: boolean;
}) {
  const [chosen, setChosen] = useAtom(settings.home.tab);
  const favourites = useAtomValue(settings.lists.favourites);
  const recent = useAtomValue(settings.lists.recent);
  const shown = useAtomValue(tilesAtom);
  const tabs = useMemo(
    () => tabsOf({ hymns, favourites, recent, indexes: bundled }),
    [favourites, recent],
  );
  const tab = tabNamed(tabs, chosen);
  const shelves = useMemo(() => shelvesOf(recent, hymnOf), [recent]);
  const starred = useMemo(() => new Set(favourites), [favourites]);
  const kept = useRef(new Map<TabName, number>());
  const [start, setStart] = useState(Option.none<number>());
  const [visit, setVisit] = useState(0);
  const [leaving, setLeaving] = useState(Option.none<Stood>());
  const head = tabRowHeight(scale);
  const show = (name: TabName, at: number) => {
    kept.current.set(tab.name, scroll.get());
    reveal.jump(at);
    scroll.set(at);
    setStart(Option.some(at));
    setChosen(name);
  };
  const choose = (name: TabName) => show(name, openingOffset(kept.current, name, scroll.get()));
  const tabRowOf = (slide?: Value<number>) => (
    <TabRow
      names={tabs.map((t) => t.name)}
      selected={tab.name}
      onSelect={choose}
      scale={scale}
      {...(slide && { slide })}
    />
  );
  const { rows, sticky } = useMemo(() => {
    if (tab.name === 'Sections') return rowsOf(hymns, shelves, starred);
    return groupRowsOf(tab.name, tab.groups, hymns, starred);
  }, [tab, shelves, starred]);
  const zoomed = Option.liftPredicate(shown, Tiles.$is('Shown'));
  const pinch = useMemo(() => pinchOf('zoomOut', zoom.zoomOut), [zoom]);
  const pinchRef = useGesture(
    Gestures.pinch({
      enabled: enabled && Option.isNone(zoomed),
      simultaneousWith: [Gestures.scroll],
      onBegin: () => pinch.begin(0),
      onChange: (event) => pinch.change(event.scale, event.durationMs),
      onEnd: (event, success) => pinch.end(event.scale, !success),
    }),
  );
  const stood = Option.map(zoomed, (state) => state.stood);
  const close = () => {
    setLeaving(stood);
    zoom.zoomIn();
  };
  const tilesOver = Option.map(
    Option.orElse(stood, () => leaving),
    (at) => {
      const groups = topicStarts(rows, head, (kind) => rowHeight(kind, scale));
      const pick = (index: number) => {
        close();
        show(tab.name, groups[index] ?? 0);
        setVisit((n) => n + 1);
      };
      return (
        <AllAtOnce
          tab={tab}
          at={groupAt(groups, at.offset, at.cover)}
          scale={scale}
          playing={0}
          closing={Option.isNone(stood)}
          onPick={pick}
          onClose={close}
          onGone={() => setLeaving(Option.none())}
        />
      );
    },
  );
  return (
    <>
      <div
        ref={pinchRef}
        aria-hidden={Option.isSome(tilesOver)}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
          pointerEvents: (Option.isSome(tilesOver) && 'none') || 'auto',
        }}
      >
        <GroupedList
          key={`${tab.name}:${visit}`}
          rows={rows}
          sticky={sticky}
          scale={scale}
          head={tabRowOf()}
          headHeight={head}
          start={start}
          scroll={scroll}
          reveal={reveal}
          rail={tab.name === 'Sections'}
          onGroup={Option.liftPredicate(zoom.zoomOut, () => tab.name !== 'Sections')}
          empty="No hymns here yet."
        />
        <PinnedTabs reveal={reveal}>{tabRowOf}</PinnedTabs>
      </div>
      {Option.getOrNull(tilesOver)}
    </>
  );
}

/** The tab's list, its pinned topic and its rail: v2's `HymnList.native.tsx` for a home tab. */
function GroupedList({
  rows,
  sticky,
  scale,
  head,
  headHeight,
  start,
  scroll,
  reveal,
  rail,
  onGroup,
  empty,
}: {
  readonly rows: ReadonlyArray<Row<HymnText>>;
  readonly sticky: ReadonlyArray<number>;
  readonly scale: number;
  readonly head: ReactNode;
  readonly headHeight: number;
  readonly start: Option.Option<number>;
  readonly scroll: Value<number>;
  readonly reveal: TabReveal;
  readonly rail: boolean;
  readonly onGroup: Option.Option<() => void>;
  readonly empty: string;
}) {
  const insets = useSafeAreaInsets();
  const viewport = useWindowSize().height;
  const heightOf = (kind: Row<HymnText>['kind']) => rowHeight(kind, scale);
  const end = listEndSpace(insets.bottom, 0);
  const names = useMemo(
    () =>
      sticky.flatMap((i) =>
        rows.slice(i, i + 1).flatMap((row) => (row.kind === 'topic' && [row.name]) || []),
      ),
    [rows, sticky],
  );
  const starts = useMemo(() => topicStarts(rows, headHeight, heightOf), [rows, headHeight, scale]);
  const marks: ReadonlyArray<Mark> = useMemo(
    () => (rail && marksOf(rows, headHeight, heightOf)) || [],
    [rows, headHeight, scale, rail],
  );
  const gutter = GUTTER * Math.min(1, marks.length);
  const quiet = useRef(false);
  const felt = useRef(-1);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const list = useRef<VirtualListHandle>(null);
  const opening = Option.match(start, {
    onNone: () => reveal.rest,
    onSome: (at) => clampedStart(at, rows, headHeight, heightOf, end, viewport, reveal.rest),
  });
  useLayoutEffect(() => {
    if (opening > 0) list.current?.scrollTo({ y: opening, animated: false });
  }, []);
  return (
    <div
      onPointerDown={reveal.touch}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        width: '100%',
      }}
    >
      <VirtualList
        ref={list}
        items={rows}
        itemKey={(row) => row.key}
        measurement="exact"
        keyboardDismissMode="on-drag"
        scrollOffset={scroll}
        header={<div style={{ height: headHeight }}>{head}</div>}
        footer={<div data-testid="list-end" style={{ height: end }} />}
        style={{ flex: 1, minHeight: 0 }}
        empty={
          <p style={{ margin: 0, padding: 16, fontSize: 17, color: 'var(--muted)' }}>{empty}</p>
        }
        renderItem={(row) => <ListRow row={row} scale={scale} gutter={gutter} onGroup={onGroup} />}
      />
      {names.length > 0 && (
        <PinnedTopic
          names={names}
          starts={starts}
          height={rowHeight('topic', scale)}
          scale={scale}
          scroll={scroll}
          cover={reveal.cover}
          onPress={onGroup}
          quiet={quiet}
          felt={felt}
          gutter={gutter}
        />
      )}
      {marks.length > 0 && (
        <Rail
          marks={marks}
          sections={names}
          scroll={scroll}
          rest={reveal.rest}
          top={headHeight - reveal.rest}
          bottom={end}
          scale={scale}
          quiet={quiet}
          felt={felt}
          onMark={(mark) =>
            list.current?.scrollTo({
              y: Math.max(0, mark.offset - reveal.cover.get()),
              animated: false,
            })
          }
        />
      )}
    </div>
  );
}
