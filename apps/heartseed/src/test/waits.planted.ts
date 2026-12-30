/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise, effect/noFixedWaitInTests, effect/noNewError, effect/noThrowStatement, effect/noNullish, effect/noTestLifecycleHooks, eslint/no-await-in-loop -- each case plants one way a wait goes wrong; src/clock.test.ts runs this file on its own and reads which case bun names. */

import { afterAll, expect, it } from 'bun:test';
import { constFalse, constTrue } from 'effect/Function';

import { claimWaits, deadline, PAUSE, waitUntil } from './elapsed';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const tick = () => sleep(1);
const OVER = PAUSE + 1;

it('ran out, its answer read or not', async () => {
  const late = deadline(OVER + 2);
  const [, read] = await Promise.all([
    waitUntil(constFalse, OVER, tick),
    waitUntil(constFalse, OVER + 1, tick),
  ]);
  while (!late()) await tick();
  expect([read, late()]).toEqual([false, true]);
});

it('left without await', () => {
  const after = async () => {
    await waitUntil(constFalse, OVER, tick);
    throw new Error('a left wait answered in a later case');
  };
  void after();
});

it('next after the left one, with a pause, a met wait and one still in time', async () => {
  const late = deadline(60_000);
  expect(
    await Promise.all([
      waitUntil(constFalse, PAUSE, tick),
      waitUntil(constTrue, OVER, tick),
      sleep(OVER + 9),
    ]),
  ).toEqual([false, true, undefined]);
  expect(late()).toBe(false);
});

it('reads the waits itself', async () => {
  await waitUntil(constFalse, OVER, tick);
  expect(() => claimWaits('a case')).toThrow('read by src/test/setup.ts alone, not a case');
});

it('known miss: pauses in a loop, and turns counted with no deadline', async () => {
  const pauses = async () => {
    for (let round = 0; round < 3; round += 1) await waitUntil(constFalse, 20, tick);
  };
  const turns = async () => {
    for (let turn = 0; turn < 12; turn += 1) await sleep(5);
  };
  await Promise.all([pauses(), turns()]);
});

afterAll(async () => {
  await waitUntil(constFalse, OVER, tick);
});
