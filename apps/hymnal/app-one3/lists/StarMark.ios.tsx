/** The Favourite button's mark on iOS, as v2's (`src/reader/StarMark.ios.tsx`): the SF Symbol `star` in the accent, filled while the hymn is a favourite, hidden from VoiceOver (the button is named `Favourite`). */

import { useAtomValue } from '@effect/atom-react';
import { useSystemScheme } from 'one';
import { iOS } from 'one/ios';

import { theme } from '~/theme';

import { settings } from '../state/store';
import { schemeShowing } from '../ui/scheme';

export function StarMark({ on }: { readonly on: boolean }) {
  const accent = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())].accent;
  return (
    <iOS.Image
      systemName={(on && 'star.fill') || 'star'}
      swiftStyle={{
        foregroundStyle: accent,
        imageScale: 'large',
        accessibilityHiddenWithBool: true,
        allowsHitTesting: false,
      }}
      style={{ width: 28, height: 28, pointerEvents: 'none' }}
    />
  );
}
