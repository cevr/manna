import { One } from 'one';

/**
 * One's audio session, the app's playback calls. One 2 serves it as
 * `One.Audio`, with `setPlaybackRate` from `patches/one@2.22.0.patch`; One 3's
 * session has no rate, so its build reads this module from
 * `vite/audio-session.one3.js` instead (`alias` in one.config.ts).
 */
export const audioSession = One.Audio;
