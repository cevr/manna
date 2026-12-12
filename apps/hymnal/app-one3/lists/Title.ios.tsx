/**
 * The phone home's title on iOS: v2's large title `Hymns`
 * (`src/home/Home.native.tsx`'s `Title`), 34 points bold at the reader's
 * text size (`scale`), a heading, in the list's top over the tab row, so it
 * scrolls with the rows, the settings button at its end (`SettingsButton`).
 * VoiceOver's actions on it are `titleActions`:
 * `All at once` runs `onAllAtOnce`, the zoom the pinch runs: One's host views take no
 * custom action, so the title is SwiftUI's text with its
 * `accessibilityActions` slot.
 */

import { useAtomValue } from '@effect/atom-react';
import { useSystemScheme } from 'one';
import { iOS } from 'one/ios';

import { theme } from '~/theme';

import { settings } from '../state/store';
import { schemeShowing } from '../ui/scheme';
import { titleActions } from './moves';
import { SettingsButton } from './SettingsButton';

// oxlint-disable-next-line effect/noNullish -- SwiftUI's frame modifier names an unset bound by null
const unset = null;

export function Title({
  height,
  scale,
  onAllAtOnce,
}: {
  readonly height: number;
  readonly scale: number;
  readonly onAllAtOnce: () => void;
}) {
  const ink = theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())].ink;
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        height,
        paddingLeft: 16,
        paddingRight: 8,
        flexShrink: 0,
      }}
    >
      <iOS.ViewSlot name="accessibilityActions" style={{ flex: 1, minWidth: 0 }}>
        <iOS.Text
          text="Hymns"
          swiftStyle={{
            fontSize: 34 * scale,
            fontWeight: 'bold',
            foregroundStyle: ink,
            accessibilityAddTraits: 'isHeader',
            lineLimitWithOptionalInt: 1,
            frameWithMinWidthAndIdealWidthAndMaxWidthAndMinHeightAndIdealHeightAndMaxHeightAndAlignment:
              {
                minWidth: unset,
                idealWidth: unset,
                maxWidth: 100000,
                minHeight: unset,
                idealHeight: unset,
                maxHeight: unset,
                alignment: 'leading',
              },
          }}
        />
        <iOS.ViewSlot.Content>
          {titleActions(onAllAtOnce).map((action) => (
            <iOS.Button key={action.name} label={action.name} onPress={action.run} />
          ))}
        </iOS.ViewSlot.Content>
      </iOS.ViewSlot>
      <SettingsButton />
    </header>
  );
}
