import { Sheet as Native } from 'one/ui';
import type { ReactNode } from 'react';

import { look, MARGIN } from './look';
import { Pill } from './Pill';
import { role } from './tokens';

/** A sheet over the screen, in the reader's appearance as the window gives it: its title, `Done` outside the scroll, and what it holds. `Done` and a swipe down both tell `onDone`. */
export function Sheet({
  title,
  onDone,
  children,
}: {
  readonly title: string;
  readonly onDone: () => void;
  readonly children?: ReactNode;
}) {
  return (
    <Native.Root
      open
      onOpenChange={(open) => {
        if (!open) onDone();
      }}
    >
      <Native.Viewport>
        <Native.Popup style={{ backgroundColor: role('ground'), color: role('ink') }}>
          <div style={{ ...look.header, padding: `24px ${MARGIN}px 12px` }}>
            <Native.Title style={look.title}>{title}</Native.Title>
            <Pill label="Done" reach="text" onPress={onDone} />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              padding: `12px ${MARGIN}px calc(env(safe-area-inset-bottom) + 24px)`,
            }}
          >
            {children}
          </div>
        </Native.Popup>
      </Native.Viewport>
    </Native.Root>
  );
}
