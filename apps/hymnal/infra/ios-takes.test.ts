/* oxlint-disable effect/noNewPromise -- the takes' own seam: a take answers in a promise. */

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { type Take, everyTake } from '../tools/ios-takes.ts';

/** The films `takes` in order, and how many were taken. */
const judged = (takes: ReadonlyArray<Take>) => {
  const names: string[] = [];
  return everyTake((name) => {
    const take = takes[names.length] ?? { frames: 1, ok: false, seen: 'none left' };
    names.push(name);
    return Promise.resolve(take);
  }).then((answer) => ({ ...answer, names }));
};
const right: Take = { frames: 300, ok: true, seen: 'widest 12.7' };
const wrong: Take = { frames: 300, ok: false, seen: 'widest 8.0' };
const empty: Take = { frames: 0, ok: true, seen: 'nothing' };

describe('a check read from three films', () => {
  it.effect('fails on one film wrong or empty, whichever it is, and takes none again', () =>
    Effect.gen(function* () {
      for (const [bad, said] of [
        [wrong, 'WRONG: widest 8.0'],
        [empty, "FAILED, the recorder's: it wrote no frames"],
      ] as const)
        for (const takes of [
          [bad, right, right],
          [right, bad, right],
          [right, right, bad],
        ]) {
          const { ok, seen, names } = yield* Effect.promise(() => judged(takes));
          expect(ok).toBe(false);
          expect(seen).toContain(said);
          expect(names).toEqual(['1', '2', '3']);
        }
      expect((yield* Effect.promise(() => judged([right, right, right]))).ok).toBe(true);
    }),
  );
});
