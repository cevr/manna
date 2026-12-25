#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path } from 'effect';

import { generator } from './suite.ts';

const PRINTABLE = Array.from({ length: 95 }, (_, at) => String.fromCharCode(32 + at));

/** Records `a.localeCompare(b)` for ergo/javascript's CompareIsLocaleCompare in
 *  testdata/compare-42.tsv, a line for each pair: the texts and the sign. Every
 *  two printable characters of ASCII and the en dash, then texts such as the
 *  writings' reference codes. */
Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const g = generator(42);
  const characters = [...PRINTABLE, '–'];
  const text = () =>
    Array.from({ length: 1 + (g.next() % 6) }, () =>
      g.pick('A', 'a', 'R', 'r', 'H', '1', '9', ' ', '  ', ', ', '.', '/', '-', '–', 'page'),
    ).join('');
  const pairs = [
    ...characters.flatMap((a) => characters.map((b) => [a, b] as const)),
    ...Array.from({ length: 4000 }, () => [text(), text()] as const),
  ];
  yield* fs.writeFileString(
    path.join(import.meta.dir, '../ergo/javascript/testdata/compare-42.tsv'),
    pairs.map(([a, b]) => `${a}\t${b}\t${Math.sign(a.localeCompare(b))}\n`).join(''),
  );
}).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
