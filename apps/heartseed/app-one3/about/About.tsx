import { WAYS } from '../state/ways';
import { Back } from '../ui/Back';
import { Page } from '../ui/Page';
import { Row } from '../ui/Row';

/** About, a place for hs-settings: its ways on and no more. */
export function About({
  onField,
  onLicences,
}: {
  readonly onField: () => void;
  readonly onLicences: () => void;
}) {
  return (
    <Page title="About" way={<Back {...WAYS.about} onPress={onField} />}>
      <Row label="Licences" fill="card" onPress={onLicences} />
    </Page>
  );
}
