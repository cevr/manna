/** The sung line's state on the web, as v2's (`src/follow/current.ts`): `selected` and the current one (`aria-current`) while it is sung. */
export const currentOf = (on: boolean) => ({ 'aria-selected': on, 'aria-current': on });

/** A line's name on the web: its words, its state told by `aria-current`. */
export const sungName = (words: string, _on: boolean): string => words;
