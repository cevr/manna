import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Path, Record, Schema } from 'effect';

import { builder, compiler, COUNTS, headOf } from './build.ts';
import { run } from './shell.ts';

const RUNS = 24;
const Reading = Schema.fromJsonString(
  Schema.Struct({ instructions: Schema.Finite, peak: Schema.Finite }),
);

/** Builds each program of rows/ as a command of a copy of ergo/, whose modules it may
 *  import, and prints what one costs: the least of RUNS runs without arguments. */
const main = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.dirname(import.meta.dir);
  const scratch = yield* fs.makeTempDirectoryScoped({
    directory: '/private/tmp',
    prefix: 'manna-rows-',
  });
  const at = (name: string) => path.join(scratch, name);
  const ergo = yield* compiler(root, scratch);
  yield* Console.log(yield* headOf(ergo, scratch));
  yield* run(['cp', '-cR', path.join(root, 'ergo'), at('ergo')], { cwd: root });
  yield* run(['cc', '-O2', '-o', at('meter'), path.join(import.meta.dir, 'meter.c')], {
    cwd: scratch,
  });
  const build = builder(ergo, at('ergo'), scratch);
  const rows = path.join(import.meta.dir, 'rows');
  const table = yield* Effect.forEach((yield* fs.readDirectory(rows)).toSorted(), (name) =>
    Effect.gen(function* () {
      const row = `row-${name}`;
      yield* run(['cp', '-R', path.join(rows, name), at(`ergo/cmd/${row}`)], { cwd: root });
      yield* build.ship(row, at(row));
      yield* build.twin(row, at(`${row}.twin`));
      const place = {
        cwd: scratch,
        env: { HOME: scratch, PATH: '/usr/bin:/bin', GOMAXPROCS: '1', [COUNTS]: at('counts') },
      };
      yield* run([at(`${row}.twin`)], place);
      const [allocations = '', allocated = ''] = (yield* fs.readFileString(at('counts'))).split(
        ' ',
      );
      const readings = yield* Effect.replicateEffect(
        Effect.flatMap(
          run([at('meter'), '/dev/null', at(row)], place),
          Schema.decodeEffect(Reading),
        ),
        RUNS,
      );
      const least = (of: 'instructions' | 'peak') => Math.min(...readings.map((each) => each[of]));
      return [
        name,
        {
          bytes: Number((yield* fs.stat(at(row))).size),
          instructions: least('instructions'),
          peak: least('peak'),
          allocations: Number(allocations),
          allocated: Number(allocated),
        },
      ] as const;
    }),
  );
  yield* Console.table(Record.fromEntries(table));
}).pipe(Effect.scoped);

main.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
