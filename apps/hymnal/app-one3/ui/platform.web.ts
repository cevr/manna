import { serifFamilies } from '~/reader/reading-choices';

/** Whether the app runs in a browser: here, on the web (`platform.ts` is a phone's). */
export const onWeb = true;

/** The reader's serif in a browser: the browser's own, as v2's on the web. */
export const serifFamily = serifFamilies.default;

/** The app's face in a browser: v2 web's stack, react-native-web's. */
export const sansFamily =
  '-apple-system, "system-ui", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
