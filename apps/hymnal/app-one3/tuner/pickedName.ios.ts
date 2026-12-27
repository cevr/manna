/**
 * A string's name on iOS: v2's, and `<name>, selected` while picked. One
 * 3.23.0 hands iOS no selected trait from `aria-selected`, so VoiceOver hears
 * v2's state through the name instead, as the sung line's
 * (`follow/current.ios.ts`).
 */
export const pickedName = (name: string, picked: boolean): string =>
  (picked && `${name}, selected`) || name;
