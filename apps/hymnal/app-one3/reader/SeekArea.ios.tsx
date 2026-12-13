/**
 * The held seek's area on iOS: the page's sung words, and one element
 * VoiceOver reads before them, `Sung words`, whose actions are the seek's
 * (`useSeekActions`): `Seek by line or word` while a hold would take, then
 * the steps that move the choice, `Play from here` and `Cancel`, which
 * take the hold, step it and end it as a held finger does. v2 offers them
 * on each sung line; One 3's host views take no custom action, so they are
 * SwiftUI's on one text, through its `accessibilityActions` slot (as the
 * home title's `All at once`, `lists/Title.ios.tsx`). The text is all but
 * transparent and one point tall, so nothing of it is seen. The touch hold
 * is one3-hy-pager's.
 */

import { iOS } from 'one/ios';
import type { ReactNode } from 'react';

import { useSeekActions, type WordSeek } from './seek';

export function SeekArea({
  seek,
  children,
}: {
  readonly seek: WordSeek;
  readonly children: ReactNode;
}) {
  const { actions, run } = useSeekActions(seek);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative' }}>
      <iOS.ViewSlot
        name="accessibilityActions"
        style={{ position: 'absolute', top: 0, left: 0, width: 120, height: 1 }}
      >
        <iOS.Text
          text="Sung words"
          swiftStyle={{ opacity: 0.02, accessibilityLabelWithText: 'Sung words' }}
        />
        <iOS.ViewSlot.Content>
          {actions.map((action) => (
            <iOS.Button key={action.name} label={action.label} onPress={() => run(action.name)} />
          ))}
        </iOS.ViewSlot.Content>
      </iOS.ViewSlot>
      {children}
    </div>
  );
}
