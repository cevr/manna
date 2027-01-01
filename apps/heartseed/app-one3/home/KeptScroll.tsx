import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';

import { styles } from './styles';

/** What both of the scroll views, the page's and the phone's, are given. */
export interface KeptScrollProps {
  readonly scrolled: number;
  readonly onScrolled: (offset: number) => void;
  readonly children: ReactNode;
}

/** A scroll view that opens at the offset `scrolled` had as it was first drawn, whatever it is later, and tells each offset it reaches. */
export function KeptScroll({ scrolled, onScrolled, children }: KeptScrollProps) {
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const view = useRef<HTMLElement | null>(null);
  const [opening] = useState(scrolled);
  useLayoutEffect(() => {
    if (view.current) view.current.scrollTop = opening;
  }, [opening]);
  return (
    <div
      ref={view}
      data-testid="scroll"
      onScroll={(event) => onScrolled(event.currentTarget.scrollTop)}
      style={{ ...styles.scroll, ...styles.scrolled }}
    >
      {children}
    </div>
  );
}
