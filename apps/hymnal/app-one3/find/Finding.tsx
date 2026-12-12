/**
 * The find beyond a phone: the web's home keeps its own search field and
 * results (`home/Home.tsx`), as v2's web does, so the screens and the
 * player's bar (`bar`) stand as they are, with no find bar or drums.
 */

import type { ReactNode } from 'react';

export function Finding({
  children,
  bar,
}: {
  readonly children: ReactNode;
  readonly bar: ReactNode;
}) {
  return (
    <>
      {children}
      {bar}
    </>
  );
}
