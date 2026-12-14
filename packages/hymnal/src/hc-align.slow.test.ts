import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { Hymn } from './hymn.js';
import * as Midi from './midi.js';
import * as Score from './score.js';
import { LAW, laid } from './underlay-fixture.js';

describe('hc-align: each word on the note the printed page lays it under', () => {
  for (const underlay of LAW)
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

const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));

/** Hymns whose verse 1, read alone, opens on notes the closing-intro rule takes for an intro. */
const ALONE = [10, 152, 540];

describe('hc-align: a single verse read alone keeps its first note', () => {
  for (const n of ALONE)
    it.effect(`${n}'s verse 1 alone starts on its own first note`, () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const name = String(n).padStart(3, '0');
        const hymn = yield* decode(
          yield* fs.readFileString(
            new URL(`../data/sdah-1985/${name}.json`, import.meta.url).pathname,
          ),
        );
        const midi = yield* Midi.parse(
          yield* fs.readFile(new URL(`../data/midi/${name}.mid`, import.meta.url).pathname),
        );
        const score = Score.fromMidi(midi, hymn.verses.midi);
        const span = score.verses.spans[0];
        const verse = score.melody.filter(
          (note) => span !== undefined && note.start >= span.start && note.start < span.end,
        );
        const alone = Score.findVerses(verse, 1, score.beatsPerBar * score.ticksPerBeat);
        expect(alone.spans[0]?.start).toBe(verse[0]?.start);
      }).pipe(Effect.provide(BunServices.layer)),
    );
});
