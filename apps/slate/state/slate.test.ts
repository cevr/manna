import { describe, expect, it } from 'bun:test';
import { Effect, Option } from 'effect';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';

import { camera, makeSlate, phase, takes } from './slate';
import type { Native, Source } from './ports';

const phone: Source = { id: 'phone', name: 'iPhone Camera', kind: 'iphone' };
const face: Source = { id: 'face', name: 'FaceTime HD Camera', kind: 'builtin' };
const mic: Source = { id: 'mic', name: 'MacBook Microphone', kind: 'builtin' };

/** A Mac whose cameras can change, with an inbox in memory; it records what the window opened. */
const mac = (cameras: Array<Source>) => {
  const files = new Map<string, string>();
  const opened: string[] = [];
  const done = <A>(value: A) => Effect.succeed(value);
  const native: Native = {
    launch: done({ sample: Option.none(), inbox: Option.some('/inbox'), script: Option.none() }),
    access: done({ camera: 'granted', microphone: 'granted' }),
    authorize: done({ camera: 'granted', microphone: 'granted' }),
    sources: Effect.sync(() => ({ cameras: [...cameras], microphones: [mic] })),
    open: (id) => Effect.sync(() => opened.push(id)).pipe(Effect.as('1920×1080 30 fps')),
    openSample: () => done('sample'),
    close: Effect.void,
    record: (path) => Effect.sync(() => files.set(path, 'frames')),
    stop: done({ _tag: 'Written', seconds: 2 }),
    freeBytes: () => done(100 * 1024 ** 3),
    chooseFolder: () => done(Option.none()),
    makeFolder: () => Effect.void,
    list: () => Effect.sync(() => [...files.keys()].map((path) => path.slice('/inbox/'.length))),
    place: (from, to) =>
      Effect.sync(() => {
        if (files.has(to)) return false;
        files.set(to, files.get(from) ?? '');
        files.delete(from);
        return true;
      }),
    remove: (path) => Effect.sync(() => files.delete(path)),
    claim: () => done(true),
    release: () => Effect.void,
    readable: () => done(true),
    trash: (path) => Effect.sync(() => files.delete(path)),
    reveal: () => Effect.void,
    quit: Effect.void,
    onLevel: () => Effect.void,
    onSources: () => Effect.void,
  };
  const kept = { get: () => Effect.succeed(Option.none<string>()), set: () => Effect.void };
  return { native, kept, opened, repository: Option.none<string>() };
};

describe('the device choice around a take', () => {
  it('runs again when a take ends, so a camera lost mid-take gives way to one still there', () => {
    const cameras = [phone, face];
    const host = mac(cameras);
    const registry = AtomRegistry.make();
    const slate = makeSlate(registry, host);
    Effect.runSync(slate.effects.start);
    expect(Option.map(registry.get(camera), (d) => d.id)).toEqual(Option.some('phone'));
    Effect.runSync(slate.effects.press);
    expect(registry.get(phase)._tag).toBe('Recording');
    cameras.splice(0, 1);
    Effect.runSync(slate.effects.refresh);
    expect(host.opened).toEqual(['phone']);
    Effect.runSync(slate.effects.press);
    expect(registry.get(takes).length).toBe(1);
    expect(Option.map(registry.get(camera), (d) => d.id)).toEqual(Option.some('face'));
    expect(host.opened).toEqual(['phone', 'face']);
    expect(registry.get(phase)._tag).toBe('Live');
  });
});
