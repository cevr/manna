/* oxlint-disable effect/noNewPromise -- the takes' own seam: a take answers in a promise. */

import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { type Take, everyTake, recorderStop } from '../tools/ios-takes.ts';

/** The films `takes` in order, and how many were taken. */
const judged = (takes: ReadonlyArray<Take>) => {
  const names: string[] = [];
  return everyTake((name) => {
    const take = takes[names.length] ?? { ok: false, seen: 'none left' };
    names.push(name);
    return Promise.resolve(take);
  }).then((answer) => ({ ...answer, names }));
};
const right: Take = { ok: true, seen: 'widest 12.7' };
const wrong: Take = { ok: false, seen: 'widest 8.0' };
const lost: Take = { ok: false, seen: 'nothing', unread: 'the recorder wrote no frames' };

describe('a check read from three films', () => {
  it.effect('fails on one wrong film, whichever it is, and never takes it again', () =>
    Effect.gen(function* () {
      for (const takes of [
        [wrong, right, right],
        [right, wrong, right],
        [right, right, wrong],
      ]) {
        const { ok, seen, names } = yield* Effect.promise(() => judged(takes));
        expect(ok).toBe(false);
        expect(seen).toContain('WRONG: widest 8.0');
        expect(names).toEqual(['1', '2', '3']);
      }
      expect((yield* Effect.promise(() => judged([right, right, right]))).ok).toBe(true);
    }),
  );

  it.effect('takes a film the recorder lost again, at most twice, and says so', () =>
    Effect.gen(function* () {
      const cured = yield* Effect.promise(() => judged([right, lost, right, right]));
      expect(cured.ok).toBe(true);
      expect(cured.seen).toContain(
        'film 2 unread (the recorder wrote no frames: nothing), retaken',
      );
      const gone = yield* Effect.promise(() => judged([lost, lost, lost, right, right]));
      expect(gone.ok).toBe(false);
      expect(gone.names).toEqual(['1', '1-1', '1-2', '2', '3']);
    }),
  );

  it.effect('names the recorder only by frames missing or alike while the screen moves', () =>
    Effect.sync(() => {
      const stop = (widths: ReadonlyArray<number>) =>
        recorderStop(
          widths,
          (w) => w > 8.5,
          (a, b) => a === b,
        );
      expect(stop([])).toMatch(/no frames/);
      expect(stop([8, 8, 12, 11, 11, 11, 11, 9, 8])).toMatch(/stopped mid-motion/);
      expect(stop([8, 8, 8, 8, 8, 8])).toBeUndefined();
      expect(stop([8, 9, 8.8, 8.6, 8, 8, 8, 8])).toBeUndefined();
      expect(stop([8, 12.8, 12, 12, 11, 10, 9, 8, 8, 8, 8])).toBeUndefined();
    }),
  );
});
