/**
 * The phone home's title, `Hymns`, a level-1 heading drawn as v2's large
 * title (`src/home/Home.native.tsx`'s `Title`): 34 points bold at the
 * reader's text size (`scale`), in the list's top over the tab row, so it
 * scrolls with the rows, the settings button at its end (`SettingsButton`). `onAllAtOnce` is the zoom the heading's VoiceOver
 * action runs where the platform gives a heading an action (`Title.ios.tsx`).
 */

import { titleLine } from './look';
import { SettingsButton } from './SettingsButton';

export function Title({
  height,
  scale,
}: {
  readonly height: number;
  readonly scale: number;
  readonly onAllAtOnce: () => void;
}) {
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
      <h1
        style={{
          margin: 0,
          fontSize: 34 * scale,
          lineHeight: `${Math.ceil(titleLine * scale)}px`,
          fontWeight: 700,
          textSizeAdjust: 'none',
          whiteSpace: 'nowrap',
          color: 'var(--ink)',
        }}
      >
        Hymns
      </h1>
      <SettingsButton />
    </header>
  );
}
