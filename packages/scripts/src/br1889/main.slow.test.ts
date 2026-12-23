import { BunServices } from '@effect/platform-bun';
import { expect, it } from 'effect-bun-test';
import { Effect, FileSystem, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

const test = it.scopedLive.layer(BunServices.layer);

const main = new URL('main.ts', import.meta.url).pathname;

/** The check given its own scratch database through `given`, a folder that is
 *  or links to its work folder. */
const refusedThrough = (given: string) =>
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
  });

test('the check refuses its own scratch database, named directly or through a link, and keeps it', () =>
  Effect.all([refusedThrough('work'), refusedThrough('link')], { concurrency: 2 }));
