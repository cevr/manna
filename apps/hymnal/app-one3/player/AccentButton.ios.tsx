/**
 * The player's button on iOS, as v2's (`src/player/AccentButton.ios.tsx`): the
 * system's button, its title drawn in the button role on the ground with no
 * fill under it, labelled by its label.
 */

import { iOS } from 'one/ios';

import type { AccentButtonProps } from './AccentButton';
import { useRoles } from './roles';

export type { AccentButtonProps } from './AccentButton';

export function AccentButton({ title, label, onPress }: AccentButtonProps) {
  const roles = useRoles();
  return (
    <iOS.Button
      label={title}
      accessibilityLabel={label}
      onPress={onPress}
      swiftStyle={{ foregroundStyle: roles.button }}
    />
  );
}
