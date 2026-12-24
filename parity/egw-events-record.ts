#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, FileSystem, Path, Schema, Stream } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { seedFlag } from './flags.ts';
import { malformed } from './html.ts';
import { generator } from './suite.ts';

/** More documents than are left out. */
const SPARE = 50;

const quoted = Schema.encodeSync(Schema.fromJsonString(Schema.String));

/** Records htmlparser2's events for generated HTML in
 *  ergo/tagsoup/testdata/events-<seed>.tsv, for the reader's test
 *  EventsAreHtmlparser2: "<HTML as a JSON string>\t<events>" on each line. HTML
 *  that ends in half a character is left out, since a file holds none. */
const record = Effect.fn('record')(function* (seed: number, count: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const g = generator(seed);
  const htmls = Arr.makeBy(count + SPARE, () => quoted(malformed(g)));
  const asked = new TextEncoder().encode(htmls.map((html) => `events\t${html}\n`).join(''));
  const answers = yield* spawner.string(
    ChildProcess.make('bun', [path.join(import.meta.dir, 'egw-text-original.ts')], {
      stdin: Stream.make(asked),
      stderr: 'inherit',
      forceKillAfter: '5 seconds',
    }),
  );
  const rows = Arr.zip(htmls, answers.split('\n')).filter(([, events]) => !events.includes('\\ud'));
  const kept = rows.slice(0, count);
  const file = path.join(
    import.meta.dir,
    '..',
    'ergo',
    'tagsoup',
    'testdata',
    `events-${seed}.tsv`,
  );
  yield* fs.makeDirectory(path.dirname(file), { recursive: true });
  yield* fs.writeFileString(file, kept.map((row) => `${row.join('\t')}\n`).join(''));
  yield* Console.log(`${file}: ${kept.length} documents`);
});

const count = Flag.Int('count').pipe(Flag.withDefault(2000));

Command.make('egw-events-record', { seed: seedFlag, count }, ({ seed, count: cases }) =>
  record(seed, cases),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
