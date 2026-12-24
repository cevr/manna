import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { HELD, OPENINGS, keepsOpening, laid } from './underlay-fixture.js';

describe('lines the compile lays as the printed page does', () => {
  for (const underlay of HELD)
    it.effect(
      `${underlay.hymn} stanza ${underlay.part} line ${underlay.line} (${underlay.page})`,
      () =>
        Effect.gen(function* () {
          const got = yield* laid(underlay);
          expect(got).toEqual({
            words: [...underlay.words],
            pieces: (underlay.pieces ?? []).map(([text, k, tick]) => [text, k, tick]),
            sings: [...(underlay.sings ?? [])],
            holds: [...(underlay.holds ?? [])],
          });
        }).pipe(Effect.provide(BunServices.layer)),
    );
});

describe('verses read alone that keep their opening', () => {
  for (const n of OPENINGS)
    it.effect(`${n} verse 1, its closing phrase its opening, starts on its first note`, () =>
      keepsOpening(n).pipe(
        Effect.map((kept) => expect(kept).toBe(true)),
        Effect.provide(BunServices.layer),
      ),
    );
});
