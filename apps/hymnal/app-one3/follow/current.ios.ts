/** The sung line's state on iOS, as v2's (`src/follow/current.native.ts`): `selected` (`aria-selected`) alone. */
export const currentOf = (on: boolean) => ({ 'aria-selected': on });

/**
 * A line's name on iOS: its words, and `<words>, selected` while it is
 * sung. One 3.26.4 hands iOS no selected trait from `aria-selected` on a
 * host view, so VoiceOver hears v2's state (`Selected, <words>`) through
 * the name instead, as the Favourite button's (`lists/favouriteName.ios.ts`).
 */
export const sungName = (words: string, on: boolean): string =>
  (on && `${words}, selected`) || words;
