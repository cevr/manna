/**
 * A phone's home, as v2's (`src/home/Home.native.tsx`): the home list with
 * the title `Hymns` and the tab row at its top, scrolling with its rows, and
 * its groups, shelves, rail and `All at once` (`lists/TabList.tsx`). Search
 * is the find bar's at the list's foot (`find/FindBar.tsx`), whose results
 * show over the list (`find/Results.tsx`), which stays mounted beneath, out
 * of reach and hidden (`visibility`, so assistive technology reads none of
 * it), so it keeps its place and its tab while the reader searches. The
 * list's box is the place `All at once` covers, under the safe area's top.
 */

import { useAtomValue } from '@effect/atom-react';
import { usePathname } from 'one';
import { SafeArea } from 'one/ui';
import { useValue } from 'one/values';

import { modeAt, searchOpen } from '~/reader/place';

import { tabRowHeight, titleHeight } from '../lists/look';
import { useTabReveal } from '../lists/PinnedTabs';
import { useTextScale } from '../lists/scale';
import { TabList, useZoom } from '../lists/TabList';
import { Title } from '../lists/Title';

export function Home() {
  const scale = useTextScale();
  const scroll = useValue(0);
  const title = titleHeight(scale);
  const reveal = useTabReveal(scroll, title, tabRowHeight(scale));
  const zoom = useZoom(scroll, reveal.cover);
  const searching = modeAt(useAtomValue(searchOpen), usePathname()) !== 'off';
  return (
    <SafeArea.View
      aria-hidden={searching}
      edges={['top', 'left', 'right']}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        backgroundColor: 'var(--ground)',
        visibility: (searching && 'hidden') || 'visible',
      }}
    >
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
        <TabList
          scale={scale}
          title={<Title height={title} scale={scale} onAllAtOnce={zoom.zoomOut} />}
          titleHeight={title}
          scroll={scroll}
          reveal={reveal}
          zoom={zoom}
          enabled={!searching}
        />
      </div>
    </SafeArea.View>
  );
}
