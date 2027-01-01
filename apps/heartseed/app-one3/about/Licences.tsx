import { WAYS } from '../state/ways';
import { Back } from '../ui/Back';
import { Page } from '../ui/Page';

/** The licences, a place for hs-settings: its ways on and no more. */
export function Licences({ onAbout }: { readonly onAbout: () => void }) {
  return <Page title="Licences" way={<Back {...WAYS.licences} onPress={onAbout} />} />;
}
