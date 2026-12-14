/**
 * A list of hymns, each a row of its number and title that opens the hymn:
 * virtualized, so the whole hymnal scrolls as one list. It comes back at the
 * offset the reader left it at (`offset`, kept in the app's registry), a
 * finger's drag puts the keyboard away (never a scroll alone), and a pressed
 * row is shaded. With no hymns it shows `empty`. Given the reader's `favourites`, a phone draws its rows
 * as the home list's (`lists/Rows.tsx`): grown with the text size, each
 * favourite starred; the web draws no star in a row, as v2's web.
 */

import { useAtomValue, useAtomSet } from '@effect/atom-react';
import type * as Atom from 'effect/reactivity/Atom';
import { Link, type VirtualListHandle } from 'one';
import { VirtualList } from 'one/ui';
import { Option } from 'effect';
import { useLayoutEffect, useRef } from 'react';

import type { HymnText } from '~/hymns/hymns';

import { HymnRow as StarredRow } from '../lists/Rows';
import { rowHeight } from '../lists/look';
import { useTextScale } from '../lists/scale';
import { onWeb } from './platform';

import { hymnHref } from './href';
import { PressArea } from './Press';
import { pressable } from './pressArea';
import './app.css';

/** A row's height at the default text size: one 22-point line and its padding. */
export const ROW = 44;

/**
 * A finger's drag on the list puts the keyboard away on the web, as v2's
 * (`src/reader/keyboard.ts`): the focused field loses its focus. A scroll
 * alone (a wheel, the list opening at its offset) leaves it, so the reader
 * typing in the search field keeps it; a phone's list does this itself
 * (`keyboardDismissMode`).
 */
const putKeyboardAway = () => {
  if (!onWeb) return;
  const focused = document.activeElement;
  if (focused instanceof HTMLElement) focused.blur();
};

export function HymnList({
  hymns,
  empty,
  offset,
  favourites,
}: {
  readonly hymns: ReadonlyArray<HymnText>;
  readonly empty: string;
  readonly offset: Atom.Writable<number>;
  /** A phone's rows star these; the web's star none. */
  readonly favourites?: ReadonlySet<number>;
}) {
  const scale = useTextScale();
  const source = hymns.map((hymn) => hymn.number);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const list = useRef<VirtualListHandle>(null);
  const left = useAtomValue(offset);
  const keep = useAtomSet(offset);
  const start = useRef(left);
  useLayoutEffect(() => {
    if (start.current > 0) list.current?.scrollTo({ y: start.current, animated: false });
  }, []);
  return (
    <div
      onTouchMove={putKeyboardAway}
      style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
    >
      <VirtualList
        ref={list}
        items={hymns}
        itemKey={(hymn) => String(hymn.number)}
        estimatedRowHeight={(favourites && !onWeb && rowHeight('hymn', scale)) || ROW}
        keyboardDismissMode="on-drag"
        onScrollOffsetChange={keep}
        style={{ flex: 1, minHeight: 0 }}
        empty={
          <p role="status" style={{ margin: 0, padding: 16, fontSize: 17, color: 'var(--muted)' }}>
            {empty}
          </p>
        }
        renderItem={(hymn) => {
          if (onWeb || !favourites) return <HymnRow hymn={hymn} />;
          return (
            <StarredRow
              hymn={hymn}
              source={source}
              favourite={favourites.has(hymn.number)}
              found={Option.none()}
              scale={scale}
              gutter={0}
            />
          );
        }}
      />
    </div>
  );
}

function HymnRow({ hymn }: { readonly hymn: HymnText }) {
  return (
    <Link
      href={hymnHref(hymn.number)}
      className="hymn-row"
      aria-label={`${hymn.number}, ${hymn.title}`}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: ROW,
        paddingLeft: 16,
        textDecoration: 'none',
        color: 'var(--ink)',
        ...pressable,
      }}
    >
      <span
        style={{
          minWidth: 36,
          fontSize: 17,
          lineHeight: '22px',
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          textAlign: 'right',
          color: 'var(--accent)',
        }}
      >
        {hymn.number}
      </span>
      <span
        style={{
          display: 'flex',
          flex: 1,
          alignSelf: 'stretch',
          alignItems: 'center',
          paddingRight: 16,
          fontSize: 17,
          lineHeight: '22px',
          borderBottom: '0.5px solid var(--line)',
        }}
      >
        {hymn.title}
      </span>
      <PressArea />
    </Link>
  );
}
