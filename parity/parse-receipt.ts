#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { parseBibleQuery } from '@manna/core/bible';
import { Console, Effect, Stdio, Stream } from 'effect';

/** The TypeScript side of Parse's receipt: parses each recorded query on
 *  standard input and prints how many name a book, as ergo/cmd/parse-receipt.
 *  `bun parity/parse-receipt.ts < ergo/bible/testdata/parse-42.tsv` */
Effect.gen(function* () {
  const stdio = yield* Stdio.Stdio;
  const text = yield* Stream.mkString(Stream.decodeText(stdio.stdin));
  const found = text
    .split('\n')
    .filter((line) => line.includes('\t'))
    .filter((line) => parseBibleQuery(line.slice(0, line.indexOf('\t')))._tag !== 'search');
  yield* Console.log(found.length);
}).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
