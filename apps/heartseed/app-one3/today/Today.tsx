import { WAYS } from '../state/ways';
import { Back } from '../ui/Back';
import { Page } from '../ui/Page';

/** Today, a place for hs-today: its ways on and no more. */
export function Today({ onField }: { readonly onField: () => void }) {
  return <Page title="Today" way={<Back {...WAYS.today} onPress={onField} />} />;
}
