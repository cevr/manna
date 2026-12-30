/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNewPromise, effect/noFixedWaitInTests, effect/noNewError, effect/noThrowStatement, effect/noTestLifecycleHooks, eslint/no-await-in-loop -- each case plants one way a wait goes wrong; src/clock.test.ts runs this file on its own and reads which case bun names. */

import { afterAll, expect, it } from 'bun:test';
import { constFalse, constTrue } from 'effect/Function';
import { act } from 'react';
import { createRoot } from 'react-dom/client';

import { claimWaits, deadline, PAUSE, waitUntil } from './elapsed';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const tick = () => sleep(1);
const OVER = PAUSE + 1;

it('ran out, its answer read or not, the waits read by the case itself', async () => {
  const late = deadline(OVER + 2);
  const [, read] = await Promise.all([
    waitUntil(constFalse, OVER, tick),
    waitUntil(constFalse, OVER + 1, tick),
  ]);
  while (!late()) await tick();
  expect([read, late()]).toEqual([false, true]);
  expect(() => claimWaits('a case')).toThrow('read by src/test/setup.ts alone, not a case');
});

it('left without await', () => {
  const after = async () => {
    await waitUntil(constFalse, OVER, tick);
    throw new Error('a left wait answered in a later case');
  };
  void after();
});

it('next after the left one, with a met wait and one still in time', async () => {
  const late = deadline(60_000);
  expect(await waitUntil(constTrue, OVER, tick)).toBe(true);
  expect(late()).toBe(false);
});

it('known miss: pauses in a loop, and turns counted with no deadline', async () => {
  const pauses = async () => {
    for (const pause of [PAUSE, 5]) expect(await waitUntil(constFalse, pause, tick)).toBe(false);
  };
  const turns = async () => {
    for (let turn = 0; turn < 12; turn += 1) await sleep(5);
  };
  await Promise.all([pauses(), turns()]);
});

const turn = () => act(tick);
const quick = () => act(async () => {});
/** Whether React still draws a mount as its `act` ends: false once overlapping `act`s have left it inside one. */
const draws = async () => {
  await act(() => sleep(3));
  const host = document.createElement('p');
  await act(async () => createRoot(host).render('drawn'));
  return host.textContent === 'drawn';
};

it('begun beside another act, met and awaited', async () => {
  const seen = { on: false };
  const wait = waitUntil(() => seen.on, 1000, turn);
  await quick();
  seen.on = true;
  expect(await wait).toBe(true);
});

it('next after the one begun beside an act', async () => {
  expect(await draws()).toBe(true);
});

it('left without await beside another act, code after it', async () => {
  const after = async () => {
    await waitUntil(constFalse, 1000, turn);
    throw new Error('a left wait answered in a later case');
  };
  void after();
  await quick();
  await sleep(5);
});

it('next after the one left beside an act', async () => {
  expect(await draws()).toBe(true);
});

it('left without await while another wait is met', async () => {
  void waitUntil(constFalse, 1000, turn);
  expect(await waitUntil(deadline(5), 1000, turn)).toBe(true);
});

it('next after the one left beside a wait', async () => {
  expect(await draws()).toBe(true);
});

afterAll(async () => {
  await waitUntil(constFalse, OVER, tick);
});
