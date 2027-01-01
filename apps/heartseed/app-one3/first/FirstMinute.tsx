import { PILLS, WELCOME } from '~/first/words';

import { look } from '../ui/look';
import { Page } from '../ui/Page';
import { Pill } from '../ui/Pill';

/** The first minute, a place for hs-first: its ways on and no more. */
export function FirstMinute({ onContinue }: { readonly onContinue: () => void }) {
  return (
    <Page title={WELCOME.heading} foot={<Pill label={PILLS.continue} onPress={onContinue} />}>
      <p style={look.body}>{WELCOME.line}</p>
    </Page>
  );
}
