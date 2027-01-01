import { REPLAY } from '~/first/words';

import { Pill } from '../ui/Pill';
import { Sheet } from '../ui/Sheet';

/** The Settings sheet, a place for hs-settings: its ways on and no more. */
export function Settings({
  onDone,
  onAbout,
  onWelcome,
}: {
  readonly onDone: () => void;
  readonly onAbout: () => void;
  readonly onWelcome: () => void;
}) {
  return (
    <Sheet title="Settings" onDone={onDone}>
      <Pill label={REPLAY.again} reach="text" onPress={onWelcome} />
      <Pill label="About" reach="text" onPress={onAbout} />
    </Sheet>
  );
}
