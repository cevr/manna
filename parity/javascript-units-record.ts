#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Path } from 'effect';

import { generator } from './suite.ts';

type Units = readonly [number, ...ReadonlyArray<number>];

/** Units at each edge: of ASCII, of the two halves of a character, and of all. */
const EDGES: Units = [
  0x00, 0x41, 0x7f, 0x80, 0xe9, 0x7ff, 0x800, 0x2013, 0xd7ff, 0xe000, 0xfffd, 0xffff,
];
const HIGH: Units = [0xd800, 0xd83d, 0xdbff];
const LOW: Units = [0xdc00, 0xde00, 0xdfff];

const unitOf = (g: ReturnType<typeof generator>) => g.pick(...g.pick(EDGES, HIGH, LOW, HIGH, LOW));

/** Records `String.fromCharCode(...units).toWellFormed()` for ergo/javascript's
 *  FromUnitsIsFromCharCode, in testdata/units-42.tsv and units-7.tsv: 4,000 lines
 *  of the units and the bytes of the answer. The CLI only prints, writes and
 *  looks up such texts, each as UTF-8, where half a character is U+FFFD. */
Effect.forEach([42, 7], (seed) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const g = generator(seed);
    const arrays = Array.from({ length: 4000 }, () =>
      Array.from({ length: g.next() % 9 }, () => unitOf(g)),
    );
    yield* fs.writeFileString(
      path.join(import.meta.dir, `../ergo/javascript/testdata/units-${seed}.tsv`),
      arrays
        .map((units) => {
          const text = String.fromCharCode(...units).toWellFormed();
          return `${units.join(' ')}\t${new TextEncoder().encode(text).join(' ')}\n`;
        })
        .join(''),
    );
  }),
).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain);
