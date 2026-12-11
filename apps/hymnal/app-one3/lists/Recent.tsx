/**
 * The Recent screen, pushed over the home screen by the Recent shelf's
 * `See all ›` (a phone) or opened at `/recent` (the web), as v2's
 * (`src/home/Recent.tsx`): every hymn Recent keeps, the latest first, each
 * favourite starred on a phone, or `The hymns you open show here.` with
 * none. Its stack title is `Recent`, which a hymn pushed from it shows as
 * its back label; the web draws its way back to the list over it.
 */

import { useAtomValue } from '@effect/atom-react';
import { Stack } from 'one';
import { useMemo } from 'react';

import { hymnAt } from '~/hymns/hymns';
import { recentOf } from '~/reader/lists';
import { recentOffset } from '~/reader/place';

import { settings } from '../state/store';
import { BackHeader } from '../ui/BackHeader';
import { HymnList } from '../ui/HymnList';
import { onWeb } from '../ui/platform';

const hymnOf = (n: number) => hymnAt(String(n));

/** What Recent says while it keeps no hymn. */
export const recentEmpty = 'The hymns you open show here.';

export function Recent() {
  const recent = useAtomValue(settings.lists.recent);
  const favourites = useAtomValue(settings.lists.favourites);
  const kept = useMemo(() => recentOf(recent, hymnOf), [recent]);
  const starred = useMemo(() => new Set(favourites), [favourites]);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        backgroundColor: 'var(--ground)',
      }}
    >
      <Stack.Screen options={{ title: 'Recent' }} />
      {onWeb && <BackHeader href="/" title="Hymns" />}
      <HymnList hymns={kept} empty={recentEmpty} offset={recentOffset} favourites={starred} />
    </div>
  );
}
