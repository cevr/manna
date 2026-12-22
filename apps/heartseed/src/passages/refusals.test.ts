/* oxlint-disable effect/noAsyncFunction, effect/noNullish, effect/noThrowStatement, effect/noNewError -- the stand-in reads an absent key as undefined, and refuses a write by throwing from its disk as a refused device write does; the walk is awaited as the file loads, so no case pays for it inside its time limit. */

/**
 * The law of a refused save (`app-one3/state/test/refusals-law.ts`) over
 * the app's own store on the device stand-in: the older one-verse passages
 * move, and the reader removes, adds and plants, while the device refuses
 * writes one key at a time.
 *
 * It catches a removed verse that comes back at a later launch, a verse
 * shown both as a passage and as a single verse, a verse lost by a write
 * made while a move is unfinished, and an answer the store does not keep.
 */

import { describe, expect, it } from 'bun:test';
import { Effect } from 'effect';

import { store } from '../store';
import { device } from '../test/one';
import { faultsOver, type Rig } from '../../app-one3/state/test/refusals-law';

/** The device stand-in over `stored`, its disk refusing the writes it is told to by their key. */
const rigOn = (stored: Readonly<Record<string, string>>): Rig => {
  device.launch(Object.entries(stored));
  const refusals: string[] = [];
  const { disk } = device;
  const set = disk.set.bind(disk);
  disk.set = (key, value) => {
    const at = refusals.indexOf(key);
    if (at < 0) return set(key, value);
    refusals.splice(at, 1);
    throw new Error('test device: set refused');
  };
  return {
    stored: (key) => disk.get(key) ?? undefined,
    store,
    refuse: (key) => void refusals.push(key),
    pending: () => refusals,
  };
};

/** What the walk finds, once for the cases below. */
const faults = await Effect.runPromise(faultsOver(rigOn));

describe('a save the device refuses', () => {
  it('never shows again, at any launch, a verse the reader removed', () => {
    expect(faults.walked).toBe(2240);
    expect(faults.returned).toEqual([]);
  });

  it('never shows a verse twice in one launch', () => {
    expect(faults.doubled).toEqual([]);
  });

  it('shows and stores what the answers said the reader holds, no verse lost', () => {
    expect(faults.untrue).toEqual([]);
  });
});
