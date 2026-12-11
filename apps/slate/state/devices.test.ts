/**
 * The device choice over seeded device lists: the remembered device while it
 * is still there, else the iPhone when one is there, else the first; never a
 * device the list does not hold, and none from an empty list.
 */

import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';

import { type Device, type Kind, pick } from './devices';

const seeded = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const kinds: ReadonlyArray<Kind> = ['iphone', 'builtin', 'external'];

/** Nothing remembered, a device of the list, or one no longer connected. */
const rememberedOf = (
  random: () => number,
  devices: ReadonlyArray<Device>,
): Option.Option<string> => {
  if (random() < 0.3) return Option.none();
  const listed = devices[Math.floor(random() * devices.length)];
  if (random() < 0.5 && listed) return Option.some(listed.id);
  return Option.some('gone');
};

describe('the device choice', () => {
  it('picks the remembered device, else the iPhone, else the first, over seeded lists', () => {
    const random = seeded(11);
    for (let run = 0; run < 500; run += 1) {
      const count = Math.floor(random() * 5);
      const devices: Device[] = Array.from({ length: count }, (_, i) => ({
        id: `d${Math.floor(random() * 6)}-${i}`,
        name: `Device ${i}`,
        kind: kinds[Math.floor(random() * kinds.length)] ?? 'external',
      }));
      const remembered = rememberedOf(random, devices);
      const picked = pick(devices, remembered);
      if (count === 0) {
        expect(Option.isNone(picked)).toBe(true);
        continue;
      }
      const chosen = Option.getOrThrow(picked);
      expect(devices).toContain(chosen);
      const kept = Option.flatMap(remembered, (id) =>
        Option.fromNullishOr(devices.find((d) => d.id === id)),
      );
      const phone = devices.find((d) => d.kind === 'iphone');
      if (Option.isSome(kept)) expect(chosen).toBe(kept.value);
      else if (phone) expect(chosen).toBe(phone);
      else expect(Option.some(chosen)).toEqual(Option.fromNullishOr(devices[0]));
    }
  });

  it('picks the iPhone when nothing is remembered, wherever it lies in the list', () => {
    const devices: Device[] = [
      { id: 'face', name: 'FaceTime HD Camera', kind: 'builtin' },
      { id: 'cam', name: 'USB Camera', kind: 'external' },
      { id: 'phone', name: "Cristian's iPhone Camera", kind: 'iphone' },
    ];
    expect(pick(devices, Option.none())).toEqual(Option.fromNullishOr(devices[2]));
    expect(pick(devices, Option.some('cam'))).toEqual(Option.fromNullishOr(devices[1]));
    expect(pick(devices.slice(0, 2), Option.some('phone'))).toEqual(
      Option.fromNullishOr(devices[0]),
    );
    expect(pick([], Option.some('phone'))).toEqual(Option.none());
  });
});
