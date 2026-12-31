import type { Database } from 'bun:sqlite';
import { Effect, Layer, Option } from 'effect';
import type { FileSystem } from 'effect';

import {
  openIndexes,
  paragraphOf,
  printingsOf,
  quotedOf,
  refsOf,
  writerIn,
  type FindPaths,
} from '../find/index-bun.js';
import { pioneerBook } from '../pioneer-line/index.js';
import { tiesIn, type CitingParagraph, type TiesQuery, type TiesReader } from './rank.js';
import { Ties } from './service.js';

/** One row of the index's paragraphs that cite a verse. */
interface CitingRow {
  readonly id: number;
  readonly book: number;
  readonly ref: string;
  readonly text: string;
  readonly writer: string;
  readonly witness: number;
  readonly place: number;
}

/** The ties' reader over an opened verse index and pioneer index: the kept paragraphs citing any
 *  of the verses, each with every verse it cites, the printings of a text, and the KJV text of a verse. */
export const tiesReaderOf = (verses: Database, pioneer: Database): TiesReader => {
  const text = verses.prepare<{ readonly text: string }, [number]>(
    'SELECT text FROM verses WHERE key = ?',
  );
  const citing = pioneer.prepare<CitingRow, [number]>(
    'SELECT p.id AS id, p.book AS book, p.ref AS ref, p.text AS text, p.writer AS writer, p.witness AS witness, p.place AS place FROM paras p WHERE p.id IN (SELECT para FROM refs WHERE verse = ?) ORDER BY p.id',
  );
  const refs = refsOf(pioneer);
  const quoted = quotedOf(pioneer);
  const paragraph = paragraphOf(pioneer);
  const printings = printingsOf(pioneer);
  return {
    citing: (keys) => {
      const seen = new Map<number, CitingParagraph>();
      for (const key of keys) {
        for (const { writer, witness, place, ...row } of citing.all(key)) {
          if (seen.has(row.id)) continue;
          seen.set(row.id, {
            ...row,
            writer: writerIn(writer),
            verses: refs(row.id),
            quoted: quoted(row.id),
            printing: { witness, place },
          });
        }
      }
      return [...seen.values()];
    },
    printings: (witness) => printings(witness).flatMap((id) => Option.toArray(paragraph(id))),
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
