import { useIsFocused, useRouter } from 'one';
import { useCurrent, useRouteValues } from 'one/values';
import { useEffect } from 'react';

import { onWeb } from '../ui/platform';
import { isCard } from './page';

/**
 * On a phone, a card (a hymn, Recent, home) opened while a sheet is up
 * takes the sheet's place, as v2's stack router does (`src/sheets.ts`): a
 * card the stack pushed over the sheet (a link, a deep link) is taken back
 * with the sheet and pushed where the sheet was. The web draws the sheet in
 * the page's place, so its history already does.
 */
export function useGivesWay() {
  const focused = useIsFocused();
  const path = useCurrent(useRouteValues().pathname);
  const router = useRouter();
  useEffect(() => {
    if (onWeb || focused || !isCard(path)) return;
    router.dismiss(2);
    void router.push(path);
  }, [focused, path, router]);
}
