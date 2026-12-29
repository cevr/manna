/**
 * A phone's home list, as v2's (`src/home/Home.native.tsx`'s `TabList` over
 * `src/reader/HymnList.native.tsx`): the tab row (`TabRow`, kept as
 * `settings.home.tab`) at the list's top, then the tab's list. Sections
 * names each section over its hymns under the Recent shelf (`rowsOf`), with
 * the number rail at its right edge (`Rail`), which takes the list no further
 * than its end: a mark the list's end cannot bring to its top takes it to its
 * end (`clampedStart`, `scrollToEnd`), any other to its row
 * (`scrollToIndex`), each placed by the list's own measured rows. The list
 * draws all its rows in its first draw (`initialRowCount`), which measures
 * them: One 3 measures rows left for later a batch at a time and gives a row
 * without a height no room, and a scroll asked for meanwhile can end a
 * batch before its heights are read, its hymns then gone from the list.
 * Every other tab names its groups (`groupRowsOf`), each group's row a
 * heading that zooms out to `All at once`, and says `No hymns here yet.`
 * with none. A favourite's row is starred in every tab.
 *
 * Each tab mounts its own list and opens where the reader left it in this
 * run of the app, else where the list was when the tab was chosen
 * (`openingOffset`), no further than its end allows (`clampedStart`). A
 * topic's row stays pinned while its hymns scroll (`PinnedTopic`). Deep in
 * the list an upward scroll pins a copy of the tab row (`PinnedTabs`). A
 * topic tapped in `About this hymn` (`openAtTopic`) opens the Topics tab
 * afresh with that topic's row at the top (`topicOpening`). A
 * pinch in on the list, a tap on a group's row in every tab, or the title's VoiceOver
 * action zooms out to `All at once` (`AllAtOnce`) with the list's place
 * read then, the tile holding the player's hymn outlined (`usePlayingNumber`); the list stays mounted beneath it, out of reach. After the
 * last row the list keeps the end space over the bottom inset and the room
 * the find bar's `#` takes (`listEndSpace`, `FindRoom`). While the find
 * drums are open on a number the list goes to that hymn's first row under
 * its topic (`dialledPlace`), and stays where it is when it holds none.
 */

import { useAtom, useAtomSet, useAtomSubscribe, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useSafeAreaInsets, useWindowSize, type VirtualListHandle } from 'one';
import { Gestures, useGesture } from 'one/gestures';
import { VirtualList } from 'one/ui';
import type { Value } from 'one/values';
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import bundled from 'virtual:hymnal-indexes';

import { type Stood, Tiles, tiles as tilesAtom } from '~/home/finding';
import { groupAt, openingOffset, type TabName, tabNamed, tabsOf } from '~/home/tabs';
import { hymnAt, hymns } from '~/hymns/hymns';
import { find, Find } from '~/player/bar';
import { useFindRoom } from '~/player/context';
import { listEndSpace } from '~/reader/end';
import { shelvesOf } from '~/reader/lists';
import { clampedStart, topicStarts } from '~/reader/pin';
import { openAtTopic } from '~/reader/place';
import { GUTTER, type Mark, marksOf } from '~/reader/rail-marks';
import { groupRowsOf, type Row, rowsOf } from '~/reader/rows';
import type { HymnText } from '~/hymns/hymns';
import { useCue } from '~/feel/cue';

import { useCovered } from '../find/covered';
import { dialledPlace } from '../find/rules';
import { usePlayingNumber } from '../player/playing';
import { settings } from '../state/store';
import { AllAtOnce } from './AllAtOnce';
import { rowHeight, tabRowHeight, topicOpening } from './look';
import { pinchOf, tilesZoom } from './moves';
import { OwnTabs, PinnedTabs, type TabReveal } from './PinnedTabs';
import { PinnedTopic } from './PinnedTopic';
import { Rail } from './Rail';
import { ListRow } from './Rows';
import { TabRow } from './TabRow';

const hymnOf = (n: number) => hymnAt(String(n));

/** The home list's zoom out to `All at once` and back in, with their cues; the title's VoiceOver action zooms out through it. */
export const useZoom = (scroll: Value<number>, cover: Value<number>) => {
  const [, setTiles] = useAtom(tilesAtom);
  const tell = useCue();
  return tilesZoom(tell, setTiles, () => ({ offset: scroll.get(), cover: cover.get() }));
};

export function TabList({
  scale,
  title,
  titleHeight,
  scroll,
  reveal,
  zoom,
  enabled,
}: {
  readonly scale: number;
  /** The title over the tab row in the list's top, scrolling with the rows, and its height. */
  readonly title: ReactNode;
  readonly titleHeight: number;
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
  const playing = usePlayingNumber();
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
  const head = titleHeight + tabRowHeight(scale);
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
  const setTopic = useAtomSet(openAtTopic);
  useAtomSubscribe(
    openAtTopic,
    (topic) => {
      if (Option.isNone(topic)) return;
      setTopic(Option.none());
      show('Topics', topicOpening(tabNamed(tabs, 'Topics'), hymns, topic.value, head, scale));
      setVisit((n) => n + 1);
    },
    { immediate: true },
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
  const covered = useCovered();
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
          playing={playing}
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
        aria-hidden={Option.isSome(tilesOver) || covered}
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
          head={
            <>
              {title}
              <OwnTabs reveal={reveal}>{tabRowOf()}</OwnTabs>
            </>
          }
          headHeight={head}
          start={start}
          scroll={scroll}
          reveal={reveal}
          rail={tab.name === 'Sections'}
          onGroup={Option.some(zoom.zoomOut)}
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
  const end = listEndSpace(insets.bottom, useFindRoom());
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
    onNone: () => 0,
    onSome: (at) => clampedStart(at, rows, headHeight, heightOf, end, viewport, 0),
  });
  const pending = useRef(Option.isSome(start) && opening > 0);
  /**
   * The list opens at `start`: its row at the top (`scrollToIndex`), or
   * at its end where the rows after it are fewer than a screen
   * (`clampedStart`). It goes there again each frame until it reports
   * standing there or the reader scrolls it.
   */
  const place = () => {
    if (!pending.current || Option.isNone(start)) return;
    if (opening < start.value - 0.5) list.current?.scrollToEnd({ animated: false });
    else
      list.current?.scrollToIndex({
        index: rowAt(rows, headHeight, heightOf, opening),
        animated: false,
      });
  };
  const ending = useRef(0);
  /** The rail's end: the list goes to its end again each frame while the rows below are measured, until the reader scrolls it or the rail picks another mark. */
  const toEnd = () => {
    cancelAnimationFrame(ending.current);
    let frames = 0;
    const again = () => {
      list.current?.scrollToEnd({ animated: false });
      frames += 1;
      if (frames < placeFrames) ending.current = requestAnimationFrame(again);
    };
    again();
  };
  useEffect(() => () => cancelAnimationFrame(ending.current), []);
  const dialled = useAtomValue(find);
  useEffect(() => {
    if (!Find.$is('Open')(dialled)) return;
    for (const at of Option.toArray(dialledPlace(rows, headHeight, heightOf, dialled.number))) {
      cancelAnimationFrame(ending.current);
      pending.current = false;
      list.current?.scrollToIndex({
        index: at.index,
        viewOffset: reveal.cover.get() + at.under,
        animated: false,
      });
    }
  }, [dialled, rows, headHeight, scale]);
  useLayoutEffect(() => {
    let frames = 0;
    let frame = 0;
    if (pending.current) {
      reveal.jump(opening);
      scroll.set(opening);
    }
    const again = () => {
      place();
      frames += 1;
      if (pending.current && frames < placeFrames) frame = requestAnimationFrame(again);
    };
    again();
    return () => cancelAnimationFrame(frame);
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
        initialRowCount={rows.length}
        keyboardDismissMode="on-drag"
        scrollOffset={scroll}
        onScroll={(event) => {
          if (event.userInitiated) {
            cancelAnimationFrame(ending.current);
            reveal.touch();
          }
          if (event.userInitiated || Math.abs(event.offset.y - opening) < 1)
            pending.current = false;
        }}
        header={
          <div style={{ display: 'flex', flexDirection: 'column', height: headHeight }}>{head}</div>
        }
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
          rest={0}
          top={headHeight}
          bottom={end}
          scale={scale}
          quiet={quiet}
          felt={felt}
          onMark={(mark) => {
            const at = Math.max(0, mark.offset - reveal.cover.get());
            if (at > clampedStart(at, rows, headHeight, heightOf, end, viewport, 0) + 0.5) {
              toEnd();
              return;
            }
            cancelAnimationFrame(ending.current);
            list.current?.scrollToIndex({
              index: rowAt(rows, headHeight, heightOf, mark.offset),
              viewOffset: reveal.cover.get(),
              animated: false,
            });
          }}
        />
      )}
    </div>
  );
}

/** How many frames a list opened at a place goes there again while its rows are measured. */
const placeFrames = 30;

/** The row at the list's top at offset `at`: the first whose top is at or below it, so a list opened there draws that row first. */
const rowAt = <Hymn,>(
  rows: ReadonlyArray<Row<Hymn>>,
  top: number,
  heightOf: (kind: Row<Hymn>['kind']) => number,
  at: number,
): number => {
  let y = top;
  for (const [index, row] of rows.entries()) {
    if (y >= at - 0.5) return index;
    y += heightOf(row.kind);
  }
  return rows.length - 1;
};
