/**
 * The phone's home list's rows, as v2 draws them
 * (`src/reader/HymnList.native.tsx`): a topic's row, quiet on the ground, a
 * heading; a home tab's group row, a heading a tap zooms out to every
 * group at once; a shelf's header, `See all ›`, a button that opens the
 * shelf's screen; and a hymn's row, a link with its number, its title and,
 * for a favourite, a star after it. Each kind has one height at the
 * reader's text size (`rowHeight`), and each ends `gutter` before the right
 * edge, clear of the rail.
 */

import { useAtomSet } from '@effect/atom-react';
import { Option } from 'effect';
import { Link } from 'one';
import type { CSSProperties } from 'one/jsx';

import type { HymnText } from '~/hymns/hymns';
import { pagesFrom } from '~/reader/place';
import type { Row } from '~/reader/rows';

import { hymnHref } from '../ui/href';
import './lists.css';
import { hymnLine, rowHeight, topicLine } from './look';

const topicBox = (scale: number, gutter: number): CSSProperties => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxSizing: 'border-box',
  height: rowHeight('topic', scale),
  marginRight: gutter,
  paddingLeft: 16,
  paddingRight: 16,
  backgroundColor: 'var(--ground)',
  borderBottom: '0.5px solid var(--line)',
});

const topicWords = (scale: number): CSSProperties => ({
  fontSize: 15 * scale,
  lineHeight: `${Math.ceil(topicLine * scale)}px`,
  fontWeight: 600,
  color: 'var(--muted)',
  textSizeAdjust: 'none',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

/** A topic's row: its name, a heading. */
export function TopicRow({
  name,
  scale,
  gutter,
}: {
  readonly name: string;
  readonly scale: number;
  readonly gutter: number;
}) {
  return (
    <div role="heading" aria-level={2} aria-label={name} style={topicBox(scale, gutter)}>
      <span style={topicWords(scale)}>{name}</span>
    </div>
  );
}

/** A home tab's group row: a heading named by its group that a tap zooms out to `All at once`. */
export function GroupHeader({
  name,
  scale,
  gutter,
  onPress,
}: {
  readonly name: string;
  readonly scale: number;
  readonly gutter: number;
  readonly onPress: () => void;
}) {
  return (
    <div
      role="heading"
      aria-level={2}
      aria-label={name}
      aria-description="Shows every group at once"
      className="list-press"
      onClick={onPress}
      style={topicBox(scale, gutter)}
    >
      <span style={topicWords(scale)}>{name}</span>
    </div>
  );
}

/** A shelf's header: its name, and `See all ›`, a button opening the shelf's own screen. */
export function ShelfHeader({
  name,
  href,
  scale,
  gutter,
}: {
  readonly name: string;
  readonly href: '/recent';
  readonly scale: number;
  readonly gutter: number;
}) {
  return (
    <Link
      href={href}
      role="button"
      aria-label={`${name}, see all`}
      className="list-press"
      style={{ ...topicBox(scale, gutter), textDecoration: 'none' }}
    >
      <span style={topicWords(scale)}>{name}</span>
      <span
        style={{
          fontSize: 15 * scale,
          lineHeight: `${Math.ceil(topicLine * scale)}px`,
          color: 'var(--accent)',
          textSizeAdjust: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        See all ›
      </span>
    </Link>
  );
}

/** A hymn row's name as VoiceOver reads it: its number and title, then `favourite` when it is one. */
export const rowName = (hymn: HymnText, favourite: boolean): string =>
  [`${hymn.number}, ${hymn.title}`, ...['favourite'].filter(() => favourite)].join(', ');

/**
 * A hymn's row: a link that pushes its hymn, first handing the pager the
 * hymns of its list (`source`). A favourite's row ends with a star at the
 * number's size after its title, so a long title's ellipsis comes before
 * it; the star is hidden from VoiceOver, whose name for the row ends
 * `favourite`.
 */
export function HymnRow({
  hymn,
  source,
  favourite,
  scale,
  gutter,
}: {
  readonly hymn: HymnText;
  readonly source: ReadonlyArray<number>;
  readonly favourite: boolean;
  readonly scale: number;
  readonly gutter: number;
}) {
  const pageFrom = useAtomSet(pagesFrom);
  const words: CSSProperties = {
    fontSize: 17 * scale,
    lineHeight: `${Math.ceil(hymnLine * scale)}px`,
    textSizeAdjust: 'none',
  };
  return (
    <Link
      href={hymnHref(hymn.number)}
      aria-label={rowName(hymn, favourite)}
      className="list-press"
      onClick={() => pageFrom(Option.some(source))}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        boxSizing: 'border-box',
        height: rowHeight('hymn', scale),
        marginRight: gutter,
        paddingLeft: 16,
        textDecoration: 'none',
        color: 'var(--ink)',
        backgroundColor: 'var(--ground)',
      }}
    >
      <span
        style={{
          ...words,
          minWidth: 36,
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
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          flex: 1,
          minWidth: 0,
          alignSelf: 'stretch',
          paddingRight: 16,
          borderBottom: '0.5px solid var(--line)',
        }}
      >
        <span
          style={{
            ...words,
            flex: 1,
            minWidth: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {hymn.title}
        </span>
        {favourite && (
          <span aria-hidden style={{ ...words, color: 'var(--accent)' }}>
            ★
          </span>
        )}
      </span>
    </Link>
  );
}

/** The row `row` draws: a topic's or group's heading, a shelf's header, or a hymn's row. */
export function ListRow({
  row,
  scale,
  gutter,
  onGroup,
}: {
  readonly row: Row<HymnText>;
  readonly scale: number;
  readonly gutter: number;
  readonly onGroup: Option.Option<() => void>;
}) {
  if (row.kind === 'topic')
    return Option.match(onGroup, {
      onNone: () => <TopicRow name={row.name} scale={scale} gutter={gutter} />,
      onSome: (press) => (
        <GroupHeader name={row.name} scale={scale} gutter={gutter} onPress={press} />
      ),
    });
  if (row.kind === 'shelf')
    return <ShelfHeader name={row.name} href="/recent" scale={scale} gutter={gutter} />;
  return (
    <HymnRow
      hymn={row.hymn}
      source={row.source}
      favourite={row.favourite}
      scale={scale}
      gutter={gutter}
    />
  );
}
