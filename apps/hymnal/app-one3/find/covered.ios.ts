import { useAtomValue } from '@effect/atom-react';
import { usePathname } from 'one';

import { modeAt, searchOpen } from '~/reader/place';

/**
 * Whether the search's results cover the shown screen, on a phone: a search
 * open on its path. The screen then hides itself from assistive technology,
 * as the results' layer stands outside the stack and the stack's own
 * screens are not hidden by a layer over them.
 */
export const useCovered = () => modeAt(useAtomValue(searchOpen), usePathname()) !== 'off';
