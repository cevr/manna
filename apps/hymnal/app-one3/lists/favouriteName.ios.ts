/**
 * The page's Favourite button's name on iOS: `Favourite`, and
 * `Favourite, selected` while the hymn is a favourite. One 3.26.4 hands iOS
 * no selected trait from `aria-selected` on a button, so VoiceOver hears
 * v2's state (`Selected, Favourite, button`) through the name instead:
 * `Favourite, selected, button`.
 */
export const favouriteName = (on: boolean): string => (on && 'Favourite, selected') || 'Favourite';
