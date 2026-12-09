/* oxlint-disable effect/noAsyncFunction, effect/noNullish, effect/noNewPromise, effect/noNewError -- a host boundary: One's AudioPlayer takes and gives promises and nulls, and the session contract (`Device`) is promise-based, refusing an early seek with an Error as One 2's session did. */

/**
 * The device the player plays through in the One 3 app: one of One 3's
 * `AudioPlayer`s, told the calls One 2's `Audio` session took (`Device`,
 * `src/player/playback-on.ts`). One 3's session (`One.Audio.play`) has no
 * rate, and the recording plays at the hymn's tempo, so the player is an
 * instance, which has one (`setPlaybackRate`, pitch kept), and this module
 * keeps the session's ways: `play` loads and starts a recording in place of
 * the one before, `resume` starts an ended one from its start again, a seek
 * is refused until the recording is ready (the playback asks again), and
 * `stop` lets the recording go and clears the lock screen. The status reads
 * as the session's: idle with no recording, failed on an error, ended at the
 * end, loading until ready and while a play waits on the network, then
 * playing or paused.
 */

import { Option } from 'effect';

import type { Device } from '~/player/playback-on';
import type { Announcement, Status } from '~/player/player';

/** What an `AudioPlayer` reports, as the device reads it. */
export interface InstanceStatus {
  readonly currentTime: number;
  readonly duration: number;
  readonly didJustFinish: boolean;
  readonly error: string | null;
  readonly isBuffering: boolean;
  readonly isLoaded: boolean;
  readonly playing: boolean;
}

/** The calls of One 3's `AudioPlayer` the device makes. */
export interface Instance {
  play(): void;
  pause(): void;
  seekTo(seconds: number): Promise<void>;
  replace(source: string | null): void;
  setPlaybackRate(rate: number): void;
  setNowPlayingInfo(info: Announcement): Promise<void>;
  clearNowPlayingInfo(): Promise<void>;
  getStatus(): InstanceStatus;
}

/** A refusal in the session's words: the recording is not ready for the call. */
const notReady = () => Promise.reject(new Error('E_AUDIO_STATE: the recording is not ready'));

/** The session's status of `instance` holding `uri` (none: idle), wanting to play or not. */
export const statusOf = (
  s: InstanceStatus,
  uri: string | undefined,
  wantsPlay: boolean,
): Status => {
  const positionMs = Math.max(0, s.currentTime * 1000);
  const durationMs = Option.match(
    Option.liftPredicate(s.duration, (d) => Number.isFinite(d) && d > 0),
    { onNone: () => ({}), onSome: (d) => ({ durationMs: d * 1000 }) },
  );
  const at = (state: Status['state']): Status => ({ state, positionMs, ...durationMs });
  if (uri === undefined) return { state: 'idle', positionMs: 0 };
  if (s.error !== null) return at('failed');
  if (s.didJustFinish) return at('ended');
  if (!s.isLoaded) return at('loading');
  if (s.playing) return at('playing');
  if (s.isBuffering && wantsPlay) return at('loading');
  return at('paused');
};

/**
 * The session's calls over the instance `make` gives at the first call,
 * with One's lock-screen commands (`remote`) and connection (`network`).
 */
export const deviceOver = (
  make: () => Instance,
  remote: Pick<Device['audio'], 'watchRemoteCommands'>,
  network: Device['network'],
): Device => {
  let made: Instance | undefined;
  const instance = () => {
    made ??= make();
    return made;
  };
  let uri: string | undefined;
  let wantsPlay = false;
  const status = () => statusOf(instance().getStatus(), uri, wantsPlay);
  const audio: Device['audio'] = {
    setPlaybackRate: async (rate) => instance().setPlaybackRate(rate),
    play: async (next) => {
      uri = next;
      wantsPlay = true;
      instance().replace(next);
      instance().play();
      return status();
    },
    pause: async () => {
      wantsPlay = false;
      instance().pause();
      return status();
    },
    resume: async () => {
      if (uri === undefined) return status();
      if (instance().getStatus().didJustFinish) await instance().seekTo(0);
      wantsPlay = true;
      instance().play();
      return status();
    },
    seek: async (positionMs) => {
      const now = status();
      if (now.state === 'idle' || now.state === 'failed' || !instance().getStatus().isLoaded)
        return notReady();
      await instance().seekTo(positionMs / 1000);
      return status();
    },
    stop: async () => {
      wantsPlay = false;
      if (made === undefined) return;
      made.pause();
      made.replace(null);
      uri = undefined;
      await made.clearNowPlayingInfo();
    },
    getPlaybackStatus: async () => status(),
    setNowPlayingInfo: (announcement) => instance().setNowPlayingInfo(announcement),
    watchRemoteCommands: (onEvent) => remote.watchRemoteCommands(onEvent),
  };
  return { audio, network };
};
