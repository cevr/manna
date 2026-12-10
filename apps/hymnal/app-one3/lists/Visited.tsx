/**
 * Puts a hymn first in Recent as its page opens, as v2's `Shown`
 * (`src/reader/screen.tsx`): `visited` keeps it once, newest first, at most
 * `RECENT` hymns, in the `lists.recent` setting the home's shelf and the
 * Recent screen read.
 */

import { useAtomSet } from '@effect/atom-react';
import { useEffect } from 'react';

import { visited } from '~/reader/lists';

import { settings } from '../state/store';

export function Visited({ number }: { readonly number: number }) {
  const recent = useAtomSet(settings.lists.recent);
  useEffect(() => recent((now) => visited(now, number)), [recent, number]);
  return <></>;
}
