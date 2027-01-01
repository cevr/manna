import { GROWS, ONWARD } from '~/first/words';

import { Page } from '../ui/Page';
import { Pill } from '../ui/Pill';

/** How a verse grows, replayed from home, a place for hs-first: its ways on and no more. */
export function Grows({ onOn }: { readonly onOn: () => void }) {
  return <Page title={GROWS.heading} foot={<Pill label={ONWARD.replay} onPress={onOn} />} />;
}
