import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import pageNotes from '../data/fixes/page-notes.json' with { type: 'json' };
import { compiledHymn } from './compiled-fixture.js';

const read = (n: number) => compiledHymn(n).pipe(Effect.provide(BunServices.layer));

describe('the notes the page prints each syllable on (data/fixes/page-notes.json)', () => {
  for (const { hymn, part, page, lines } of pageNotes.stanzas)
    it.effect(`${hymn} stanza ${part} sings each syllable on as many notes as ${page} does`, () =>
      Effect.gen(function* () {
        const stanza = (yield* read(hymn)).stanzas[part - 1];
        expect(
          stanza?._tag === 'Sung' ? stanza.lines.map((line) => line.map(({ notes }) => notes)) : [],
        ).toEqual(lines);
      }),
    );
});
