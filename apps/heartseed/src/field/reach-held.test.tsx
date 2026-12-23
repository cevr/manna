/* oxlint-disable effect/noAsyncFunction, effect/noNewPromise, effect/noGlobals, effect/noNullish, effect/noFixedWaitInTests, effect/noRuntimeTypeof, eslint/no-await-in-loop -- the case mounts the root route in happy-dom through React's promise-based `act`, under a registry whose subscriptions it holds (a proxy that binds the registry's own methods), and hands each turn over in `act` on the host's clock until the frame it waits on lands; the DOM answers an absent node or attribute as null or undefined. */

/**
 * One view of Say it decides both whether `Your field` is offered and
 * whether the field stays open: with every root subscriber's news of Say it
 * held back, a tap in the first frame that offers the control after a
 * growing recital opens the field. That recital, left before its `Next`,
 * writes nothing; the next one's record lands at its `Next`, and the
 * control opens the field while its chime still sounds. Each recital is
 * ended by a tap on `Listening`, never by its script's clock. The
 * control's place outside Today's scroll view is `reach.test.tsx`'s.
 */

import { RegistryContext } from '@effect/atom-react';
import { describe, expect, it } from 'bun:test';
import { Effect, Layer } from 'effect';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import passage from 'virtual:heartseed-passage';

import Root from '../../app/index';
import { appLayer, runtime, sayItView } from '../app';
import { recite, scriptedSource } from '../dictation/script';
import { Chime } from '../garden';
import { Haptics, type Recall } from '../sayit';
import { store } from '../store';
import { clockOf, START } from '../test/clock';
import { deadline } from '../test/elapsed';
import { heldOn, recallOf } from '../test/field-model';
import { record } from '../test/field-rig';
import { device } from '../test/one';
import { MINUTE } from '../test/session-model';
import { voiceSource } from '../voice/source';

/** A recall of the passage at a seed long ago, so the next recital grows it. */
const PLANTED = recallOf(passage.reference, Date.UTC(2020, 0, 1, 12), 3, 0);

/** The recall the reader's recital said at `startedAt` leaves: its 37 words, one skipped. */
const said = (startedAt: number): Recall => ({
  reference: passage.reference,
  startedAt,
  offset: 0,
  grade: 2,
  suggested: 2,
  words: 37,
  missed: 1,
  peeked: 0,
  extra: 0,
});

describe('the way to the field', () => {
  it('opens at a tap in the first frame that offers it after a growing recital, with the root’s news of Say it held back, and keeps a recital only at its Next', async () => {
    device.launch([record(PLANTED)]);
    const time = { now: START };
    const chimes = { sounding: 0 };
    const chimed = Promise.withResolvers<void>();
    const layer = appLayer({
      source: scriptedSource(recite(passage.text, { skip: [10], every: 5 })),
      haptics: Layer.succeed(Haptics, Haptics.of({ tick: Effect.void })),
      store,
      chime: Layer.succeed(
        Chime,
        Chime.of({
          grow: () =>
            Effect.promise(() => {
              chimes.sounding += 1;
              return chimed.promise;
            }),
        }),
      ),
      voice: voiceSource,
    }).pipe(Layer.provideMerge(clockOf(time)));
    const registry = AtomRegistry.make({ initialValues: [[runtime.layer, layer]] });
    const hold = { on: false, subscribers: 0, held: [] as Array<() => void> };
    const subscribe: AtomRegistry.AtomRegistry['subscribe'] = (atom, f, options) => {
      if (atom !== sayItView) return registry.subscribe(atom, f, options);
      hold.subscribers += 1;
      const mine = hold.subscribers;
      return registry.subscribe(
        atom,
        (value) => {
          if (hold.on && mine < hold.subscribers) hold.held.push(() => f(value));
          else f(value);
        },
        options,
      );
    };
    const held: AtomRegistry.AtomRegistry = new Proxy(registry, {
      get: (target, key) => {
        if (key === 'subscribe') return subscribe;
        const value: unknown = Reflect.get(target, key, target);
        if (typeof value === 'function') return value.bind(target);
        return value;
      },
    });
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    await act(async () =>
      root.render(
        <RegistryContext.Provider value={held}>
          <Root />
        </RegistryContext.Provider>,
      ),
    );
    const button = (label: string) =>
      [...host.querySelectorAll('[role="button"]')].find(
        (node) => node.getAttribute('aria-label') === label,
      );
    const headings = () =>
      [...host.querySelectorAll('[role="heading"]')].map((node) => node.textContent);
    const until = async (holds: () => boolean, ms = 3000) => {
      const late = deadline(ms);
      while (!holds()) {
        if (late()) return false;
        await act(() => new Promise((resolve) => setTimeout(resolve, 1)));
      }
      return true;
    };
    const click = (node: Element | undefined) =>
      node?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    expect(await until(() => button('Start') !== undefined)).toBe(true);
    await act(async () => click(button('Start')));
    expect(await until(() => button('Your field') !== undefined)).toBe(true);
    await act(async () => click(button('Your field')));
    expect(await until(() => headings().includes('Your field'))).toBe(true);
    await act(async () => click(button('Start')));
    expect(await until(() => button('Say it') !== undefined)).toBe(true);
    hold.on = true;
    await act(async () => click(button('Say it')));
    expect(await until(() => button('Listening') !== undefined)).toBe(true);
    expect(button('Your field') === undefined).toBe(true);
    const tapped = { at: 0 };
    const watch = new MutationObserver(() => {
      if (tapped.at > 0 || button('Your field') === undefined) return;
      tapped.at = 1;
      click(button('Your field'));
    });
    watch.observe(host, { subtree: true, childList: true, attributes: true, characterData: true });
    await act(async () => click(button('Listening')));
    expect(await until(() => tapped.at > 0)).toBe(true);
    watch.disconnect();
    await until(() => false, 20);
    expect({ held: hold.held.length > 0, headings: headings() }).toEqual({
      held: true,
      headings: ['Your field'],
    });
    hold.on = false;
    await act(async () => {
      for (const each of hold.held) each();
    });
    time.now += MINUTE;
    await act(async () => click(button('Start')));
    expect(await until(() => button('Say it') !== undefined)).toBe(true);
    await act(async () => click(button('Say it')));
    expect(await until(() => button('Listening') !== undefined)).toBe(true);
    await act(async () => click(button('Listening')));
    expect(await until(() => button('Next') !== undefined)).toBe(true);
    await act(async () => click(button('Next')));
    expect(await until(() => chimes.sounding > 0)).toBe(true);
    await act(async () => click(button('Your field')));
    expect(await until(() => headings().includes('Your field'))).toBe(true);
    chimed.resolve();
    await act(async () => root.unmount());
    host.remove();
    expect(device.disk.size).toBe(2);
    expect(heldOn(device.disk)).toEqual([PLANTED, said(START + MINUTE)]);
    expect(chimes.sounding).toBe(1);
  });
});
