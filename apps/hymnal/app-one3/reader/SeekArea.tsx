/**
 * The sung words' column where a platform has no held seek of its own: the
 * web's is `SeekArea.web.tsx`, the iPhone's `SeekArea.ios.tsx`.
 */

import type { ReactNode } from 'react';

import type { WordSeek } from './seek';

export function SeekArea({ children }: { readonly seek: WordSeek; readonly children: ReactNode }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>{children}</div>;
}
