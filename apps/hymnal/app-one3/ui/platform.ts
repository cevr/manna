import { serifFamilies } from '~/reader/reading-choices';

/** Whether the app runs in a browser: not here, on a phone (`platform.web.ts` is the web's). */
export const onWeb = false;

/** The reader's serif on a phone: Georgia, as v2's on iOS. */
export const serifFamily = serifFamilies.ios;

/** The app's face on a phone: the system's. */
export const sansFamily = 'system-ui, -apple-system, sans-serif';
