import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';

import type { SiteFile } from '../content/schema.ts';
import { passagesOf } from './blocks.ts';
import { BOOKS } from './books.ts';
import { compileGarden } from './garden.ts';
import { letterOf } from './letters.ts';
import { targetsOf } from './links.ts';
import { readContent } from './read-content.ts';

const site = Effect.runSync(compileGarden(readContent()));
const chapters = [...site.files.values()].filter(
  (file): file is Extract<SiteFile, { readonly _tag: 'ReadChapter' }> =>
    file._tag === 'ReadChapter',
);

describe('every chapter of the nine books', () => {
  test('compiles, its links each opening a verse it carries', () => {
    expect(chapters.length).toBe(446);
    const links = chapters.flatMap(({ book, n, text, opens }) =>
      text.flatMap((block) =>
        passagesOf(block)
          .flatMap(targetsOf)
          .map(({ kind, id }) => ({ at: `${book.id} ${String(n)}`, kind, id, opens })),
      ),
    );
    expect(links.length).toBeGreaterThan(10_000);
    const dead = links.filter(
      ({ kind, id, opens }) =>
        kind !== 'verse' || (opens.verses[id]?.verses ?? []).every(({ text }) => text === ''),
    );
    expect(dead.map(({ at, id }) => `${at} ${id}`)).toEqual([]);
  });

  test('letters its printed notes from a under each heading, against the word before', () => {
    const wrong = chapters.flatMap(({ book, n, text }) => {
      const at = `${book.id} ${String(n)}`;
      let next = 0;
      return text.flatMap((block) => {
        if (block._tag === 'Heading') next = 0;
        return passagesOf(block).flatMap((runs) =>
          runs.flatMap((run, order) => {
            if (!('aside' in run) && !('letter' in run)) return [];
            next += 1;
            const isApart = /\s$/.test(runs[order - 1]?.text ?? '');
            return [at].filter(() => run.letter !== letterOf(next - 1) || isApart);
          }),
        );
      });
    });
    expect(wrong).toEqual([]);
  });

  test('has references said once in its whole book', () => {
    for (const { id } of BOOKS) {
      const refs = chapters
        .filter(({ book }) => book.id === id)
        .flatMap(({ text }) =>
          text.flatMap((block) => ('ref' in block && block.ref !== '' && block.ref) || []),
        );
      expect(refs.length).toBeGreaterThan(200);
      expect(refs.filter((ref, at) => refs.indexOf(ref) !== at)).toEqual([]);
    }
  });
});
