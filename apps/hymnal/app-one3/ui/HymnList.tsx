/**
 * A list of hymns, each a row of its number and title that opens the hymn:
 * virtualized, so the whole hymnal scrolls as one list. It comes back at the
 * offset the reader left it at (`offset`, kept in the app's registry), a
 * drag puts the keyboard away, and a pressed row is shaded. With no hymns
 * it shows `empty`.
 */

import { useAtomValue, useAtomSet } from '@effect/atom-react';
import type * as Atom from 'effect/reactivity/Atom';
import { Link, type VirtualListHandle } from 'one';
import { VirtualList } from 'one/ui';
import { useLayoutEffect, useRef } from 'react';

import type { HymnText } from '~/hymns/hymns';

import { hymnHref } from './href';
import './app.css';

/** A row's height at the default text size: one 22-point line and its padding. */
export const ROW = 44;

export function HymnList({
  hymns,
  empty,
  offset,
}: {
  readonly hymns: ReadonlyArray<HymnText>;
  readonly empty: string;
  readonly offset: Atom.Writable<number>;
}) {
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const list = useRef<VirtualListHandle>(null);
  const left = useAtomValue(offset);
  const keep = useAtomSet(offset);
  const start = useRef(left);
  useLayoutEffect(() => {
    if (start.current > 0) list.current?.scrollTo({ y: start.current, animated: false });
  }, []);
  return (
    <VirtualList
      ref={list}
      items={hymns}
      itemKey={(hymn) => String(hymn.number)}
      estimatedRowHeight={ROW}
      keyboardDismissMode="on-drag"
      onScrollOffsetChange={keep}
      style={{ flex: 1, minHeight: 0 }}
      empty={
        <p role="status" style={{ margin: 0, padding: 16, fontSize: 17, color: 'var(--muted)' }}>
          {empty}
        </p>
      }
      renderItem={(hymn) => <HymnRow hymn={hymn} />}
    />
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
    </Link>
  );
}
