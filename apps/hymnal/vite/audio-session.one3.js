/* oxlint-disable effect/noTryCatch, effect/noAsyncFunction, effect/noThrowStatement, effect/noNewError -- One's own promise API, mirrored for One 3's build: `setPlaybackRate` as patches/one@2.22.0.patch gives it to One 2, and its play swapping `window.Audio` back whatever One's play throws. */

import { One } from 'one';

let rate = 1;
let current;

const rated = (Original) =>
  function (src) {
    const audio = new Original(src);
    audio.preservesPitch = true;
    audio.playbackRate = rate;
    current = audio;
    return audio;
  };

/**
 * One 3's `One.Audio` session with the `setPlaybackRate` One 2 gets from
 * `patches/one@2.22.0.patch`, read in place of `src/audio-session.ts`
 * (`alias` in one.config.ts). One 3's web session makes each play's element
 * with `new window.Audio` before its first await, so a play made here hands
 * it a constructor that sets the rate kept, with the pitch kept, and keeps
 * the element so a later rate reaches the playing recording.
 */
export const audioSession = Object.freeze({
  ...One.Audio,
  play: (uri, options) => {
    if (typeof window === 'undefined') return One.Audio.play(uri, options);
    const Original = window.Audio;
    window.Audio = rated(Original);
    try {
      return One.Audio.play(uri, options);
    } finally {
      window.Audio = Original;
    }
  },
  setPlaybackRate: async (to) => {
    if (!Number.isFinite(to) || to <= 0 || to > 2) {
      throw new Error('Audio.setPlaybackRate: rate must be finite, above 0 and at most 2');
    }
    rate = to;
    if (current) current.playbackRate = to;
    return One.Audio.getPlaybackStatus();
  },
});
