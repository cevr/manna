#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Path } from 'effect';
import { Argument, Command } from 'effect/cli';

import { measurements, mutants, sections } from './ergo-beside.ts';

const MEASUREMENTS = `# Measured: the TypeScript manna against the Ergo one

Every package's own table (\`ergo/<package>/MEASURE.md\`, Summary) in one, by \`bun scripts/ergo-gather.ts measurements\`. Whoever joins units writes this file; a unit does not. Time is wall time and memory is peak resident memory, median and minimum.

`;

/** Gathers what each package of the port keeps beside itself: its gaps and
 *  declared differences and mutants, printed, or the measurements, written to
 *  ergo/MEASUREMENTS.md. */
const gather = Effect.fn('gather')(function* (
  what: 'gaps' | 'differences' | 'mutants' | 'measurements',
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const root = path.resolve(import.meta.dir, '..');
  if (what === 'gaps') return yield* Console.log(yield* sections(root, 'GAPS.md'));
  if (what === 'differences') return yield* Console.log(yield* sections(root, 'DIFFERENCES.md'));
  if (what === 'mutants') {
    const lines = (yield* mutants(root)).map(({ name, file }) => `${file}: ${name}`);
    return yield* Console.log(lines.join('\n'));
  }
  const file = path.join(root, 'ergo/MEASUREMENTS.md');
  yield* fs.writeFileString(file, `${MEASUREMENTS}${yield* measurements(root)}`);
  yield* Console.log(`wrote ${file}`);
});

const what = Argument.Literals('what', ['gaps', 'differences', 'mutants', 'measurements']);

Command.make('ergo-gather', { what }, (flags) => gather(flags.what)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
