/**
 * `Use global` on the iPhone (`GlobalButton.tsx` is the web's): SwiftUI's
 * button, so VoiceOver reads it selected while the hymn follows the global
 * placement, as v2's `accessibilityState.selected` does (One's host views
 * tell no selected state on a button). It shows `Use global` in the ink and,
 * at its right, the global placement in the muted role, ticked while
 * followed, at the reader's text size up to `MOST_SCALE`; it is at least 44
 * points high and dims while pressed.
 */

import { useAtomValue } from '@effect/atom-react';
import { useSystemScheme } from 'one';
import { iOS } from 'one/ios';

import { theme } from '~/theme';

import { pick } from '../player/pick';
import { MOST_SCALE } from '../player/scale';
import { settings } from '../state/store';
import { schemeShowing } from '../ui/scheme';
import { useCappedTextSize } from '../ui/textSize';
import type { GlobalButtonProps } from './GlobalButton';

export type { GlobalButtonProps } from './GlobalButton';

/** The selected trait added while the hymn follows the global placement, taken away while not. */
type SelectedTrait =
  | { readonly accessibilityAddTraits: 'isSelected' }
  | { readonly accessibilityRemoveTraits: 'isSelected' };

// oxlint-disable-next-line effect/noNullish -- SwiftUI's frame modifier names an unset bound by null
const unset = null;

export function GlobalButton({ following, global, onPress }: GlobalButtonProps) {
  const roles = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())];
  const label = useCappedTextSize(15, MOST_SCALE);
  const value = useCappedTextSize(13, MOST_SCALE);
  const selected = pick<SelectedTrait>(
    following,
    { accessibilityAddTraits: 'isSelected' },
    { accessibilityRemoveTraits: 'isSelected' },
  );
  return (
    <iOS.Button
      testID="placement-global"
      onPress={onPress}
      swiftStyle={{
        buttonStyle: 'plain',
        accessibilityLabelWithText: 'Use global chord placement',
        ...selected,
      }}
    >
      <iOS.HStack
        swiftStyle={{
          frameWithMinWidthAndIdealWidthAndMaxWidthAndMinHeightAndIdealHeightAndMaxHeightAndAlignment:
            {
              minWidth: unset,
              idealWidth: unset,
              maxWidth: 100000,
              minHeight: 44,
              idealHeight: unset,
              maxHeight: unset,
              alignment: 'leading',
            },
          // oxlint-disable-next-line effect/noShapeInSymbolNames -- SwiftUI's modifier is named contentShape
          contentShape: 'rect',
        }}
      >
        <iOS.Text text="Use global" swiftStyle={{ fontSize: label, foregroundStyle: roles.ink }} />
        <iOS.Spacer />
        <iOS.Text
          text={`${(following && '✓ ') || ''}${global}`}
          swiftStyle={{
            fontSize: value,
            foregroundStyle: roles.muted,
            lineLimitWithOptionalInt: 1,
          }}
        />
      </iOS.HStack>
    </iOS.Button>
  );
}
