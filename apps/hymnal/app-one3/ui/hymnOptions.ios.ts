import { hymnAt } from '~/hymns/hymns';

import { hymnTitle } from '../reader/HymnScreen';

/** A hymn route's screen options on a phone, from its route's number: the title is in the options the push carries, so UIKit's header has it from the push's first frame and no effect can be late with it. */
export const hymnOptions = ({
  route,
}: {
  readonly route: { readonly params: Record<string, string | string[]> };
}) => {
  const number = String(route.params['number'] ?? '');
  return { title: hymnTitle(number, hymnAt(number)) };
};
