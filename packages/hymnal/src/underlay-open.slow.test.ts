import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import {
  HELD,
  LAW,
  LOST,
  MISPINNED,
  MISREAD,
  keepsOpening,
  laid,
  type Underlay,
} from './underlay-fixture.js';

/** Every open line: the law, the held "-ed" price's losses, and the case once held from the compile's output. */
const OPEN = [...LAW, ...LOST, ...MISREAD];

const id = (underlay: Underlay) => `${underlay.hymn}:${underlay.part}:${underlay.line}`;

/** Whether the compiled hymn lays every listed word and piece of the line on the page's tick, each counted word in the page's syllables and each held syllable on the page's notes. */
const matches = (underlay: Underlay) =>
  laid(underlay).pipe(
    Effect.map(
      ({ words, pieces, sings, holds }) =>
        words.every(([, tick], i) => tick === underlay.words[i]?.[1]) &&
        pieces.every(([, , tick], i) => tick === underlay.pieces?.[i]?.[2]) &&
        sings.every(([, count], i) => count === underlay.sings?.[i]?.[1]) &&
        holds.every(([, , notes], i) => notes === underlay.holds?.[i]?.[2]),
    ),
  );

/** Every tick and count a case pins, as one string. */
const pinned = (underlay: Underlay) =>
  [
    ...underlay.words.map(([text, tick]) => `${text}@${tick}`),
    ...(underlay.pieces ?? []).map(([text, k, tick]) => `${text}#${k}@${tick}`),
    ...(underlay.sings ?? []).map(([text, count]) => `${text}x${count}`),
    ...(underlay.holds ?? []).map(([text, k, notes]) => `${text}#${k}~${notes}`),
  ].join(' ');

/** Hymns whose verse 1, read alone, opens on notes the closing-intro rule takes for an intro. */
const ALONE: ReadonlyArray<number> = [];

describe('the open underlay law: lines the compile lays off the printed page', () => {
  it.effect(
    'no open line matches its page yet (a line that does moves from LAW to HELD in underlay.test.ts)',
    () =>
      Effect.gen(function* () {
        const now = yield* Effect.forEach(OPEN, matches);
        expect(
          OPEN.flatMap((underlay, i) =>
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
        const law = new Map(OPEN.map((underlay) => [id(underlay), underlay]));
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
        expect({
          same,
          disagree,
          unnamed: OPEN.filter((u) => u.page.length === 0).map(id),
        }).toEqual({
          same: [],
          disagree: [],
          unnamed: [],
        });
      }),
  );

  it.effect('a pin its page contradicts is HELD once more, on other ticks, and stays unlaid', () =>
    Effect.gen(function* () {
      const now = yield* Effect.forEach(MISPINNED, matches);
      expect(now).toEqual(MISPINNED.map(() => false));
      expect(
        MISPINNED.map(
          (pin) =>
            HELD.filter((held) => id(held) === id(pin) && pinned(held) !== pinned(pin)).length,
        ),
      ).toEqual(MISPINNED.map(() => 1));
    }).pipe(Effect.provide(BunServices.layer)),
  );
});
