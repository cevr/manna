import { BunServices } from '@effect/platform-bun';
import { describe, expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

const test = it.scopedLive.layer(BunServices.layer);

const main = new URL('main.ts', import.meta.url).pathname;

describe.each([
  ['its own path', 'work'],
  ['a link to its folder', 'link'],
])('given its own scratch database by %s, the check', (_, given) => {
  test('refuses it and keeps the file', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const home = yield* fs.makeTempDirectoryScoped();
      const scratch = `${home}/work/scratch/egw-paragraphs.db`;
      yield* fs.makeDirectory(`${home}/work/scratch`, { recursive: true });
      yield* fs.symlink(`${home}/work`, `${home}/link`);
      yield* fs.writeFileString(scratch, 'the only copy');
      const spawner = yield* ChildProcessSpawner;
      const done = yield* spawner.spawn(
        ChildProcess.make(
          process.execPath,
          [main, '--check', '--book', home, '--work', `${home}/work`],
          {
            forceKillAfter: '5 seconds',
            env: {
              HOME: home,
              PATH: '/usr/bin:/bin',
              EGW_PARAGRAPH_DB: `${home}/${given}/scratch/egw-paragraphs.db`,
            },
          },
        ),
      );
      const printed = yield* done.all.pipe(Stream.decodeText, Stream.mkString);
      expect(yield* done.exitCode).not.toBe(0);
      expect(yield* fs.readFileString(scratch)).toBe('the only copy');
      expect(printed).toContain("is the check's own scratch copy");
    }));
});
