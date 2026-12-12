/**
 * The home title row's settings button, as v2's (`src/home/Home.native.tsx`
 * `Title`): a 44-point round button labelled `Settings`, its gear hidden
 * from assistive technology, that opens the Settings sheet.
 */

import { useRouter } from 'one';

import { Gear } from './Gear';
import './lists.css';

export function SettingsButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Settings"
      className="home-settings"
      onClick={() => void router.push('/settings')}
    >
      <Gear />
    </button>
  );
}
