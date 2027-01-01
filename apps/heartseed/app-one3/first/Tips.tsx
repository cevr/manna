import { PILLS } from '~/first/words';

import { Pill } from '../ui/Pill';

/** One of home’s three tips, by its number down the page, a place for hs-first: nothing until then. */
export function Tip(_tip: { readonly n: 1 | 2 | 3 }) {
  return <></>;
}

/** The tips’ foot, a place for hs-first: its way on and no more. */
export function Tips({ onGotIt }: { readonly onGotIt: () => void }) {
  return <Pill label={PILLS.gotIt} onPress={onGotIt} />;
}
