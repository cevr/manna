/**
 * A hand scroll on the hymn's scroll on the web, as v2's
 * (`src/follow/hand.ts`): a wheel or a touch moving on the page starts the
 * hand pause; a scroll the follow asks for fires neither. On iOS the
 * native scroll's drag does it (`hand.ios.ts`, the scroll's `drag-start`).
 */
export const handOf = (drag: () => void) => ({ onWheel: drag, onTouchMove: drag });
