/**
 * The hymn's page on the web, as v2's web draws it: the one page, with no
 * pager (a phone's is `Pages.ios.tsx`).
 */

import type { HymnText } from '~/hymns/hymns';

import { Followed } from './Followed';

const still = () => {};

export function Pages({ hymn }: { readonly hymn: HymnText }) {
  return <Followed hymn={hymn} shown onHeld={still} />;
}
