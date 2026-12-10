/**
 * Where a take lands. A recording is written under a hidden partial name in
 * the inbox; once the writer has finished, `finish` moves it to its take name
 * (`<date>-<time>-take-<n>.mov`), numbered past every take the folder holds,
 * and a name another writer took first is passed over, so nothing is ever
 * overwritten. `abort` removes a partial whose writer failed. The folder is a
 * port (`Folder`): the app's is the Swift module, the tests' is the disk.
 */

import { DateTime, Effect } from 'effect';

/** The file system as a take's finish needs it. `place` moves `from` to `to` and answers false, moving nothing, when `to` exists. */
export interface Folder<E = never> {
  readonly list: (dir: string) => Effect.Effect<ReadonlyArray<string>, E>;
  readonly place: (from: string, to: string) => Effect.Effect<boolean, E>;
  readonly remove: (path: string) => Effect.Effect<void, E>;
}

const take = /^\d{4}-\d{2}-\d{2}-\d{6}-take-(\d+)\.mov$/;
const partial = /^\.slate-[A-Za-z0-9-]+\.partial\.mov$/;

const two = (n: number) => String(n).padStart(2, '0');

/** A take's base name: the date and time of `at` in its zone, so names sort by when they were taken, and its number. */
export const takeName = (at: DateTime.DateTime, n: number): string => {
  const { year, month, day, hour, minute, second } = DateTime.toParts(at);
  return `${year}-${two(month)}-${two(day)}-${two(hour)}${two(minute)}${two(second)}-take-${String(n).padStart(3, '0')}.mov`;
};

/** Whether a base name is a take's. */
export const isTake = (name: string): boolean => take.test(name);

/** The hidden name a recording is written under until it finishes. */
export const partialName = (id: string): string =>
  `.slate-${id.replace(/[^A-Za-z0-9-]/g, '-')}.partial.mov`;

/** Whether a base name is a partial recording's. */
export const isPartial = (name: string): boolean => partial.test(name);

/** The number after the highest take number among `names`. */
export const nextNumber = (names: ReadonlyArray<string>): number =>
  1 + names.reduce((high, name) => Math.max(high, Number(take.exec(name)?.[1] ?? 0)), 0);

const join = (dir: string, name: string) => `${dir.replace(/\/+$/, '')}/${name}`;

/** Moves the finished recording `partialPath` into `dir` under a take name no file holds; answers its path. */
export const finish = <E>(
  folder: Folder<E>,
  dir: string,
  partialPath: string,
  at: DateTime.DateTime,
): Effect.Effect<string, E> =>
  Effect.gen(function* () {
    let n = nextNumber(yield* folder.list(dir));
    for (;;) {
      const to = join(dir, takeName(at, n));
      if (yield* folder.place(partialPath, to)) return to;
      n = Math.max(n + 1, nextNumber(yield* folder.list(dir)));
    }
  });

/** Removes the partial recording a failed writer left. */
export const abort = <E>(folder: Folder<E>, partialPath: string): Effect.Effect<void, E> =>
  folder.remove(partialPath);
