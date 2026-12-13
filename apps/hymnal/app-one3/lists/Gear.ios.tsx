/** The settings button's mark on iOS, as v2's (`src/home/Gear.ios.tsx`): the SF Symbol `gearshape` in the accent, hidden from VoiceOver (the button is named `Settings`). */

import { iOS } from 'one/ios';

import { useRoles } from '../player/roles';

export function Gear() {
  return (
    <iOS.Image
      systemName="gearshape"
      swiftStyle={{
        foregroundStyle: useRoles().accent,
        imageScale: 'large',
        accessibilityHiddenWithBool: true,
        allowsHitTesting: false,
      }}
      style={{ width: 28, height: 28, pointerEvents: 'none' }}
    />
  );
}
