/**
 * The records are what the corpus gives: the export run again, every file of it compared with the
 * committed one. It reads the corpus of this machine; a machine that has none says so, and compares
 * nothing.
 */
import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { EGWParagraphDatabase } from '@manna/core/egw-db';
import { Console, Effect, FileSystem, Option, Path, Schema, Stream } from 'effect';

import { RecordBlock } from '../src/content/record.ts';
import type { Run } from '../src/content/schema.ts';
import { CORPUS_BOOKS } from './book-chapters.ts';
import { corpusFile, corpusLayer, exportBooks } from './book-export.ts';
import { type Node, wordsIn } from './book-text.ts';

const holdExport = Effect.fn('export.hold')(function* (corpus: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const content = path.join(import.meta.dir, '../content');
  const { files, unread } = yield* exportBooks(corpus);
  const committed = (yield* fs.readDirectory(path.join(content, 'books'), { recursive: true }))
    .filter((file) => file.endsWith('.jsonl'))
    .map((file) => `books/${file}`);
  expect([...files.keys()].toSorted()).toEqual(committed.toSorted());
  const changed = yield* Effect.filter([...files], ([file, text]) =>
    fs.readFileString(path.join(content, file)).pipe(Effect.map((own) => own !== text)),
  );
  expect(changed.map(([file]) => file)).toEqual([]);
  expect(unread).toEqual(['SDP 99.2: Psalm 51:17']);
});

/** The references of some nodes that are printed in italics, whichever of the two holds the other. */
const slanted = (nodes: ReadonlyArray<Node>, isSlanted = false): ReadonlyArray<string> =>
  nodes.flatMap((node) => {
    if (node._tag === 'ScriptureRef') {
      const isWithin = node.children.some((child) => child._tag === 'Emphasis');
      return [wordsIn(node.children)].filter(() => isSlanted || isWithin);
    }
    if ('children' in node) return slanted(node.children, isSlanted || node._tag === 'Emphasis');
    return [];
  });

const runsOf = (block: RecordBlock): ReadonlyArray<Run> => {
  if (block._tag === 'Heading') return [];
  const runs = [block].flatMap((each) => {
    if (each._tag === 'Words') return each.runs;
    return each.rows.flat(2);
  });
  return runs.flatMap((run) => [run, ...(run.aside?.runs ?? [])]);
};

const decodeLine = Schema.decodeUnknownOption(Schema.fromJsonString(RecordBlock));

const holdItalics = Effect.fn('export.italics')(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const db = yield* EGWParagraphDatabase;
  const books = path.join(import.meta.dir, '../content/books');
  const found = yield* Effect.forEach(CORPUS_BOOKS, ({ id, corpus: edition }) =>
    Effect.gen(function* () {
      const files = yield* fs.readDirectory(path.join(books, id));
      const texts = yield* Effect.forEach(files, (file) =>
        fs.readFileString(path.join(books, id, file)),
      );
      const blocks = new Map(
        texts
          .flatMap((text) => text.trim().split('\n'))
          .flatMap((line) => Option.toArray(decodeLine(line)))
          .flatMap((block) => {
            if (block._tag === 'Heading') return [];
            return [[block.ref, block] as const];
          }),
      );
      const rows = yield* Stream.runCollect(db.getParagraphsByBook(edition));
      return [...rows].flatMap((row) => {
        const ref = Option.getOrElse(row.refcode_short, () => '');
        const kept = [blocks.get(ref) ?? []]
          .flat()
          .flatMap((block) => runsOf(block))
          .filter((run) => run.stress === 'em')
          .map((run) => run.text);
        const printed = [row.nodes].filter(() => blocks.has(ref)).flat();
        return slanted(printed).map((words) => ({
          at: `${ref}: ${words}`,
          isKept: kept.some((text) => text.includes(words)),
        }));
      });
    }),
  );
  const all = found.flat();
  expect(all.length).toBeGreaterThan(5);
  expect(all.filter(({ isKept }) => !isKept).map(({ at }) => at)).toEqual([]);
});

const withCorpus = <E, R>(hold: (corpus: string) => Effect.Effect<void, E, R>) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const corpus = yield* corpusFile;
    if (yield* fs.exists(corpus)) return yield* hold(corpus);
    yield* Console.warn(`skipped: there is no corpus at ${corpus} to read`);
  });

describe('the export', () => {
  test('gives the committed bytes again, or says that this machine has no corpus', () =>
    Effect.runPromise(withCorpus(holdExport).pipe(Effect.provide(BunServices.layer))));

  test('keeps the italics of every reference that is printed in them', () =>
    Effect.runPromise(
      withCorpus((corpus) => holdItalics().pipe(Effect.provide(corpusLayer(corpus)))).pipe(
        Effect.provide(BunServices.layer),
      ),
    ));
});
