/* oxlint-disable effect/noNullish -- a missing key is no value and a call on the whole store fails with no key, both undefined as Effect's KeyValueStore answers them. */

/**
 * The One 3 store over whatever opens it: it answers only what the
 * database answered. It opens at its first call, under the name v2's
 * database has, once a launch, and again after an open that failed; a call
 * the phone refuses is a failure with its method and key, never a missing
 * value or a write reported done; and it closes with its scope the handle
 * it opened and no other.
 */

import { describe, expect, it } from 'bun:test';

import { Effect, Layer, Logger, Result } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as TestClock from 'effect/testing/TestClock';

import { storeOn } from './store';
import { type Phone, phoneWith } from './test/phone';

const SWITCH = 'heartseed/voice/enabled';
const RECALL = 'heartseed/recall/John 11:35/1775034000000';

/** One launch: the store built anew over `phone` and `use` run over it. */
const launch = <A>(
  phone: Phone,
  use: (store: KeyValueStore.KeyValueStore) => Effect.Effect<A, KeyValueStore.KeyValueStoreError>,
) =>
  Effect.flatMap(KeyValueStore.KeyValueStore, use).pipe(
    Effect.provide(
      storeOn(phone.open).pipe(
        Layer.provideMerge(Layer.merge(TestClock.layer(), Logger.layer([]))),
      ),
    ),
  );

/** A call's answer, or the method and key it failed with. */
const answer = <A>(effect: Effect.Effect<A, KeyValueStore.KeyValueStoreError>) =>
  Effect.map(
    Effect.result(effect),
    Result.match({
      onSuccess: (value) => ({ value }),
      onFailure: (error) => ({ failed: error.method, key: error.key }),
    }),
  );

describe('the store over One 3’s key-value database', () => {
  it('opens the database v2 named at its first call, once a launch, and a later launch reads what an earlier one wrote', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith();
        const first = yield* launch(phone, (store) =>
          Effect.gen(function* () {
            const before = phone.count('open');
            yield* store.set(SWITCH, 'false');
            yield* store.set(RECALL, '{}');
            return { before, keys: yield* store.keys, size: yield* store.size };
          }),
        );
        expect(first).toEqual({ before: 0, keys: [RECALL, SWITCH], size: 2 });
        expect(phone.names).toEqual(['heartseed']);
        expect(yield* launch(phone, (store) => store.get(SWITCH))).toBe('false');
        expect(phone.names).toEqual(['heartseed', 'heartseed']);
      }),
    ));

  it('reads a missing key as no value, removes one key alone, and clears them all', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [SWITCH]: 'true', [RECALL]: '{}' });
        const read = yield* launch(phone, (store) =>
          Effect.gen(function* () {
            yield* store.remove(SWITCH);
            return { gone: yield* store.get(SWITCH), kept: yield* store.get(RECALL) };
          }),
        );
        expect(read).toEqual({ gone: undefined, kept: '{}' });
        expect([...phone.disk.keys()]).toEqual([RECALL]);
        yield* launch(phone, (store) => store.clear);
        expect(phone.disk.size).toBe(0);
      }),
    ));

  it('fails each call whose open is refused, writes nothing for it, and opens at the next call once the phone can', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [RECALL]: '{}' });
        phone.refuse('open', 2);
        const met = yield* launch(phone, (store) =>
          Effect.gen(function* () {
            return [
              yield* answer(store.keys),
              yield* answer(store.set(SWITCH, 'false')),
              yield* answer(store.keys),
              yield* answer(store.get(RECALL)),
            ];
          }),
        );
        expect(met).toEqual([
          { failed: 'keys', key: undefined },
          { failed: 'set', key: SWITCH },
          { value: [RECALL] },
          { value: '{}' },
        ]);
        expect(phone.calls).toEqual(['open', 'open', 'open', 'keys', `get ${RECALL}`, 'close']);
      }),
    ));

  it('fails a call the phone refuses with its method and key, and answers the next one afresh on the same handle', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const phone = phoneWith({ [RECALL]: '{"a":1}' });
        for (const method of ['keys', 'get', 'set', 'remove', 'clear'] as const)
          phone.refuse(method, 1);
        const met = yield* launch(phone, (store) =>
          Effect.gen(function* () {
            return [
              yield* answer(store.keys),
              yield* answer(store.get(RECALL)),
              yield* answer(store.set(RECALL, '{"a":2}')),
              yield* answer(store.remove(RECALL)),
              yield* answer(store.clear),
              yield* answer(store.get(RECALL)),
            ];
          }),
        );
        expect(met).toEqual([
          { failed: 'keys', key: undefined },
          { failed: 'get', key: RECALL },
          { failed: 'set', key: RECALL },
          { failed: 'remove', key: RECALL },
          { failed: 'clear', key: undefined },
          { value: '{"a":1}' },
        ]);
        expect(phone.count('open')).toBe(1);
      }),
    ));

  it('closes with its scope the handle it opened and no other, and a refused close ends the launch all the same', () =>
    Effect.runPromise(
      Effect.gen(function* () {
        const closes = (phone: Phone) =>
          Effect.gen(function* () {
            const value = yield* launch(phone, (store) => Effect.as(answer(store.get(RECALL)), 1));
            return [value, phone.count('close')];
          });
        const unopened = phoneWith();
        yield* launch(unopened, () => Effect.void);
        expect(unopened.calls).toEqual([]);

        const down = phoneWith();
        down.refuse('open', 9);
        expect(yield* closes(down)).toEqual([1, 0]);

        const open = phoneWith();
        expect(yield* closes(open)).toEqual([1, 1]);

        const stuck = phoneWith();
        stuck.refuse('close', 1);
        expect(yield* closes(stuck)).toEqual([1, 1]);
      }),
    ));
});
