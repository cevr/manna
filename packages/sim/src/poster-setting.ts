/** PosterBoard's stored default that ends its drawing of the wallpaper gallery at each boot (`posters.ts`). */
export const DOMAIN = 'com.apple.PosterBoard.unprotectedUserDefaults';
export const KEY = 'KEYNOTE_MODE';

/** The command, run inside a booted simulator, that sets it. */
export const SET = ['defaults', 'write', DOMAIN, KEY, '-bool', 'true'] as const;
