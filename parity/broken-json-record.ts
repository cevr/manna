#!/usr/bin/env bun
/* oxlint-disable effect/noGlobals, effect/noTryCatch -- it records what the language's own JSON.parse throws. */

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, FileSystem, Option, Path, Predicate } from 'effect';
import { Command } from 'effect/cli';

import { seedFlag } from './flags.ts';
import { generator } from './suite.ts';

const WHOLE: readonly [string, ...ReadonlyArray<string>] = [
  '{"a":1,"b":[true,false,null],"c":{"d":"x\\u00e9\\n","e":-1.5e+3}}',
  '[{"book_id":130,"title":"Steps \\"to\\" Christ"},{"cover":{},"n":0.25}]',
  '[ [ ] , { } , "" , 12 , tru , {"k" : foo} ]',
  '{\'a\': 1, b: 2, "c": 01, "d": 1., "e": 1e, "f": "\\x", "g": "\\u12G4"}',
  '<!DOCTYPE html>\n<p class="x">Sign in é 😀</p>',
];
const PIECES: readonly [string, ...ReadonlyArray<string>] = [
  '[',
  ...']{},:;=.()"\'\\/<>-+0179eEtnf_$#@é😀\t\n\u0001 ',
  'true',
  'null',
  'nul',
  '"k"',
  '\\u',
  '\\u00e9',
  '1.5',
];

const wrongOf = (text: string): Option.Option<string> => {
  try {
    JSON.parse(text);
    return Option.none();
  } catch (error) {
    if (Predicate.isError(error))
      return Option.some(error.message.replace('JSON Parse error: ', ''));
    return Option.some(String(error));
  }
};

const record = Effect.fn('record')(function* (seed: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(seed);
  const below = (most: number) => g.next() % most;
  const texts = new Set<string>(WHOLE);
  for (const whole of WHOLE)
    for (let at = 0; at <= whole.length; at += 1) texts.add(whole.slice(0, at));
  while (texts.size < 3000) {
    let text = g.pick(...WHOLE);
    for (let change = 0; change < below(3) + 1; change += 1) {
      const at = below(text.length + 1);
      text = text.slice(0, at) + g.pick('', ...PIECES) + text.slice(at + below(3));
    }
    texts.add(text);
  }
  for (let at = 0; at < 1500; at += 1)
    texts.add(Array.from({ length: below(6) + 1 }, () => g.pick(...PIECES)).join(''));
  const lines = [...texts]
    .filter((text) => text.isWellFormed())
    .map((text) =>
      JSON.stringify([text, Option.getOrElse(wrongOf(text), () => '').toWellFormed()]),
    );
  const file = path.join(import.meta.dir, '../ergo/javascript/testdata/broken.jsonl');
  yield* fs.writeFileString(file, lines.map((line) => line + '\n').join(''));
  yield* Console.log('recorded ' + String(lines.length) + ' texts into ' + file);
});

Command.make('broken-json-record', { seed: seedFlag }, ({ seed }) => record(seed)).pipe(
  Command.run({ version: '1' }),
  Effect.provide(BunServices.layer),
  BunRuntime.runMain,
);
