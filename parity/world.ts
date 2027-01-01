import { Config, Effect, FileSystem, Path } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import type { Environment, Suite, World } from './suite.ts';

/** The repository's root. */
export const root = Effect.map(Path.Path, (path) => path.resolve(import.meta.dir, '..'));

/** The TypeScript CLI, run from source. */
export const referenceProgram = Effect.map(
  Path.Path,
  (path) => [process.execPath, path.join(import.meta.dir, '../packages/cli/src/main.ts')] as const,
);

/** Programs that would reach the owner's notes, slides or speakers. A world has
 *  one of its own for each, first on the PATH, that writes down what it was
 *  asked in `home/host-calls.log` and does nothing. */
const HOST_PROGRAMS = ['osascript', 'afplay', 'say', 'open'];

const fakeOf = (name: string) => `#!/bin/sh
{ printf '%s\\n' '${name}'; for a in "$@"; do printf '%s\\n' "$a"; done; echo --; } |
  sed "s|${WORLD_DIR}|\\$WORLD|g" >>"$HOME/host-calls.log"
`;
const WORLD_DIR = '$(dirname "$HOME")';

/** An address nothing listens on: a request that leaves the machine fails. */
const NO_NETWORK = 'http://127.0.0.1:9';

const installed = Effect.gen(function* () {
  const path = yield* Path.Path;
  return path.join(yield* Config.String('HOME'), '.bible');
});

/** A fresh world for a session: a scratch HOME with clones of the suite's
 *  stores, no colour, no network and no host programs. Of the caller's
 *  environment only PATH reaches the CLI. It is removed with the scope. */
export const worldFor = Effect.fn('worldFor')(function* (suite: Suite, session = '') {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const base = yield* root;
  const dir = yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-parity-' }));
  const [home, work, bin] = [path.join(dir, 'home'), path.join(dir, 'work'), path.join(dir, 'bin')];
  yield* Effect.forEach([path.join(home, '.bible'), work, bin], (folder) =>
    fs.makeDirectory(folder, { recursive: true }),
  );
  yield* Effect.forEach(HOST_PROGRAMS, (name) =>
    fs.writeFileString(path.join(bin, name), fakeOf(name), { mode: 0o755 }),
  );
  yield* Effect.forEach(Object.entries(suite.files ?? {}), ([name, text]) =>
    Effect.andThen(
      fs.makeDirectory(path.dirname(path.join(work, name)), { recursive: true }),
      fs.writeFileString(path.join(work, name), text),
    ),
  );
  const store = yield* installed;
  yield* Effect.forEach(suite.home ?? [], (name) =>
    spawner.exitCode(
      ChildProcess.make('cp', ['-c', path.join(store, name), path.join(home, '.bible', name)], {
        forceKillAfter: '5 seconds',
      }),
    ),
  );
  const env: Environment = {
    PATH: `${bin}:${yield* Config.String('PATH')}`,
    HOME: home,
    NO_COLOR: '1',
    TERM: 'dumb',
    HTTP_PROXY: NO_NETWORK,
    HTTPS_PROXY: NO_NETWORK,
    ...Object.fromEntries(
      Object.entries(suite.stores).map(([name, file]) => [name, path.join(base, file)]),
    ),
  };
  const setup = suite.setup ?? (() => Effect.succeed({}));
  const world: World = { dir, env: { ...env, ...(yield* setup({ dir, env }, session)) } };
  return world;
});

/** The sha256 of every store file the suite reads, by its name there. */
export const storeDigests = Effect.fn('storeDigests')(function* (suite: Suite) {
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const base = yield* root;
  const store = yield* installed;
  const files = [
    ...Object.entries(suite.stores).map(([name, file]) => [name, path.join(base, file)] as const),
    ...(suite.home ?? []).map((name) => [name, path.join(store, name)] as const),
  ];
  const digests = yield* Effect.forEach(files, ([name, file]) =>
    Effect.map(
      spawner.string(
        ChildProcess.make('openssl', ['dgst', '-sha256', '-r', file], {
          forceKillAfter: '5 seconds',
        }),
      ),
      (line) => [name, line.slice(0, 64)] as const,
    ),
  );
  return Object.fromEntries(digests);
});
