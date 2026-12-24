/** Keys that move the page, or the place a reader is at on it. */
const MOVING = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab']);

/** Runs `moved` each time the reader moves himself, by hand or by key, until the function it gives is called. */
export const whenMoved = (moved: () => void): (() => void) => {
  const onKey = (event: KeyboardEvent) => {
    if (MOVING.has(event.key)) moved();
  };
  window.addEventListener('wheel', moved, { passive: true });
  window.addEventListener('touchmove', moved, { passive: true });
  window.addEventListener('pointerdown', moved, { passive: true });
  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('wheel', moved);
    window.removeEventListener('touchmove', moved);
    window.removeEventListener('pointerdown', moved);
    window.removeEventListener('keydown', onKey);
  };
};
