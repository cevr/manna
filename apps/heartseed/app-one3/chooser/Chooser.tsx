import { WAYS } from '../state/ways';
import { Back } from '../ui/Back';
import { Page } from '../ui/Page';

/** What the root gives the chooser: the way back to the sheet, and the way home once a passage is planted. */
export interface ChooserProps {
  readonly onBack: () => void;
  readonly onAdded: () => void;
}

/** The chooser, a place for hs-add: its way back and no more. */
export function Chooser({ onBack }: ChooserProps) {
  return <Page title="Any passage" way={<Back {...WAYS.chooser} onPress={onBack} />} />;
}
