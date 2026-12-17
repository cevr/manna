import type { Database } from 'bun:sqlite';
import { Effect, Layer } from 'effect';
import type { FileSystem } from 'effect';

import { openIndexes, refsOf, type FindPaths } from '../find/index-bun.js';
import { pioneerBook } from '../pioneer-line/index.js';
import { tiesIn, type CitingParagraph, type TiesQuery, type TiesReader } from './rank.js';
import { Ties } from './service.js';

/** The ties' reader over an opened verse index and pioneer index: the kept paragraphs citing any
 *  of the verses, each with every verse it cites, and the KJV text of a verse. */
export const tiesReaderOf = (verses: Database, pioneer: Database): TiesReader => {
  const text = verses.prepare<{ readonly text: string }, [number]>(
    'SELECT text FROM verses WHERE key = ?',
  );
  const citing = pioneer.prepare<Omit<CitingParagraph, 'verses'>, [number]>(
    'SELECT p.id AS id, p.book AS book, p.ref AS ref, p.text AS text FROM paras p WHERE p.id IN (SELECT para FROM refs WHERE verse = ?) ORDER BY p.id',
  );
  const refs = refsOf(pioneer);
  return {
    citing: (keys) => {
      const seen = new Map<number, CitingParagraph>();
      for (const key of keys) {
        for (const row of citing.all(key)) {
          if (!seen.has(row.id)) seen.set(row.id, { ...row, verses: refs(row.id) });
        }
      }
      return [...seen.values()];
    },
    verseText: (key) => text.get(key)?.text ?? '',
  };
};

/** `Ties` over the indexes under `paths.dir`, opened once on first need. */
export const layerBunTies = (paths: FindPaths): Layer.Layer<Ties, never, FileSystem.FileSystem> =>
  Layer.effect(
    Ties,
    Effect.gen(function* () {
      const services = yield* Effect.context<FileSystem.FileSystem>();
      const opened = yield* Effect.cached(
        Effect.provideContext(
          Effect.map(openIndexes(paths), (indexes) =>
            tiesReaderOf(indexes.verses, indexes.pioneer),
          ),
          services,
        ),
      );
      return Ties.of({
        of: (ask: TiesQuery) => Effect.map(opened, (reader) => tiesIn(reader, ask, pioneerBook)),
        hasVerse: (key: number) => Effect.map(opened, (reader) => reader.verseText(key) !== ''),
      });
    }),
  );
