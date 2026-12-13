/**
 * The open search's results on One 3, as v2's (`src/home/Search.tsx`), drawn
 * over the stack on the screen the search opened on, the home list or a
 * hymn page, from under the status bar to the stack's bottom; the find bar,
 * which holds the box and Cancel, stands over them. They list the hymns the
 * query finds, each found by a line other than its title showing that line
 * under it (`found`), and after a pause in the typing (`afterPause`) the
 * hymns about the query stand under its strongest matches (`resultRowsOf`:
 * `Hymns about this`, then `More matches`). Each set of rows a list at rest
 * shows, a query and the hymns about it, is its own list (`useListKey`):
 * One 3's measured list draws rows put in between rows it has drawn only a
 * batch at a time, and leaves the rest of them blank until it is scrolled,
 * so the hymns about the query come in as a new list, drawn whole. While the
 * reader's finger moves the list (a drag, or the glide after it) they come
 * into the same list, which the moving scroll draws, so the list goes on
 * following the finger; once it rests, the rows are drawn whole as a new list. On the home list a row pushes
 * its hymn; the results stay mounted under it, hidden (`visibility`), so no
 * touch reaches them and assistive technology does not see them, and
 * Back returns to them at the same scroll place. On a hymn page a row puts
 * its hymn in the page's place, and the page's own hymn moves nothing
 * (`openingAt`); either closes the search. An empty query lists nothing:
 * the results' ground covers the screen beneath. A drag on them puts the
 * keyboard away.
 *
 * The search's index is built once the results show (`hymnIndex`), and the
 * meaning table read in a timer task after (`readMeaningSoon`).
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Effect, Fiber, Option } from 'effect';
import { usePathname, useSafeAreaInsets, type VirtualListHandle } from 'one';
import { VirtualList } from 'one/ui';
import {
  type ReactNode,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { openingAt } from '~/home/opening';
import { hymnAt, type HymnText } from '~/hymns/hymns';
import { aboutQuery, aboutShown, afterPause, readMeaningSoon } from '~/hymns/meaning';
import { find, hymnIndex } from '~/hymns/search';
import { useFindRoom } from '~/player/context';
import { listEndSpace } from '~/reader/end';
import { modeAt, searchOffset, searchOpen, searchQuery } from '~/reader/place';
import { resultRowsOf, type Row } from '~/reader/rows';

import { ListRow, type RowOpening } from '../lists/Rows';
import { useTextScale } from '../lists/scale';
import { pick } from '../player/pick';
import { settings } from '../state/store';
import { useCancelSearch } from './FindBar';
import { aboutPause } from './pause';

/** The search's results, seen and in reach while `here`: their screen shows, not a hymn pushed from them. */
export function Results({ here }: { readonly here: boolean }) {
  const query = useAtomValue(searchQuery);
  const shown = useDeferredValue(query);
  const top = Math.max(useSafeAreaInsets().top, 0);
  const found = useMemo(
    () =>
      Option.match(
        Option.liftPredicate(shown, (q) => q !== ''),
        { onNone: () => [], onSome: (q) => find(hymnIndex(), q) },
      ),
    [shown],
  );
  const [asked, setAsked] = useState('');
  useEffect(() => {
    const pause = Effect.runFork(
      afterPause(query, aboutPause()).pipe(
        Effect.tap((paused) => Effect.sync(() => setAsked(paused))),
      ),
    );
    return () => {
      Effect.runFork(Fiber.interrupt(pause));
    };
  }, [query]);
  const near = useMemo(
    () => aboutQuery(asked).flatMap((n) => Option.toArray(hymnAt(String(n)))),
    [asked],
  );
  const about = useMemo(() => aboutShown(asked, shown, near), [near, asked, shown]);
  const favourites = useAtomValue(settings.lists.favourites);
  const rows = useMemo(
    () =>
      resultRowsOf<HymnText>(
        found.map((f) => f.hymn),
        about,
        new Set(favourites),
        new Map(
          found.flatMap((f) =>
            Option.toArray(f.line).map((line) => [f.hymn.number, line] as const),
          ),
        ),
      ).rows,
    [found, about, favourites],
  );
  const [moving, setMoving] = useState(false);
  const listKey = useListKey(shown, about.map((hymn) => hymn.number).join(' '), moving);
  const cancel = useCancelSearch();
  const cancelNow = useRef(cancel);
  cancelNow.current = cancel;
  const path = Option.match(useAtomValue(searchOpen), {
    onNone: () => '',
    onSome: (searching) => searching.path,
  });
  const opening = useMemo(
    (): RowOpening => ({
      of: (n) => openingAt(path, n),
      opened: (how) => {
        if (how !== 'push') cancelNow.current();
      },
    }),
    [path],
  );
  useEffect(() => {
    hymnIndex();
    return readMeaningSoon();
  }, []);
  return (
    <div
      data-testid="search"
      aria-hidden={!here}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        paddingTop: top,
        backgroundColor: 'var(--ground)',
        visibility: pick<'visible' | 'hidden'>(here, 'visible', 'hidden'),
        pointerEvents: pick<'auto' | 'none'>(here, 'auto', 'none'),
      }}
    >
      {shown !== '' && (
        <ResultList
          key={listKey}
          rows={rows}
          here={here}
          onMoving={setMoving}
          opening={opening}
          empty={`No hymn matches “${shown}”.`}
        />
      )}
    </div>
  );
}

/**
 * The key of the results' list for `shown` with the hymns about it
 * (`about`, their numbers): a new key, so a new list, for each query, and
 * for each new set of hymns about it while the list rests; while it moves
 * (`moving`) the hymns come into the list in place, and the key stays until
 * it rests, when the list is drawn whole again.
 */
const useListKey = (shown: string, about: string, moving: boolean): string => {
  const kept = useRef({ shown, about, key: `${shown} ${about}` });
  const now = kept.current;
  if (now.shown !== shown || (now.about !== about && !moving))
    kept.current = { shown, about, key: `${shown} ${about}` };
  return kept.current.key;
};

/**
 * `value` while `live`, and the last value seen live while not: what a
 * screen under another keeps of what changes only for the one over it.
 */
const useHeldWhile = <A,>(value: A, live: boolean): A => {
  const held = useRef(value);
  if (live) held.current = value;
  return held.current;
};

/**
 * The rows of one query, kept at the offset the reader left them at
 * (`searchOffset`), with the room the find bar takes at their end. That
 * room is held as it was while a hymn pushed from them shows (`here`
 * false): the `#` stands lower over the hymn's player bar, and a shorter
 * end would pull a list left past its end (a drag that put the keyboard
 * down) up to the new end, so Back would find it moved.
 */
function ResultList({
  rows,
  here,
  onMoving,
  opening,
  empty,
}: {
  readonly rows: ReadonlyArray<Row<HymnText>>;
  readonly here: boolean;
  /** Told when the reader's finger starts moving the list (a drag, or the glide after it) and when it stops. */
  readonly onMoving: (moving: boolean) => void;
  readonly opening: RowOpening;
  readonly empty: string;
}) {
  const scale = useTextScale();
  const end = listEndSpace(0, useHeldWhile(useFindRoom(), here));
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const list = useRef<VirtualListHandle>(null);
  const left = useAtomValue(searchOffset);
  const keep = useAtomSet(searchOffset);
  const start = useRef(left);
  useLayoutEffect(() => {
    if (start.current > 0) list.current?.scrollTo({ y: start.current, animated: false });
  }, []);
  const opened = useMemo(() => Option.some(opening), [opening]);
  return (
    <VirtualList
      ref={list}
      items={rows}
      itemKey={(row) => row.key}
      measurement="exact"
      keyboardDismissMode="on-drag"
      onScrollOffsetChange={keep}
      onScroll={(event) => {
        if (event.phase === 'drag-start' || event.phase === 'momentum-start') onMoving(true);
        if (
          event.phase === 'momentum-end' ||
          (event.phase === 'drag-end' && Math.abs(event.velocity.y) < 0.01)
        )
          onMoving(false);
      }}
      footer={<div style={{ height: end }} />}
      style={{ flex: 1, minHeight: 0 }}
      empty={
        <p role="status" style={{ margin: 0, padding: 16, fontSize: 17, color: 'var(--muted)' }}>
          {empty}
        </p>
      }
      renderItem={(row) => (
        <ListRow row={row} scale={scale} gutter={0} onGroup={Option.none()} opening={opened} />
      )}
    />
  );
}

/**
 * The stack, with the results over it and it out of reach while search is
 * open on the shown path: hidden (`visibility`), so no touch reaches it, and
 * the screen under the results hides itself from assistive technology
 * (`useCovered`), while it stays mounted in its place. The results stay mounted
 * for as long as their search is open, hidden while a hymn pushed from them
 * shows, so Back finds them as the reader left them.
 */
export function Searched({ children }: { readonly children: ReactNode }) {
  const open = useAtomValue(searchOpen);
  const here = modeAt(open, usePathname()) !== 'off';
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
      }}
    >
      <div
        aria-hidden={here}
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          visibility: pick<'visible' | 'hidden'>(here, 'hidden', 'visible'),
          pointerEvents: pick<'auto' | 'none'>(here, 'none', 'auto'),
        }}
      >
        {children}
      </div>
      {Option.isSome(open) && <Results here={here} />}
    </div>
  );
}
