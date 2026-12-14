import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Schema } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import { Hymn } from './hymn.js';
import * as Midi from './midi.js';
import * as Score from './score.js';
import { HELD, LAW, laid, type Underlay } from './underlay-fixture.js';

const id = (underlay: Underlay) => `${underlay.hymn}:${underlay.part}:${underlay.line}`;

/** Whether the compiled hymn lays every listed word and piece of the line on the page's tick. */
const matches = (underlay: Underlay) =>
  laid(underlay).pipe(
    Effect.map(
      ({ words, pieces }) =>
        words.every(([, tick], i) => tick === underlay.words[i]?.[1]) &&
        pieces.every(([, , tick], i) => tick === underlay.pieces?.[i]?.[2]),
    ),
  );

/** Every tick a case pins, as one string. */
const pinned = (underlay: Underlay) =>
  [
    ...underlay.words.map(([text, tick]) => `${text}@${tick}`),
    ...(underlay.pieces ?? []).map(([text, k, tick]) => `${text}#${k}@${tick}`),
  ].join(' ');

const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));

/** Hymns whose verse 1, read alone, opens on notes the closing-intro rule takes for an intro. */
const ALONE = [10, 152, 540];

/** Whether verse 1 of hymn \`n\`, read alone, starts on its own first note. */
const keepsOpening = (n: number) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const name = String(n).padStart(3, '0');
    const hymn = yield* decode(
      yield* fs.readFileString(new URL(`../data/sdah-1985/${name}.json`, import.meta.url).pathname),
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
    return alone.spans[0]?.start === verse[0]?.start;
  });

describe('the open underlay law: lines the compile lays off the printed page', () => {
  it.effect(
    'no open line matches its page yet (a line that does moves from LAW to HELD in underlay.test.ts)',
    () =>
      Effect.gen(function* () {
        const now = yield* Effect.forEach(LAW, matches);
        expect(
          LAW.flatMap((underlay, i) =>
            now[i] === true
              ? [`${id(underlay)} now matches the page: move it from LAW to HELD`]
              : [],
          ),
        ).toEqual([]);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect(
    'no single verse read alone keeps its opening yet (a hymn that does leaves ALONE)',
    () =>
      Effect.gen(function* () {
        const now = yield* Effect.forEach(ALONE, keepsOpening);
        expect(
          ALONE.flatMap((n, i) =>
            now[i] === true ? [`${n} keeps its opening read alone: drop it from ALONE`] : [],
          ),
        ).toEqual([]);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect(
    'LAW and HELD share no case, a HELD part of a LAW line agrees with it, and each LAW line names its page',
    () =>
      Effect.sync(() => {
        const law = new Map(LAW.map((underlay) => [id(underlay), underlay]));
        const same = HELD.filter(
          (held) => law.has(id(held)) && pinned(held) === pinned(law.get(id(held)) ?? held),
        ).map(id);
        const disagree = HELD.flatMap((held) => {
          const open = law.get(id(held));
          if (open === undefined) return [];
          const nth = (words: Underlay['words']) =>
            words.map(
              ([text, tick], i) =>
                [`${text}#${words.slice(0, i).filter(([t]) => t === text).length}`, tick] as const,
            );
          const ticks = new Map(nth(open.words));
          return nth(held.words)
            .filter(([text, tick]) => ticks.has(text) && ticks.get(text) !== tick)
            .map(([text]) => `${id(held)} ${text}`);
        });
        expect({ same, disagree, unnamed: LAW.filter((u) => u.page.length === 0).map(id) }).toEqual(
          {
            same: [],
            disagree: [],
            unnamed: [],
          },
        );
      }),
  );
});
