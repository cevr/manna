import { PILLS } from '~/first/words';

import { Pill } from '../ui/Pill';

/** Home’s tips, a place for hs-first: its ways on and no more. */
export function Tips({ onGotIt }: { readonly onGotIt: () => void }) {
  return <Pill label={PILLS.gotIt} onPress={onGotIt} />;
}
