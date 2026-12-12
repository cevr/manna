/**
 * The find bar's marks on iOS: its search mark and its box's clear mark.
 */

import { iOS } from 'one/ios';

import type { Roles } from '~/theme';

import { useRoles } from '../player/roles';

/** The find bar's search mark on iOS, as v2's (`src/home/Magnifier.ios.tsx`): the SF Symbol `magnifyingglass` in the role `tint`, hidden from VoiceOver (its button or box is named). */
export function Magnifier({ tint }: { readonly tint: keyof Roles }) {
  return (
    <iOS.Image
      systemName="magnifyingglass"
      swiftStyle={{
        foregroundStyle: useRoles()[tint],
        imageScale: 'medium',
        accessibilityHiddenWithBool: true,
        allowsHitTesting: false,
      }}
      style={{ width: 22, height: 22, pointerEvents: 'none' }}
    />
  );
}

/** The box's clear mark on iOS: the SF Symbol `xmark.circle.fill`, as the system's own clear button draws it, in the role `tint`, hidden from VoiceOver. */
export function ClearMark({ tint }: { readonly tint: keyof Roles }) {
  return (
    <iOS.Image
      systemName="xmark.circle.fill"
      swiftStyle={{
        foregroundStyle: useRoles()[tint],
        imageScale: 'medium',
        accessibilityHiddenWithBool: true,
        allowsHitTesting: false,
      }}
      style={{ width: 18, height: 18, pointerEvents: 'none' }}
    />
  );
}
