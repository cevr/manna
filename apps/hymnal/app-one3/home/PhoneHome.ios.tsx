/**
 * A phone's home, as v2's (`src/home/Home.native.tsx`): the title, the
 * search field, and under them the home list with its tabs, groups,
 * shelves, rail and `All at once` (`lists/TabList.tsx`). A query's results
 * show over the list, which stays mounted beneath, out of reach, so it keeps
 * its place and its tab while the reader searches.
 */

import { useAtom } from '@effect/atom-react';
import { SafeArea } from 'one/ui';
import { useValue } from 'one/values';
import { useDeferredValue, useMemo } from 'react';

import { hymns } from '~/hymns/hymns';
import { hymnIndex, search } from '~/hymns/search';
import { searchOffset, searchQuery } from '~/reader/place';

import { tabRowHeight } from '../lists/look';
import { useTabReveal } from '../lists/PinnedTabs';
import { useTextScale } from '../lists/scale';
import { TabList, useZoom } from '../lists/TabList';
import { Title } from '../lists/Title';
import { HymnList } from '../ui/HymnList';
import { SearchField } from '../ui/SearchField';
import { foundOf, isBrowsing } from './found';

export function PhoneHome() {
  const [query, setQuery] = useAtom(searchQuery);
  const shown = useDeferredValue(query);
  const found = useMemo(() => foundOf(shown, hymns, (q) => search(hymnIndex(), q)), [shown]);
  const scale = useTextScale();
  const scroll = useValue(0);
  const reveal = useTabReveal(scroll, 0, tabRowHeight(scale));
  const zoom = useZoom(scroll, reveal.cover);
  const searching = !isBrowsing(shown);
  return (
    <SafeArea.View
      edges={['top', 'left', 'right']}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        backgroundColor: 'var(--ground)',
      }}
    >
      <Title onAllAtOnce={zoom.zoomOut} />
      <SearchField value={query} onChange={setQuery} />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          width: '100%',
        }}
      >
        <div
          aria-hidden={searching}
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minHeight: 0,
            pointerEvents: (searching && 'none') || 'auto',
          }}
        >
          <TabList scale={scale} scroll={scroll} reveal={reveal} zoom={zoom} enabled={!searching} />
        </div>
        {searching && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'var(--ground)',
            }}
          >
            <HymnList key={shown} hymns={found.hymns} empty={found.empty} offset={searchOffset} />
          </div>
        )}
      </div>
    </SafeArea.View>
  );
}
