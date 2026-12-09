/* oxlint-disable effect/noAsyncFunction, effect/noNullish -- the device is One's promise-based player at a host boundary: each test awaits its calls, and its player reports a missing error as null. */

import { describe, expect, test } from 'bun:test';

import { deviceOver, type Instance, type InstanceStatus } from './device';

const fake = () => {
  const calls: string[] = [];
  let s: InstanceStatus = {
    currentTime: 0,
    duration: Number.NaN,
    didJustFinish: false,
    error: null,
    isBuffering: false,
    isLoaded: false,
    playing: false,
  };
  const instance: Instance = {
    play: () => void calls.push('play'),
    pause: () => void calls.push('pause'),
    seekTo: async (seconds) => {
      calls.push(`seekTo ${seconds}`);
      s = { ...s, currentTime: seconds, didJustFinish: false };
    },
    replace: (source) => void calls.push(`replace ${source}`),
    setPlaybackRate: (rate) => void calls.push(`rate ${rate}`),
    setNowPlayingInfo: async () => void calls.push('announce'),
    clearNowPlayingInfo: async () => void calls.push('clear'),
    getStatus: () => s,
  };
  const set = (next: Partial<InstanceStatus>) => {
    s = { ...s, ...next };
  };
  const watched: string[] = [];
  const device = deviceOver(
    () => instance,
    {
      watchRemoteCommands: (onEvent) => {
        watched.push('watch');
        onEvent({ type: 'pause' });
        return () => void watched.push('unwatch');
      },
    },
    {
      getState: async () => ({ isConnected: true }),
      addStateListener: () => ({ remove: () => {} }),
    },
  );
  return { calls, set, watched, audio: device.audio };
};

describe("the One 3 device: One 2's session over an AudioPlayer", () => {
  test('idle before a play; a play loads and starts the recording at the rate told first (H7)', async () => {
    const { calls, audio } = fake();
    expect((await audio.getPlaybackStatus()).state).toBe('idle');
    await audio.setPlaybackRate(0.9);
    const status = await audio.play('https://hymns.cvr.im/100.m4a');
    expect(status.state).toBe('loading');
    expect(calls).toEqual(['rate 0.9', 'replace https://hymns.cvr.im/100.m4a', 'play']);
  });
  test('a seek is refused until the recording is ready, then lands', async () => {
    const { set, audio } = fake();
    await audio.play('a');
    expect(audio.seek(30_000)).rejects.toThrow('E_AUDIO_STATE');
    set({ isLoaded: true, playing: true, duration: 120 });
    const landed = await audio.seek(30_000);
    expect(landed).toEqual({ state: 'playing', positionMs: 30_000, durationMs: 120_000 });
  });
  test('waiting on the network while it should play reads loading; paused reads paused', async () => {
    const { set, audio } = fake();
    await audio.play('a');
    set({ isLoaded: true, isBuffering: true });
    expect((await audio.getPlaybackStatus()).state).toBe('loading');
    expect((await audio.pause()).state).toBe('paused');
  });
  test('ended at the end; resume starts it from its start again', async () => {
    const { calls, set, audio } = fake();
    await audio.play('a');
    set({ isLoaded: true, didJustFinish: true, currentTime: 120, duration: 120 });
    expect((await audio.getPlaybackStatus()).state).toBe('ended');
    await audio.resume();
    expect(calls.slice(-2)).toEqual(['seekTo 0', 'play']);
  });
  test('an error reads failed; stop lets the recording go and clears the lock screen', async () => {
    const { calls, set, audio } = fake();
    await audio.play('a');
    set({ error: 'offline' });
    expect((await audio.getPlaybackStatus()).state).toBe('failed');
    await audio.stop();
    expect(calls.slice(-3)).toEqual(['pause', 'replace null', 'clear']);
    expect((await audio.getPlaybackStatus()).state).toBe('idle');
  });
  test("the lock screen's presses come from One's own listener, until let go (H10)", () => {
    const { watched, audio } = fake();
    const heard: unknown[] = [];
    const stop = audio.watchRemoteCommands((event) => void heard.push(event));
    stop();
    expect(heard).toEqual([{ type: 'pause' }]);
    expect(watched).toEqual(['watch', 'unwatch']);
  });
});
