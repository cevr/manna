import { WELCOME } from '~/first/words';

import { Page } from '../ui/Page';
import { Pill } from '../ui/Pill';

/** The welcome replayed from home, a place for hs-first: its ways on and no more. */
export function Welcome({
  onBegin,
  onSkip,
}: {
  readonly onBegin: () => void;
  readonly onSkip: () => void;
}) {
  return (
    <Page
      title={WELCOME.heading}
      foot={
        <>
          <Pill label={WELCOME.begin} onPress={onBegin} />
          <Pill label={WELCOME.skip} onPress={onSkip} />
        </>
      }
    />
  );
}
