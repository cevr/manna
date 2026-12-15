/**
 * `All at once`, as v2's (`src/home/AllAtOnce.tsx`): the home list zoomed
 * out to a tile per group of the tab in use (`tilesFor`), two a row, over
 * the list. A tile shows its group's name in two lines at most and its count
 * in one, each ended by an ellipsis where the text size cuts it (v2's
 * `numberOfLines`), and a
 * strip of where they lie from hymn 1 to 695 (hidden from VoiceOver, which
 * reads the tile's name, `tileName`). A tap on a tile zooms back in with
 * that group's row at the list's top (`onPick`); `Done`, or a pinch out on
 * the tiles, zooms back in where the list was (`onClose`). The tiles open
 * with the group at the list's top (`at`) in their first row. The zoom out
 * grows the tiles in from 1.06 in `tileTimes.in` (180 ms), and the zoom in
 * fades them out to 1.06 in `tileTimes.out` (140 ms); with Reduce Motion on
 * they cross-fade in `tileTimes.fade` (150 ms). The tiles end in the space
 * a list keeps over the home indicator (`listEndSpace`), as v2's `ListEnd`.
 */

import { useReducedMotion, useSafeAreaInsets, useWindowSize } from 'one';
import { Gestures, useGesture } from 'one/gestures';
import { Scroll } from 'one/ui';
import { useValue, Values } from 'one/values';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import type { ScrollHandle } from 'one';

import { type Tab, tileCount, tileName, tilesFor, type Tile } from '~/home/tabs';
import { listEndSpace } from '~/reader/end';

import { PressArea } from '../ui/Press';
import { pressable } from '../ui/pressArea';
import './lists.css';
import {
  countLine,
  nameLine,
  stripHeight,
  tileGap,
  tileHeight,
  tilePadding,
  tileRowOffset,
} from './look';
import { pinchOf } from './moves';
import { tilesMotion } from './timing';

export function AllAtOnce({
  tab,
  at,
  scale,
  playing,
  closing,
  onPick,
  onClose,
  onGone,
}: {
  readonly tab: Tab;
  /** The tile of the group at the list's top. */
  readonly at: number;
  readonly scale: number;
  /** The number of the hymn the player has, 0 while idle. */
  readonly playing: number;
  /** The zoom in has begun: the tiles fade out, then `onGone`. */
  readonly closing: boolean;
  readonly onPick: (index: number) => void;
  readonly onClose: () => void;
  readonly onGone: () => void;
}) {
  const reduced = useReducedMotion();
  const tiles = useMemo(() => tilesFor(tab, playing), [tab, playing]);
  const height = tileHeight(scale);
  const end = listEndSpace(useSafeAreaInsets().bottom, 0);
  const width = (useWindowSize().width - 2 * 16 - tileGap) / 2;
  const opacity = useValue(0);
  const zoom = useValue(tilesMotion(reduced, 'in').from);
  useEffect(() => {
    const way = tilesMotion(reduced, (closing && 'out') || 'in');
    const end = { opacity: Number(!closing), zoom: (closing && way.from) || 1 };
    void zoom.setSource(Values.timing(end.zoom, { duration: way.duration }));
    void opacity.setSource(Values.timing(end.opacity, { duration: way.duration })).then(() => {
      if (closing) onGone();
    });
  }, [closing]);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const grid = useRef<ScrollHandle>(null);
  useLayoutEffect(() => {
    grid.current?.scrollTo({ x: 0, y: tileRowOffset(at, scale), animated: false });
  }, []);
  const pinch = useMemo(() => pinchOf('zoomIn', onClose), [onClose]);
  const pinchRef = useGesture(
    Gestures.pinch({
      enabled: !closing,
      onBegin: () => pinch.begin(0),
      onChange: (event) => pinch.change(event.scale, event.durationMs),
      onEnd: (event, success) => pinch.end(event.scale, !success),
    }),
  );
  return (
    <div
      ref={pinchRef}
      aria-modal
      motion={{ opacity, scale: zoom }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--ground)',
        pointerEvents: (closing && 'none') || 'auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: 16,
          paddingRight: 8,
          paddingTop: 11,
          paddingBottom: 11,
        }}
      >
        <h2
          style={{
            flex: 1,
            margin: 0,
            fontSize: 17,
            lineHeight: '22px',
            fontWeight: 600,
            color: 'var(--ink)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {`${tab.name}, all at once`}
        </h2>
        <button
          type="button"
          aria-label="Done"
          className="fade-press"
          onClick={onClose}
          style={{
            minHeight: 44,
            minWidth: 44,
            margin: 0,
            paddingLeft: 8,
            paddingRight: 8,
            borderWidth: 0,
            backgroundColor: 'transparent',
            fontFamily: 'inherit',
            fontSize: 17,
            lineHeight: '22px',
            fontWeight: 600,
            color: 'var(--accent)',
          }}
        >
          Done
        </button>
      </div>
      <Scroll ref={grid} style={{ flex: 1, minHeight: 0 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: tileGap,
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          {tiles.map((tile) => (
            <TileView
              key={tile.index}
              tile={tile}
              height={height}
              width={width}
              scale={scale}
              onPress={() => onPick(tile.index)}
            />
          ))}
        </div>
        {tiles.length === 0 && (
          <p style={{ margin: 0, padding: 16, fontSize: 15, color: 'var(--muted)' }}>
            No hymns here yet.
          </p>
        )}
        <div aria-hidden style={{ height: end, flexShrink: 0 }} />
      </Scroll>
    </div>
  );
}

/** One group's tile: its name, its count, its strip; outlined in the accent when it holds the playing hymn. */
function TileView({
  tile,
  height,
  width,
  scale,
  onPress,
}: {
  readonly tile: Tile;
  readonly height: number;
  readonly width: number;
  readonly scale: number;
  readonly onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={tileName(tile)}
      className="fade-press"
      onClick={onPress}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        boxSizing: 'border-box',
        height,
        width,
        margin: 0,
        padding: tilePadding,
        borderRadius: 12,
        border: '2px solid',
        borderColor: (tile.playing && 'var(--accent)') || 'transparent',
        backgroundColor: 'var(--soft)',
        textAlign: 'left',
        fontFamily: 'inherit',
        ...pressable,
      }}
    >
      <span
        style={{
          fontSize: 15 * scale,
          lineHeight: `${Math.ceil(nameLine * scale)}px`,
          maxHeight: 2 * Math.ceil(nameLine * scale),
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: 2,
          lineClamp: 2,
          textOverflow: 'ellipsis',
          overflowWrap: 'anywhere',
          fontWeight: 600,
          color: 'var(--ink)',
          textSizeAdjust: 'none',
        }}
      >
        {tile.name}
      </span>
      <span
        style={{
          fontSize: 13 * scale,
          lineHeight: `${Math.ceil(countLine * scale)}px`,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          color: 'var(--muted)',
          textSizeAdjust: 'none',
        }}
      >
        {tileCount(tile)}
      </span>
      <span
        aria-hidden
        style={{
          position: 'relative',
          display: 'block',
          height: stripHeight,
          borderRadius: stripHeight / 2,
          overflow: 'hidden',
          backgroundColor: 'var(--line)',
        }}
      >
        {tile.spans.map((span) => (
          <span
            key={span.start}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${span.start * 100}%`,
              width: `${(span.end - span.start) * 100}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        ))}
      </span>
      <PressArea look="fade" />
    </button>
  );
}
