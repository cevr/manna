/**
 * The home screen: the title, the search field, and under it the whole
 * hymnal, or the hymns the query finds, ranked, as the v2 web's home does
 * (`src/home/Home.tsx`, `src/home/Results.tsx`). The query lives in the
 * app's registry (`searchQuery`), so the home screen mounted anew comes back
 * as the reader left it. It sits inside the safe area, clear of the status
 * bar and the notch.
 */

import { useAtom } from '@effect/atom-react';
import { SafeArea } from 'one/ui';
import { useDeferredValue, useMemo } from 'react';

import { hymns } from '~/hymns/hymns';
import { hymnIndex, search } from '~/hymns/search';
import { hymnsOffset, searchOffset, searchQuery } from '~/reader/place';

import { HymnList } from '../ui/HymnList';
import { SearchField } from '../ui/SearchField';
import { foundOf, isBrowsing } from './found';

/** Where the list keeps its scroll: the whole hymnal's place, or the results'. */
const offsetFor = (query: string) => {
  if (isBrowsing(query)) return hymnsOffset;
  return searchOffset;
};

export function Home() {
  const [query, setQuery] = useAtom(searchQuery);
  const shown = useDeferredValue(query);
  const found = useMemo(() => foundOf(shown, hymns, (q) => search(hymnIndex(), q)), [shown]);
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
      <header
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: 16,
          paddingRight: 16,
          minHeight: 44,
          paddingTop: 12,
          paddingBottom: 8,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'var(--ink)' }}>Hymns</h1>
      </header>
      <SearchField value={query} onChange={setQuery} />
      <HymnList key={shown} hymns={found.hymns} empty={found.empty} offset={offsetFor(shown)} />
    </SafeArea.View>
  );
}
