/* oxlint-disable effect/noNullish, effect/noThrowStatement, effect/noNewError -- the stand-in answers a missing key as null and refuses a call by throwing, as One 3's key-value database does. */

/**
 * A phone's key-value database as `one/database` documents it, for the
 * tests of the store over it: a disk that outlives every launch, keys
 * listed sorted, a missing key read as null, and calls the phone refuses by
 * throwing. A handle answers nothing once it is closed.
 */

import type { KeyValue, Open } from '../store';

export type Method = 'open' | 'keys' | 'get' | 'set' | 'remove' | 'clear' | 'close';

/** A refusal to come: the next `times` calls of `method` on a key that begins with `key`. */
interface Refusal {
  readonly method: Method;
  readonly key: string;
  times: number;
}

export interface Phone {
  readonly disk: Map<string, string>;
  /** Each call taken, refused ones too, as its method and, where it has one, its key. */
  readonly calls: string[];
  readonly names: string[];
  readonly open: Open;
  /** Refuses the next `times` calls of `method`, on the keys that begin with `key` alone when it is given. */
  readonly refuse: (method: Method, times: number, key?: string) => void;
  /** Refuses nothing more. */
  readonly heal: () => void;
  /** The key of each call it has yet to refuse, as each refusal gave it. */
  readonly pending: () => ReadonlyArray<string>;
  /** How many calls of `method` it has taken. */
  readonly count: (method: Method) => number;
}

export const phoneWith = (stored: Readonly<Record<string, string>> = {}): Phone => {
  const disk = new Map(Object.entries(stored));
  const calls: string[] = [];
  const names: string[] = [];
  const refusals: Refusal[] = [];

  const take = (method: Method, key = '') => {
    calls.push(`${method} ${key}`.trim());
    const refusal = refusals.find(
      (each) => each.method === method && each.times > 0 && key.startsWith(each.key),
    );
    if (refusal === undefined) return;
    refusal.times -= 1;
    throw new Error(`phone: ${method} refused`);
  };

  const handle = (): KeyValue => {
    let closed = false;
    const on = (method: Method, key?: string) => {
      if (closed) throw new Error('phone: the database is closed');
      take(method, key);
    };
    return {
      getItem: (key) => {
        on('get', key);
        return disk.get(key) ?? null;
      },
      setItem: (key, value) => {
        on('set', key);
        disk.set(key, value);
      },
      removeItem: (key) => {
        on('remove', key);
        disk.delete(key);
      },
      clear: () => {
        on('clear');
        disk.clear();
      },
      getAllKeys: () => {
        on('keys');
        return [...disk.keys()].sort();
      },
      close: () => {
        on('close');
        closed = true;
      },
    };
  };

  return {
    disk,
    calls,
    names,
    open: ({ name }) => {
      names.push(name);
      take('open');
      return handle();
    },
    refuse: (method, times, key = '') => void refusals.push({ method, key, times }),
    heal: () => void refusals.splice(0),
    pending: () => refusals.flatMap(({ key, times }) => Array.from({ length: times }, () => key)),
    count: (method) => calls.filter((call) => call.split(' ')[0] === method).length,
  };
};
