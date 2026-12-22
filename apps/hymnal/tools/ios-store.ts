/* oxlint-disable effect/noGlobals, effect/noAsyncFunction, effect/noNullish, effect/noTernary -- the app's key-value store as the steps set and read it, a host boundary: it runs sqlite3. */

import { $ } from 'bun';

import { container } from './ios-sim';

const file = async (udid: string) => `${await container(udid)}/Library/one-kv-hymnal.sqlite`;
const quoted = (v: string) => `'${v.replaceAll("'", "''")}'`;

/** `values` (keys to JSON) written into the closed app's store; with `alone`, every other key back to its default. */
export const storeSet = async (udid: string, values: Record<string, string>, alone: boolean) => {
  const sql = [
    'CREATE TABLE IF NOT EXISTS one_kv (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);',
    ...(alone ? ['DELETE FROM one_kv;'] : []),
    ...Object.entries(values).map(
      ([key, value]) =>
        `INSERT OR REPLACE INTO one_kv (key, value) VALUES (${quoted(key)}, ${quoted(value)});`,
    ),
  ].join(' ');
  await $`sqlite3 ${await file(udid)} ${sql}`.quiet();
};

/** The value the app stored under `key`, `none` before the first write. */
export const stored = async (udid: string, key: string) => {
  const sql = `SELECT value FROM one_kv WHERE key = ${quoted(key)};`;
  const out = await $`sqlite3 -readonly ${await file(udid)} ${sql}`.nothrow().quiet();
  return out.stdout.toString().trim() || 'none';
};
