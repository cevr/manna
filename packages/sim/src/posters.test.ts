/**
 * PosterBoard's store, kept small: which store the driver clears, over a
 * scratch device tree. No device boots, and `du` is a stand-in.
 */
import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, Exit, FileSystem, Layer, Path, Result, Sink, Stream } from 'effect';
import { ChildProcessSpawner } from 'effect/process';

import { BOUND, clearPosters, judge, STORE } from './posters.ts';

const UDID = '9EB6603E-F956-4357-BB74-543644BC3E2C';
const dataPath = `/Users/one/Library/Developer/CoreSimulator/Devices/${UDID}/data`;
const device = { udid: UDID, dataPath };
const store = `${dataPath}/${STORE}`;

/** `du` answering `bytes` for whatever it is asked. */
const sized = (bytes: number) =>
  Layer.succeed(
    ChildProcessSpawner.ChildProcessSpawner,
    ChildProcessSpawner.make(() =>
      Effect.succeed(
        ChildProcessSpawner.makeHandle({
          pid: ChildProcessSpawner.ProcessId(4_099_998),
          exitCode: Effect.succeed(ChildProcessSpawner.ExitCode(0)),
          isRunning: Effect.succeed(false),
          kill: () => Effect.void,
          stdin: Sink.drain,
          stdout: Stream.encodeText(Stream.make(`${bytes / 1024}\tstore\n`)),
          stderr: Stream.empty,
          all: Stream.empty,
          getInputFd: () => Sink.drain,
          getOutputFd: () => Stream.empty,
          unref: Effect.succeed(Effect.void),
        }),
      ),
    ),
  );

/** `clearPosters` of the scratch device at `data`, its store said to hold `bytes`. */
const cleared = (data: string, bytes: number) =>
  clearPosters({ udid: UDID, dataPath: data }).pipe(Effect.provide(sized(bytes)));

/** A scratch device whose store, and whose app and neighbour in the same folder, each hold a file. */
const scratch = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = yield* fs.realPath(yield* fs.makeTempDirectoryScoped());
  const data = path.join(root, 'CoreSimulator/Devices', UDID, 'data');
  const files = {
    poster: path.join(data, STORE, '61/a.atx'),
    app: path.join(data, 'Containers/Data/Application/A1/Library/one-kv-hymnal.sqlite'),
    beside: path.join(data, 'Library/Application Support/com.apple.PosterKit/kept'),
  };
  for (const file of Object.values(files)) {
    yield* fs.makeDirectory(path.dirname(file), { recursive: true });
    yield* fs.writeFileString(file, 'x');
  }
  const left = Effect.all({
    poster: fs.exists(files.poster),
    app: fs.exists(files.app),
    beside: fs.exists(files.beside),
  });
  return { fs, path, root, data, left };
});

describe('the poster store of a simulator', () => {
  it.effect('is cleared past the bound and left at it', () =>
    Effect.sync(() => {
      expect(judge(device, { resolved: store, bytes: BOUND + 1 })).toEqual(Result.succeed('clear'));
      expect(judge(device, { resolved: store, bytes: BOUND })).toEqual(Result.succeed('keep'));
    }),
  );

  it.effect('is refused when it is any other place, however large', () =>
    Effect.sync(() => {
      const bytes = BOUND * 9;
      const elsewhere = [
        dataPath,
        `${dataPath}/Library/Application Support`,
        `${dataPath}/Containers/Data/Application/A1`,
        '/Users/one/Documents',
      ];
      for (const resolved of elsewhere)
        expect(Result.isFailure(judge(device, { resolved, bytes }))).toBe(true);
      const outside = [
        { udid: UDID, dataPath: '/Users/one' },
        { udid: 'ANOTHER', dataPath },
        { udid: '.*', dataPath },
        { udid: UDID, dataPath: `/Users/one/../CoreSimulator/Devices/${UDID}/data` },
      ];
      for (const holder of outside)
        expect(
          Result.isFailure(judge(holder, { resolved: `${holder.dataPath}/${STORE}`, bytes })),
        ).toBe(true);
    }),
  );

  it.scoped('goes whole past the bound, with the apps and folders beside it untouched', () =>
    Effect.gen(function* () {
      const { data, left } = yield* scratch;
      expect(yield* cleared(data, BOUND)).toBe(BOUND);
      expect(yield* left).toEqual({ poster: true, app: true, beside: true });
      expect(yield* cleared(data, BOUND + 1024)).toBe(BOUND + 1024);
      expect(yield* left).toEqual({ poster: false, app: true, beside: true });
      expect(yield* cleared(data, BOUND * 2)).toBe(0);
    }).pipe(Effect.provide(BunServices.layer)),
  );

  it.scoped('is refused when it is a link out of the device', () =>
    Effect.gen(function* () {
      const { fs, path, root, data } = yield* scratch;
      const mine = path.join(root, 'mine');
      yield* fs.makeDirectory(mine);
      yield* fs.writeFileString(path.join(mine, 'kept'), 'x');
      yield* fs.remove(path.join(data, STORE), { recursive: true });
      yield* fs.symlink(mine, path.join(data, STORE));
      const exit = yield* Effect.exit(cleared(data, BOUND * 2));
      expect(Exit.isFailure(exit)).toBe(true);
      expect(yield* fs.exists(path.join(mine, 'kept'))).toBe(true);
    }).pipe(Effect.provide(BunServices.layer)),
  );
});
