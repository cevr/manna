#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { loadFindEncoder, queryVector } from '@manna/core/find';
import { Console, Effect, Schema } from 'effect';
import { Command, Flag } from 'effect/cli';

import { modelsDir } from './embed-tokenizer.ts';

const Request = Schema.fromJsonString(
  Schema.Struct({ space: Schema.String, role: Schema.String, text: Schema.String }),
);

/** Short queries, no two alike. */
const queries = (count: number) =>
  Array.from({ length: count }, (_, at) => `the state of the dead, question ${at}`);

/** The two sides ergo/embed/MEASURE.md times on the same queries: `--requests`
 *  prints them as bin/manna-embed reads them; without it the TypeScript find
 *  encoder embeds them in this process, one at a time. */
const measured = Effect.fn('measured')(function* (count: number, requests: boolean) {
  if (requests) {
    yield* Effect.forEach(queries(count), (text) =>
      Effect.flatMap(
        Schema.encodeEffect(Request)({ space: 'find', role: 'query', text }),
        Console.log,
      ),
    );
    return;
  }
  const encode = yield* loadFindEncoder(yield* modelsDir);
  yield* Effect.forEach(queries(count), (text) => queryVector(encode, text));
});

Command.make(
  'embed-measure',
  { count: Flag.Int('count'), requests: Flag.Boolean('requests').pipe(Flag.withDefault(false)) },
  ({ count, requests }) => measured(count, requests),
).pipe(Command.run({ version: '1' }), Effect.provide(BunServices.layer), BunRuntime.runMain);
