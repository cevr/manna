import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { HELD, laid } from './underlay-fixture.js';

describe('lines the compile lays as the printed page does', () => {
  for (const underlay of HELD)
    it.effect(
      `${underlay.hymn} stanza ${underlay.part} line ${underlay.line} (${underlay.page})`,
      () =>
        Effect.gen(function* () {
          const got = yield* laid(underlay);
          expect({ words: got.words, pieces: got.pieces }).toEqual({
            words: [...underlay.words],
            pieces: (underlay.pieces ?? []).map(([text, k, tick]) => [text, k, tick]),
          });
        }).pipe(Effect.provide(BunServices.layer)),
    );
});
