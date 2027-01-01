import type { ReactNode } from 'react';

import { look, MARGIN } from './look';

/**
 * A screen: its head, clear of the notch, and its foot, clear of the home
 * indicator, both outside the scroll, so what must be reached without one
 * always is, and what scrolls between them. A screen with no foot clears the
 * indicator at the scroll's end. The head's `way` back stands first, for
 * VoiceOver too, and wraps over the title when the two do not fit.
 */
export function Page({
  title,
  way,
  foot,
  children,
}: {
  readonly title: string;
  readonly way?: ReactNode;
  readonly foot?: ReactNode;
  readonly children?: ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div
        style={{
          ...look.header,
          paddingTop: 'calc(env(safe-area-inset-top) + 16px)',
          paddingLeft: MARGIN,
          paddingRight: MARGIN,
          paddingBottom: 4,
        }}
      >
        {way}
        <h1 style={look.title}>{title}</h1>
      </div>
      <div
        data-testid="scroll"
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          gap: 28,
          paddingTop: 12,
          paddingLeft: MARGIN,
          paddingRight: MARGIN,
          paddingBottom: (foot && 12) || 'calc(env(safe-area-inset-bottom) + 12px)',
        }}
      >
        {children}
      </div>
      {foot && <div style={look.footer}>{foot}</div>}
    </div>
  );
}
