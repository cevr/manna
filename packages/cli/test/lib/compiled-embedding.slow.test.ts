import { BunServices } from '@effect/platform-bun';
import { Config, Effect, FileSystem, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';
import { expect, it } from 'effect-bun-test';

import { compileDefines, compilePlugins, onnxNativeDir } from '../../scripts/compile.js';

const cli = new URL('../../', import.meta.url).pathname.replace(/\/$/u, '');
const models = Config.String('BIBLE_MODEL_CACHE').pipe(
  Config.orElse(() => Config.String('HOME').pipe(Config.map((home) => `${home}/.bible/models`))),
);

it.scoped(
  'a compiled binary loads the embedding model and embeds a text, as find and search do',
  () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const cache = yield* models;
      const dir = yield* fs.realPath(yield* fs.makeTempDirectoryScoped({ prefix: 'cli-embed-' }));
      const built = yield* Effect.promise(() =>
        Bun.build({
          entrypoints: [`${cli}/test/fixtures/compiled-encode.ts`],
          target: 'bun',
          compile: { outfile: `${dir}/encode`, autoloadBunfig: false },
          define: compileDefines('abc1234'),
          plugins: compilePlugins(cli),
        }),
      );
      expect(built.success).toBe(true);
      const native = onnxNativeDir(cli);
      yield* fs.makeDirectory(`${dir}/data/onnxruntime`, { recursive: true });
      yield* fs.makeDirectory(`${dir}/tmp`);
      for (const dylib of (yield* fs.readDirectory(native)).filter((name) =>
        name.endsWith('.dylib'),
      ))
        yield* fs.copyFile(`${native}/${dylib}`, `${dir}/data/onnxruntime/${dylib}`);

      const spawner = yield* ChildProcessSpawner;
      const child = yield* spawner.spawn(
        ChildProcess.make(`${dir}/encode`, [], {
          cwd: dir,
          env: {
            HOME: dir,
            BIBLE_MODEL_CACHE: cache,
            TMPDIR: `${dir}/tmp/`,
            PATH: '/usr/bin:/bin',
            NO_COLOR: '1',
          },
          forceKillAfter: '5 seconds',
        }),
      );
      const [stdout, stderr, status] = yield* Effect.all(
        [
          Stream.mkString(Stream.decodeText(child.stdout)),
          Stream.mkString(Stream.decodeText(child.stderr)),
          child.exitCode,
        ],
        { concurrency: 3 },
      );
      expect(`${stdout}${stderr}`.trim()).toBe('embedded 768');
      expect(Number(status)).toBe(0);
    }).pipe(Effect.provide(BunServices.layer)),
  120_000,
);
