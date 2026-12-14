/**
 * The hymn route's pages on a phone, as v2's (`src/reader/HymnScreen.native.tsx`):
 * a pager of hymn pages a reader swipes left or right through. It pages
 * through the list the hymn's row was pressed in (`pagesFrom`, read once
 * as the screen opens and cleared), else through every hymn in number
 * order (`pageSource`); the ends do not wrap. It opens at the hymn's page
 * (`initialPage`) and draws only the page shown and one on each side; the
 * rest are empty pages until a swipe brings them near. A route whose hymn
 * the pages lack (none from a pager) draws that hymn's page alone.
 *
 * The route follows the page the pager settles on, never one passed
 * mid-swipe: the route is replaced by the settled hymn's (`router.replace`,
 * marked `turned` so it shows with no push's slide, `ui/hymnOptions.ios.ts`;
 * One 3's `setParams` sets only the query), with the pager's list handed
 * on, so Back returns to the list in one step, and the header, the bar and
 * Recent follow the route. Only the page shown offers a held seek, and
 * the pager stands still while that page holds one (`scrollEnabled`).
 *
 * A pan that starts at the screen's left edge goes back, as on every other
 * pushed screen: UIKit's edge pan takes it before the pager, so the screen
 * needs no strip over the pager's edge (v2's `backEdge`).
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useRouter } from 'one';
import { Pager, type PagerScrollStateEvent, type PagerSelectedEvent } from 'one/ui';
import { useCallback, useEffect, useRef, useState } from 'react';

import { hymnAt, type HymnText, hymns } from '~/hymns/hymns';
import { pageSource } from '~/reader/pager';
import { pagesFrom } from '~/reader/place';

import { TURNED } from '../ui/turned';
import { pick } from '../player/pick';
import { Followed } from './Followed';
import { NoHymn } from './HymnPage';

const still = () => {};

/** Every hymn's number, in order: the pages of a hymn opened from no list. */
const everyHymn = hymns.map((hymn) => hymn.number);

export function Pages({ hymn }: { readonly hymn: HymnText }) {
  const from = useAtomValue(pagesFrom);
  const [pages] = useState(() => pageSource(from, hymn.number, everyHymn));
  const taken = useAtomSet(pagesFrom);
  const [held, setHeld] = useState(false);
  useEffect(() => taken(Option.none()), [taken]);
  const router = useRouter();
  const at = pages.list.indexOf(hymn.number);
  const live = useRef({ selected: pages.index, idle: true, shown: hymn.number });
  live.current.shown = hymn.number;
  const settle = () =>
    Option.match(
      Option.filter(
        Option.fromUndefinedOr(pages.list[live.current.selected]),
        (n) => n !== live.current.shown,
      ),
      {
        onNone: () => {},
        onSome: (n) => {
          taken(Option.some(pages.list));
          void router.replace({ pathname: `/hymns/${n}`, params: { [TURNED]: '1' } });
        },
      },
    );
  const onPageSelected = ({ nativeEvent }: PagerSelectedEvent) => {
    live.current.selected = nativeEvent.position;
    if (live.current.idle) settle();
  };
  const onPageScrollStateChanged = ({ nativeEvent }: PagerScrollStateEvent) => {
    live.current.idle = nativeEvent.pageScrollState === 'idle';
    if (live.current.idle) settle();
  };
  const onHeld = useCallback((now: boolean) => setHeld(now), []);
  if (at < 0) return <Followed hymn={hymn} shown onHeld={still} />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <Pager
        data-testid="hymn-pager"
        initialPage={pages.index}
        scrollEnabled={!held}
        onPageSelected={onPageSelected}
        onPageScrollStateChanged={onPageScrollStateChanged}
        style={{ flex: 1 }}
      >
        {pages.list.map((n, i) => (
          <div key={n} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {Math.abs(i - at) <= 1 && (
              <Page
                number={n}
                shown={n === hymn.number}
                onHeld={pick(n === hymn.number, onHeld, still)}
              />
            )}
          </div>
        ))}
      </Pager>
    </div>
  );
}

/** Hymn `number`'s page in the pager, or `No hymn <n>`. */
function Page({
  number,
  shown,
  onHeld,
}: {
  readonly number: number;
  readonly shown: boolean;
  readonly onHeld: (held: boolean) => void;
}) {
  return Option.match(hymnAt(String(number)), {
    onNone: () => <NoHymn number={String(number)} />,
    onSome: (hymn) => <Followed hymn={hymn} shown={shown} onHeld={onHeld} />,
  });
}
