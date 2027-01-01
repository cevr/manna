#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Console, Effect, Equal, FileSystem, Option, Path, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { binaryFlag, caseFlag, seedFlag } from './flags.ts';
import { readFrozen } from './frozen.ts';
import type { Result } from './process.ts';
import { runSession } from './session.ts';
import { suiteNamed } from './suite.ts';
import { root, storeDigests } from './world.ts';

/** The answers differ from the records, or the run could not compare them. */
class ParityFailed extends Schema.TaggedError<ParityFailed>()('ParityFailed', {
  reason: Schema.String,
}) {
  override get message() {
    return `PARITY EXIT: 1 (${this.reason})`;
  }
}

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** Each session has a world of its own, so they do not meet. */
const SESSIONS_AT_ONCE = 4;

type Answer = Effect.Success<ReturnType<typeof runSession>>[number];

/** Whether an answer is the recorded one. */
const agrees = (answer: Answer, recorded: typeof Result.Type): boolean => {
  if (answer.usage) return answer.result.code === recorded.code && answer.result.err !== '';
  return Equal.equals(answer.result, recorded);
};

const compare = Effect.fn('compare')(function* (input: {
  readonly name: string;
  readonly seed: number;
  readonly binary: string;
  readonly session: Option.Option<string>;
  readonly alone: boolean;
}) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const built = path.resolve(yield* root, input.binary);
  if (!(yield* fs.exists(built))) {
    return yield* ParityFailed.make({ reason: `no candidate binary ${built}` });
  }
  let candidate = built;
  if (input.alone) {
    const folder = yield* fs.makeTempDirectoryScoped({ prefix: 'manna-alone-' });
    candidate = path.join(folder, path.basename(built));
    yield* fs.copyFile(built, candidate);
    yield* fs.symlink(path.join(path.dirname(built), 'data'), path.join(folder, 'data'));
  }
  const suite = yield* suiteNamed(input.name);
  const frozen = yield* readFrozen(input.name, input.seed);
  const stores = yield* storeDigests(suite);
  if (!Equal.equals(stores, frozen.header.stores)) {
    const changed = Object.keys(stores).filter((key) => stores[key] !== frozen.header.stores[key]);
    return yield* ParityFailed.make({
      reason: `stores differ from the ones the records were made on: ${changed.join(', ')}`,
    });
  }
  const sessions = suite
    .sessions(input.seed)
    .filter(({ name }) => Option.getOrElse(input.session, () => name) === name);
  const answers = (yield* Effect.forEach(
    sessions,
    (session) => runSession(suite, session, [candidate]),
    { concurrency: SESSIONS_AT_ONCE },
  )).flat();
  const differing = answers.filter(
    (answer) =>
      !Option.exists(Option.fromUndefinedOr(frozen.cases[answer.key]), (recorded) =>
        agrees(answer, recorded),
      ),
  );
  yield* Effect.forEach(differing, (answer) =>
    Console.error(
      `differs ${answer.key}: manna ${answer.args.join(' ')}\n${encodeJson({ recorded: frozen.cases[answer.key], actual: answer.result })}`,
    ),
  );
  const unused = Arr.difference(
    Object.keys(frozen.cases),
    answers.map(({ key }) => key),
  ).filter(() => Option.isNone(input.session));
  yield* Effect.forEach(unused, (key) => Console.error(`recorded, but no step reached: ${key}`));
  const equal = answers.length - differing.length;
  const summary = `${equal} of ${answers.length} answers equal, case ${input.name}, seed ${input.seed}`;
  if (answers.length === 0 || differing.length > 0 || unused.length > 0) {
    return yield* ParityFailed.make({ reason: summary });
  }
  yield* Console.log(`PARITY EXIT: 0 (${summary})`);
}, Effect.scoped);

const session = Flag.String('session').pipe(
  Flag.withDescription('Only this session of the suite'),
  Flag.optional,
);

/** A command that Ergo answers itself does not miss the other program. */
const alone = Flag.Boolean('alone').pipe(
  Flag.withDescription('Run a copy of the binary with no TypeScript binary beside it'),
  Flag.withDefault(false),
);

Command.make(
  'run',
  { name: caseFlag, seed: seedFlag, binary: binaryFlag, session, alone },
  compare,
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
