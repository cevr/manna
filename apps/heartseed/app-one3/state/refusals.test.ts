/* oxlint-disable effect/noAsyncFunction -- the walk is awaited as the file loads, so no case pays for it inside its time limit. */

/**
 * The law of a refused save (`test/refusals-law.ts`) over the One 3
 * store: v2's own service, moving the older one-verse passages and taking
 * the reader's removes, adds and picks while the phone refuses writes one
 * key at a time.
 */

import { describe, expect, it } from 'bun:test';
import { Effect } from 'effect';

import { faultsOver, type Rig } from './test/refusals-law';
import { storeOn } from './store';
import { phoneWith } from './test/phone';

/** A phone over `stored`, opened through the One 3 store, refusing the writes it is told to by their key. */
const rigOn = (stored: Readonly<Record<string, string>>): Rig => {
  const phone = phoneWith(stored);
  return {
    stored: (key) => phone.disk.get(key),
    store: storeOn(phone.open),
    refuse: (key) => phone.refuse('set', 1, key),
    pending: phone.pending,
  };
};

/** What the walk finds, once for the cases below. */
const faults = await Effect.runPromise(faultsOver(rigOn));

describe('a save the phone refuses, over the One 3 store', () => {
  it('never shows again, at any launch, a verse the reader removed', () => {
    expect(faults.walked).toBe(2078);
    expect(faults.returned).toEqual([]);
  });

  it('never shows a verse twice in one launch', () => {
    expect(faults.doubled).toEqual([]);
  });

  it('shows and stores what the answers said the reader holds, no verse lost', () => {
    expect(faults.untrue).toEqual([]);
  });
});
