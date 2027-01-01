#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Match, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { candidateOf } from './candidate.ts';
import { atOnceFlag, binaryFlag, caseFlag, seedFlag } from './flags.ts';
import { suiteNamed, type Mutant } from './suite.ts';
import { referenceProgram, root } from './world.ts';

/** Mutants the suite let through or could not judge, or the unchanged candidate it refused. */
class MutantsSurvived extends Schema.TaggedError<MutantsSurvived>()('MutantsSurvived', {
  wrong: Schema.Array(Schema.String),
}) {
  override get message() {
    return `MUTANTS EXIT: 1 (wrong: ${this.wrong.join(', ')})`;
  }
}

const quoted = (word: string) => `'${word.replaceAll("'", `'\\''`)}'`;

const judge = Effect.fn('judge')(function* (input: {
  readonly name: string;
  readonly seed: number;
  readonly binary: string;
  readonly reference: boolean;
  readonly atOnce: number;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const base = yield* root;
  const suite = yield* suiteNamed(input.name);
  const dir = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-mutants-' });
  const candidate = [yield* candidateOf(suite, path.resolve(base, input.binary), false)];
  if (input.reference) candidate.splice(0, 1, ...(yield* referenceProgram));
  /** What `run.ts` says of the candidate damaged this way. A run that broke
   *  before it compared the answers (a timeout, changed stores) caught nothing. */
  const verdictOn = Effect.fn('verdictOn')(function* (mutant: typeof Mutant.Type) {
    const wrapper = path.join(dir, mutant);
    const mutate = [process.execPath, path.join(import.meta.dir, 'mutate.ts'), mutant];
    yield* fs.writeFileString(
      wrapper,
      `#!/bin/sh\nexec ${[...mutate, ...candidate].map(quoted).join(' ')} -- "$@"\n`,
      { mode: 0o755 },
    );
    const printed = yield* spawner.string(
      ChildProcess.make(
        process.execPath,
        [
          path.join(import.meta.dir, 'run.ts'),
          `--case=${input.name}`,
          `--seed=${input.seed}`,
          `--binary=${wrapper}`,
        ],
        { cwd: base, forceKillAfter: '5 seconds' },
      ),
      { includeStderr: true },
    );
    const verdict = Match.value(printed).pipe(
      Match.when(
        (text: string) => text.includes('PARITY EXIT: 0'),
        () => 'passed' as const,
      ),
      Match.when(
        (text: string) => /PARITY EXIT: 1 \(\d+ of \d+ answers equal/.test(text),
        () => 'caught' as const,
      ),
      Match.orElse(() => 'broke' as const),
    );
    if (verdict === 'broke') yield* Console.error(printed.trimEnd().slice(-2000));
    return verdict;
  });
  const judged = yield* Effect.forEach(
    [
      { mutant: 'none' as const, wanted: 'passed' },
      ...suite.mutants.map((mutant) => ({ mutant, wanted: 'caught' })),
    ],
    ({ mutant, wanted }) =>
      Effect.gen(function* () {
        const verdict = yield* verdictOn(mutant);
        const right = verdict === wanted;
        yield* Console.log(`${mutant}: ${verdict}`);
        return { mutant, right };
      }),
    { concurrency: input.atOnce },
  );
  const wrong = judged.filter(({ right }) => !right).map(({ mutant }) => mutant);
  if (wrong.length > 0) return yield* MutantsSurvived.make({ wrong });
  yield* Console.log(
    `MUTANTS EXIT: 0 (${suite.mutants.length} mutants caught, the unchanged candidate passed)`,
  );
}, Effect.scoped);

const reference = Flag.Boolean('reference').pipe(
  Flag.withDescription('Judge the TypeScript CLI itself, before a port exists'),
  Flag.withDefault(false),
);

Command.make(
  'mutants',
  { name: caseFlag, seed: seedFlag, binary: binaryFlag, reference, atOnce: atOnceFlag },
  judge,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
