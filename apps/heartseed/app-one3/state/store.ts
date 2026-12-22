/**
 * The app's store on the device, over whatever opens it: a named key-value
 * database under Effect's KeyValueStore, which every v2 service of the
 * reader's data (the garden, the passages, the session, the voice, the
 * appearance) runs over unchanged.
 *
 * It opens at its first call and keeps the handle for the layer's life; a
 * call made while it is not open tries the open first, so an open that
 * throws fails that one call and the next call tries again. Each build of
 * the layer opens anew, and the handle it opened is closed when its scope
 * closes. A failure is a failure: every call answers only what the database
 * answered, and a call that throws (or whose open throws) fails with
 * `KeyValueStoreError`, logged with its method and key. Nothing stands in
 * for the device's store.
 */

import { Effect, Layer, MutableRef, Option } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';

/** The name of the app's store on the device, the one v2 opens. */
const NAME = 'heartseed';

/** An open key-value database, as One 3's `Database.openKeyValue` answers it: each call is synchronous, throws when the device refuses it, and reads a missing key as null. */
export interface KeyValue {
  // oxlint-disable-next-line effect/noNullish -- the database's own answer to a missing key; the store hands it on as no value.
  readonly getItem: (key: string) => string | null;
  readonly setItem: (key: string, value: string) => void;
  readonly removeItem: (key: string) => void;
  readonly clear: () => void;
  readonly getAllKeys: () => ReadonlyArray<string>;
  readonly close: () => void;
}

/** What opens the database of a name; it throws when the device refuses. */
export type Open = (options: { readonly name: string }) => KeyValue;

/** One store's calls over `held`, the handle `open` gave at the first call that needed it. */
const storeOver = (open: Open, held: MutableRef.MutableRef<Option.Option<KeyValue>>) => {
  /** The open handle, opening the store when it is not open; throws as the open throws, and holds nothing then. */
  const opened = (): KeyValue =>
    Option.getOrElse(MutableRef.get(held), () => {
      const db = open({ name: NAME });
      MutableRef.set(held, Option.some(db));
      return db;
    });

  /** One call on the store, opening it first when needed, its failure typed and logged with the method, the key (none for a call on the whole store) and whether the store was open. */
  const call = <A>(method: string, key: Option.Option<string>, run: (db: KeyValue) => A) =>
    Effect.try({
      try: () => run(opened()),
      catch: (cause) =>
        Option.match(key, {
          onNone: () => new KeyValueStore.KeyValueStoreError({ message: method, method, cause }),
          onSome: (k) =>
            new KeyValueStore.KeyValueStoreError({
              message: `${method} ${k}`,
              method,
              key: k,
              cause,
            }),
        }),
    }).pipe(
      Effect.tapError((error) =>
        Effect.logWarning('store.failed').pipe(
          Effect.annotateLogs({
            method,
            key: Option.getOrElse(key, () => '*'),
            open: Option.isSome(MutableRef.get(held)),
            cause: String(error.cause),
          }),
        ),
      ),
    );

  return KeyValueStore.makeStringOnly({
    get: (key) =>
      call('get', Option.some(key), (db) =>
        Option.getOrUndefined(Option.fromNullishOr(db.getItem(key))),
      ),
    set: (key, value) => call('set', Option.some(key), (db) => db.setItem(key, value)),
    remove: (key) => call('remove', Option.some(key), (db) => db.removeItem(key)),
    clear: call('clear', Option.none(), (db) => db.clear()),
    size: call('size', Option.none(), (db) => db.getAllKeys().length),
    keys: call('keys', Option.none(), (db) => Array.from(db.getAllKeys())),
  });
};

/** Closes the handle this layer opened, if it opened one, and holds nothing after; a close that throws is logged, never raised. */
const release = (held: MutableRef.MutableRef<Option.Option<KeyValue>>) =>
  Option.match(MutableRef.get(held), {
    onNone: () => Effect.void,
    onSome: (db) =>
      Effect.try({
        try: () => db.close(),
        catch: (cause) =>
          new KeyValueStore.KeyValueStoreError({ message: 'close', method: 'close', cause }),
      }).pipe(
        Effect.ensuring(Effect.sync(() => MutableRef.set(held, Option.none()))),
        Effect.catch((error) =>
          Effect.logWarning('store.close.failed').pipe(
            Effect.annotateLogs({ cause: String(error.cause) }),
          ),
        ),
      ),
  });

/** The app's KeyValueStore over `open`: the database named `heartseed`, opened at its first call, tried again at each call while it is not open, and closed when the layer's scope closes. */
export const storeOn = (open: Open): Layer.Layer<KeyValueStore.KeyValueStore> =>
  Layer.effect(
    KeyValueStore.KeyValueStore,
    Effect.gen(function* () {
      const held = MutableRef.make(Option.none<KeyValue>());
      yield* Effect.addFinalizer(() => release(held));
      return storeOver(open, held);
    }),
  );
