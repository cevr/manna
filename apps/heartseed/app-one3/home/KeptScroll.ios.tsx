import type { ScrollHandle } from 'one';
import { Scroll } from 'one/ui';
import { useRef } from 'react';

import type { KeptScrollProps } from './KeptScroll';
import { styles } from './styles';

/** The page's `KeptScroll` over the phone's own scroll view, which takes an offset through its handle once its content is laid out: before that it has no height to scroll. */
export function KeptScroll({ scrolled, onScrolled, children }: KeptScrollProps) {
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const view = useRef<ScrollHandle>(null);
  const opening = useRef(scrolled);
  const putBack = () => {
    if (opening.current > 0) view.current?.scrollTo({ x: 0, y: opening.current, animated: false });
    opening.current = 0;
  };
  return (
    <Scroll
      ref={view}
      data-testid="scroll"
      onContentLayout={putBack}
      onScroll={({ offset }) => onScrolled(offset.y)}
      style={styles.scroll}
      contentStyle={styles.scrolled}
    >
      {children}
    </Scroll>
  );
}
