import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import * as Chord from './chord.js';
import { Hymn } from './hymn.js';

const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));

/**
 * Compiled hymn `n` as the hymnal ships it, read as a guitarist does: where
 * stanza 1 starts (in beats), the notes each of its syllables carries line by
 * line, and line 1's guitar chords named in the hymn's key.
 */
const shipped = (n: number) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const hymn = yield* decode(
      yield* fs.readFileString(new URL(`../data/sdah-1985/${n}.json`, import.meta.url).pathname),
    );
    const part = hymn.stanzas[0];
    const timing = hymn.timing;
    if (part._tag !== 'Sung' || timing === undefined)
      return yield* Effect.die(`hymn ${n} has no timed, sung stanza 1`);
    return {
      firstBeat: timing.intro / timing.perBeat,
      notes: part.lines.map((line) => line.map((syllable) => syllable.notes)),
      chords: part.lines[0].flatMap((syllable) =>
        (syllable.guitar ?? []).map((c) => Chord.format(c.chord, hymn.key)),
      ),
    };
  }).pipe(Effect.provide(BunServices.layer));

const ONE = [1, 1, 1, 1, 1, 1, 1, 1];
/** The voices under 694's and 695's line 1, "Praise God, from whom all blessings flow": G (held), D, Em, Bm, Em, D, G. */
const LINE_1 = ['G', 'D', 'Em', 'Bm', 'Em', 'D', 'G'];

describe('a file that plays its one verse after an intro of the closing phrase', () => {
  it.effect('694 starts verse 1 on beat 15, after the intro, each line on its own notes', () =>
    Effect.gen(function* () {
      const hymn = yield* shipped(694);
      expect(hymn.firstBeat).toBe(15);
      expect(hymn.notes).toEqual([
        ONE,
        [1, 1, 1, 2, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 2, 1],
      ]);
      expect(hymn.chords).toEqual(LINE_1);
    }),
  );

  it.effect(
    '695 starts verse 1 on beat 16, after the intro, its first and last lines on their notes',
    () =>
      Effect.gen(function* () {
        const hymn = yield* shipped(695);
        expect(hymn.firstBeat).toBe(16);
        expect(hymn.notes[0]).toEqual(ONE);
        expect(hymn.notes[3]).toEqual(ONE);
        expect(hymn.chords).toEqual(LINE_1);
      }),
  );
});
