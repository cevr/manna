/* oxlint-disable effect/noAsyncFunction, effect/noTernary -- the app's key-value store as the steps set and read it, a host boundary: it runs sqlite3. */

import { fileIn, matching } from './ios-shapes';
import { container } from './ios-sim';
import { run, tried } from './ios-spawn';

const file = async (udid: string) => `${await container(udid)}/Library/one-kv-hymnal.sqlite`;
/** `v` as SQL's own quoted text; throws on anything but a text, whose own `replaceAll` would write the SQL. */
export const quoted = (v: string) =>
  `'${matching('a text for the store', /^[\s\S]*$/, v).replaceAll("'", "''")}'`;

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
  await run(['sqlite3', '-safe', fileIn(await file(udid)), sql]);
};

/** The value the app stored under `key`, `none` before the first write. */
export const stored = async (udid: string, key: string) => {
  const sql = `SELECT value FROM one_kv WHERE key = ${quoted(key)};`;
  const out = await tried(['sqlite3', '-safe', '-readonly', fileIn(await file(udid)), sql]);
  return out.stdout.trim() || 'none';
};
