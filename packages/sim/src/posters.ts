/**
 * PosterBoard's store of pictures, kept from filling the disk.
 *
 * iOS's lock screen service (PosterBoard) draws every wallpaper of its
 * gallery again at each boot of a simulator ("prewarm") and keeps the sets
 * it drew before, about 150 MB a boot. Its own stored default,
 * `KEYNOTE_MODE`, ends that: `stillPosters` sets it, and the device keeps it
 * over later boots until it is erased or its iOS changes, which has
 * PosterBoard take the setting away. A store past `BOUND` holds sets nothing
 * reads, from boots before the setting, and `clearPosters` deletes it while
 * the device is shut down; PosterBoard makes it again at the next boot.
 */
import { Duration, Effect, FileSystem, Path, Result } from 'effect';

import { Escaped, hostError } from './errors.ts';
import { type Quiet, simctl } from './mute.ts';
import { attempt, succeed } from './tools.ts';

const short = Duration.seconds(30);

const DOMAIN = 'com.apple.PosterBoard.unprotectedUserDefaults';
const KEY = 'KEYNOTE_MODE';
const SETTING = `Library/Preferences/${DOMAIN}.plist`;

/** The store, inside a device's data folder. */
export const STORE = 'Library/Application Support/PRBPosterExtensionDataStore';

/** The most a store may hold, in bytes: three of the sets a boot draws. */
export const BOUND = 512 * 1024 * 1024;

/** A simulator, by its id and its data folder. */
export interface Holder {
  readonly udid: string;
  readonly dataPath: string;
}

/** A store as found on the disk: where its path leads once links are followed, and its size. */
export interface Found {
  readonly resolved: string;
  readonly bytes: number;
}

/** Whether `found` is cleared or left, or refused when it is anything but the store in that device's own data folder. */
export const judge = (device: Holder, found: Found): Result.Result<'clear' | 'keep', Escaped> => {
  const ours = new RegExp(`^/(?:[^/]+/)*CoreSimulator/Devices/${device.udid}/data$`, 'u');
  const plain = !device.dataPath.split('/').includes('..') && /^[\w-]+$/u.test(device.udid);
  const store = `${device.dataPath}/${STORE}`;
  if (!plain || !ours.test(device.dataPath) || found.resolved !== store)
    return Result.fail(
      Escaped.make({
        operation: 'clear posters',
        path: store,
        resolved: found.resolved,
        outside: [device.dataPath],
      }),
    );
  if (found.bytes > BOUND) return Result.succeed('clear');
  return Result.succeed('keep');
};

/** Delete the store of `device`, which is shut down, when it is past `BOUND`; answers the bytes it held, 0 when there is none. */
export const clearPosters = Effect.fn('Sim.clearPosters')(function* (device: Holder) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const store = path.join(device.dataPath, STORE);
  if (!(yield* fs.exists(store).pipe(Effect.mapError(hostError)))) return 0;
  const resolved = yield* fs.realPath(store).pipe(Effect.mapError(hostError));
  const dataPath = yield* fs.realPath(device.dataPath).pipe(Effect.mapError(hostError));
  const kib = Number.parseInt(yield* succeed('du', ['-sk', store], Duration.minutes(2)), 10);
  const bytes = kib * 1024;
  const verdict = yield* Effect.fromResult(
    judge({ udid: device.udid, dataPath }, { resolved, bytes }),
  );
  if (verdict === 'clear')
    yield* fs.remove(store, { recursive: true }).pipe(Effect.mapError(hostError));
  return bytes;
});

/** Tell the booted `device`'s PosterBoard to draw no gallery at a boot. */
export const stillPosters = (device: Quiet) =>
  simctl('spawn', device, ['defaults', 'write', DOMAIN, KEY, '-bool', 'true'], short);

/** The file that keeps the setting of `device`, readable while it is shut down. */
export const settingFile = (device: Holder) => `${device.dataPath}/${SETTING}`;

/** Whether `device` keeps the setting. */
export const isStill = (device: Holder) =>
  Effect.map(
    attempt('plutil', ['-extract', KEY, 'raw', '-o', '-', settingFile(device)], short),
    (read) => read.exitCode === 0 && read.output.trim() === 'true',
  );
