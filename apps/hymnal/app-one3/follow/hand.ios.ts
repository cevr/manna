/** A hand scroll on iOS: the native scroll's drag (`drag-start`, read by the follow's `onScroll`), which a scroll the follow asks for never fires. */
export const handOf = (_drag: () => void) => ({});
