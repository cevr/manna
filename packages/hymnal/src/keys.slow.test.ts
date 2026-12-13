import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { Hymn, sung } from './hymn.js';

const folder = new URL('../data/sdah-1985/', import.meta.url).pathname;
const decode = Schema.decodeUnknownEffect(Schema.fromJsonString(Hymn));

/** Every compiled hymn, decoded. */
const compiled = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const names = (yield* fs.readDirectory(folder)).filter((name) => /^\d{3}\.json$/.test(name));
  return yield* Effect.forEach(names, (name) =>
    fs.readFileString(folder + name).pipe(Effect.flatMap(decode)),
  );
}).pipe(Effect.provide(BunServices.layer));

/** The last chord a hymn sings at a level, in its key's degrees. */
const closing = (hymn: Hymn, level: 'full' | 'guitar') =>
  sung(hymn)
    .flatMap((line) => (line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : []))
    .flatMap((syllable) => syllable[level] ?? [])
    .at(-1)?.chord;

/** The hymns whose file's signature says minor. */
const SIGNED = [162, 299, 526];

/** The hymns read in a major key whose music closes on its vi minor. */
const CLOSING = [
  11, 24, 38, 58, 141, 144, 161, 165, 215, 232, 235, 280, 293, 347, 356, 387, 413, 448, 465, 497,
  504, 510, 519, 575, 581, 592, 606, 624, 674,
];

describe('the compiled hymns: the key each closes in', () => {
  it.effect(
    'reads minor the hymns whose signature says so and the 29 that close on the relative minor, and no other',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        const minor = hymns.filter((hymn) => hymn.key.minor).map((hymn) => hymn.number);
        expect(minor.toSorted((a, b) => a - b)).toEqual(
          [...SIGNED, ...CLOSING].toSorted((a, b) => a - b),
        );
      }),
  );

  it.effect(
    'closes each hymn read minor by its music on its tonic minor chord, at both levels',
    () =>
      Effect.gen(function* () {
        const hymns = yield* compiled;
        for (const hymn of hymns.filter((one) => CLOSING.includes(one.number))) {
          for (const level of ['full', 'guitar'] as const) {
            const last = closing(hymn, level);
            expect({
              number: hymn.number,
              level,
              root: last?.root,
              minor: last?.quality.startsWith('m'),
            }).toEqual({
              number: hymn.number,
              level,
              root: 0,
              minor: true,
            });
          }
        }
      }),
  );

  it.effect('closes no major-keyed hymn on its vi minor chord', () =>
    Effect.gen(function* () {
      const hymns = yield* compiled;
      const vi = hymns.filter((hymn) => {
        const last = closing(hymn, 'full');
        return !hymn.key.minor && last?.root === 9 && ['m', 'm7', 'm6'].includes(last.quality);
      });
      expect(vi.map((hymn) => hymn.number)).toEqual([]);
    }),
  );
});
