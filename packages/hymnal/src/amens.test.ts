import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import amens from '../data/fixes/amens.json' with { type: 'json' };
import * as Chord from './chord.js';
import { compiled } from './compiled-fixture.js';
import type { Hymn } from './hymn.js';
import * as Syllables from './syllables.js';

type Part = Hymn['stanzas'][number];

/** A part's lines, each as its words are read. */
const linesOf = (part: Part | undefined): ReadonlyArray<string> => {
  if (part === undefined) return [];
  if (part._tag === 'Plain') return part.lines;
  return part.lines.map((line) =>
    line
      .map(({ text, word }, i) => (i > 0 && line[i - 1]?.word !== word ? ` ${text}` : text))
      .join(''),
  );
};

/** The guitar chords a part's last line carries. */
const lastChords = (part: Part | undefined) =>
  part === undefined || part._tag === 'Plain'
    ? []
    : (part.lines.at(-1) ?? []).flatMap(({ guitar }) => guitar ?? []);

const read = compiled.pipe(
  Effect.map((hymns) => new Map(hymns.map((hymn) => [hymn.number, hymn]))),
  Effect.provide(BunServices.layer),
);

describe('the Amen each page prints (data/fixes/amens.json)', () => {
  for (const { hymn, prints, page } of amens.closing)
    it.effect(`${hymn} ends on the Amen of ${page}, a line of its own with a chord`, () =>
      Effect.gen(function* () {
        const { stanzas } = (yield* read).get(hymn)!;
        const last = linesOf(stanzas.at(-1));
        const letters = (text: string) => text.toLowerCase().replace(/[^a-z]/g, '');
        expect(last.at(-1)).toMatch(/^Amen(,? Amen)*\.$/);
        expect(letters(last.at(-1) ?? '')).toBe(letters(prints));
        expect(Syllables.endsOnAmen(last.slice(0, -1))).toBe(false);
        expect(lastChords(stanzas.at(-1)).length).toBeGreaterThan(0);
        for (const stanza of stanzas.slice(0, -1))
          expect(Syllables.endsOnAmen(linesOf(stanza))).toBe(false);
      }),
    );

  for (const [hymn, syllables] of [
    [41, [['G', 'Em', 'Am7', 'D'], ['G']]],
    [116, [['Eb'], ['Bb', 'Eb']]],
    [398, [['Ab'], ['Eb']]],
    [662, [['Gm'], ['D']]],
    [668, [['Eb'], ['Bb']]],
  ] as const)
    it.effect(`${hymn} strums the page's chords on each syllable of its Amen`, () =>
      Effect.gen(function* () {
        const { key, stanzas } = (yield* read).get(hymn)!;
        const part = stanzas.at(-1);
        const last = part?._tag === 'Sung' ? (part.lines.at(-1) ?? []) : [];
        expect(
          last.map(({ guitar }) => (guitar ?? []).map(({ chord }) => Chord.format(chord, key))),
        ).toEqual(syllables.map((chords) => [...chords]));
      }),
    );

  for (const { hymn, ends, page } of amens.none)
    it.effect(`${hymn} ends on "${ends}" under one chord, with no Amen, as ${page} does`, () =>
      Effect.gen(function* () {
        const part = (yield* read).get(hymn)!.stanzas.at(-1);
        const last = part?._tag === 'Sung' ? part.lines.at(-1)?.at(-1) : undefined;
        expect([last?.text, last?.guitar?.length, last?.full?.length]).toEqual([ends, 1, 1]);
      }),
    );

  it.effect('surveys every hymn whose words sing an Amen', () =>
    Effect.gen(function* () {
      const sings = [...(yield* read).values()]
        .filter(({ stanzas, refrain }) =>
          [...stanzas, refrain?.part].some((part) => /\bamen\b/i.test(linesOf(part).join(' '))),
        )
        .map(({ number }) => number);
      const surveyed = [...amens.closing, ...amens.words].map(({ hymn }) => hymn);
      expect(sings).toEqual(surveyed.toSorted((a, b) => a - b));
    }),
  );
});
