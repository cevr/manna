import { hymnAt } from '~/hymns/hymns';

import { hymnTitle } from '../reader/HymnScreen';
import { TURNED } from './turned';

/** A hymn route's screen options on a phone, from its route's number: the title is in the options the push carries, so UIKit's header has it from the push's first frame and no effect can be late with it. A route a page turn made comes in with no animation (`TURNED`). */
export const hymnOptions = ({
  route,
}: {
  readonly route: { readonly params: Record<string, string | string[]> };
}) => {
  const number = String(route.params['number'] ?? '');
  return {
    title: hymnTitle(number, hymnAt(number)),
    ...(Object.hasOwn(route.params, TURNED) && { animation: 'none' }),
  };
};
