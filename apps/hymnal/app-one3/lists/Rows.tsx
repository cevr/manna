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

import type { Opening } from '~/home/opening';
import type { HymnText } from '~/hymns/hymns';
import { pagesFrom } from '~/reader/place';
import type { Row } from '~/reader/rows';

import { hymnHref } from '../ui/href';
import { PressArea } from '../ui/Press';
import { pressable } from '../ui/pressArea';
import './lists.css';
import { pick } from '../player/pick';
import {
  foundHeight,
  foundLine,
  foundPadding,
  groupHint,
  hymnLine,
  rowHeight,
  rowName,
  topicLine,
} from './look';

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
      aria-description={groupHint}
      className="list-press"
      onClick={onPress}
      style={{ ...topicBox(scale, gutter), ...pressable }}
    >
      <span style={topicWords(scale)}>{name}</span>
      <PressArea />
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
      style={{ ...topicBox(scale, gutter), ...pressable, textDecoration: 'none' }}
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
      <PressArea />
    </Link>
  );
}

/** How a row opens its hymn when its list's owner asks: `of` the hymn's opening (`openingAt`), and `opened` told which it took. */
export interface RowOpening {
  readonly of: (number: number) => Opening;
  readonly opened: (how: Opening) => void;
}

/**
 * A hymn's row: a link that pushes its hymn, first handing the pager the
 * hymns of its list (`source`), unless the list's owner asks (`opening`):
 * then it may put the hymn in the shown page's place, or stay and move
 * nothing, and tells the owner which. A favourite's row ends with a star at
 * the number's size after its title, so a long title's ellipsis comes before
 * it; the star is hidden from VoiceOver, whose name for the row ends
 * `favourite`. A search's result found by another line shows that line
 * (`found`) under its title, quiet, one line long, and VoiceOver reads it
 * last.
 */
export function HymnRow({
  hymn,
  source,
  favourite,
  found,
  scale,
  gutter,
  opening = Option.none(),
}: {
  readonly hymn: HymnText;
  readonly source: ReadonlyArray<number>;
  readonly favourite: boolean;
  readonly found: Option.Option<string>;
  readonly scale: number;
  readonly gutter: number;
  readonly opening?: Option.Option<RowOpening>;
}) {
  const pageFrom = useAtomSet(pagesFrom);
  const how = Option.match(opening, {
    onNone: (): Opening => 'push',
    onSome: (asked) => asked.of(hymn.number),
  });
  const words: CSSProperties = {
    fontSize: 17 * scale,
    lineHeight: `${Math.ceil(hymnLine * scale)}px`,
    textSizeAdjust: 'none',
  };
  const shownLine = Option.isSome(found);
  return (
    <Link
      href={hymnHref(hymn.number)}
      replace={how === 'replace'}
      aria-label={rowName(hymn, favourite, found)}
      className="list-press"
      onClick={(event) => {
        if (how === 'stay') event.preventDefault();
        else pageFrom(Option.some(source));
        for (const asked of Option.toArray(opening)) asked.opened(how);
      }}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: pick(shownLine, 'flex-start', 'center'),
        gap: 12,
        boxSizing: 'border-box',
        height: pick(shownLine, foundHeight(scale), rowHeight('hymn', scale)),
        marginRight: gutter,
        paddingLeft: 16,
        textDecoration: 'none',
        color: 'var(--ink)',
        backgroundColor: 'var(--ground)',
        ...pressable,
      }}
    >
      <span
        style={{
          ...words,
          minWidth: 36,
          paddingTop: pick(shownLine, foundPadding, 0),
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
          flexDirection: 'column',
          justifyContent: 'center',
          flex: 1,
          minWidth: 0,
          alignSelf: 'stretch',
          paddingRight: 16,
          borderBottom: '0.5px solid var(--line)',
        }}
      >
        <span
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            minWidth: 0,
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
        {Option.match(found, {
          onNone: () => <></>,
          onSome: (line) => (
            <span
              data-testid="found-line"
              style={{
                fontSize: 15 * scale,
                lineHeight: `${Math.ceil(foundLine * scale)}px`,
                textSizeAdjust: 'none',
                color: 'var(--muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {line}
            </span>
          ),
        })}
      </span>
      <PressArea />
    </Link>
  );
}

/** The row `row` draws: a topic's or group's heading, a shelf's header, or a hymn's row. */
export function ListRow({
  row,
  scale,
  gutter,
  onGroup,
  opening = Option.none(),
}: {
  readonly row: Row<HymnText>;
  readonly scale: number;
  readonly gutter: number;
  readonly onGroup: Option.Option<() => void>;
  readonly opening?: Option.Option<RowOpening>;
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
      found={row.line}
      scale={scale}
      gutter={gutter}
      opening={opening}
    />
  );
}
