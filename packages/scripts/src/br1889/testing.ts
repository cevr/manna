/**
 * Point 4's law as cases over any corpus that takes the check's three commands:
 * run on a stand-in for the corpus in the gate (link-rows.test.ts), and on the
 * real one, through @manna/core, in link-rows.slow.test.ts.
 */

import { Database } from 'bun:sqlite';
import { describe, expect, test } from 'bun:test';

import { Effect, FileSystem } from 'effect';

import { rowsPoint } from './check.ts';
import { addAfresh, addThenRelink, type LinkRows } from './link-rows.ts';

export const CODE = 'BRHC89';

/** The held book's paragraphs, each with one citation the cases tamper with. */
export const PARAGRAPHS = [
  'For God so loved the world. John 3:16.',
  'Read all of Isaiah 53.',
] as const;
const LINKS = 2;

/** The commands over a corpus, and the count of paragraphs its add reports.
 *  `remove` succeeds where the book is not held. */
export type CorpusCommands<E, R> = Parameters<
  typeof addThenRelink<{ readonly links: number; readonly paragraphs: number }, E, R>
>[2];

/** Runs `statement` over the database at `path` by hand, as no command would. */
const byHand = (path: string, statement = '') =>
  Effect.sync(() => {
    if (statement === '') return;
    const db = new Database(path);
    db.run('PRAGMA synchronous = OFF');
    expect(db.run(statement).changes).toBe(1);
    db.close();
  });

/** Puts the corpus as a case starts: holding the book, or with every row of it
 *  gone. A held book is the one the case before stored, if any: the check
 *  removes it whole, whatever was done to its rows. */
const start = <E, R>(commands: CorpusCommands<E, R>, held: boolean) => {
  if (held) return Effect.asVoid(commands.add);
  return Effect.asVoid(commands.remove);
};

/** Whether the corpus holds the book, and what a case does by hand: `heldThen`,
 *  `afterAdd` and `afterRelink` are statements run once the held book is
 *  stored, between the add and the relink, and after the relink, and the counts
 *  are what each command's printed count is raised by. */
interface Case {
  readonly held: boolean;
  readonly heldThen?: string;
  readonly afterAdd?: string;
  readonly afterRelink?: string;
  readonly addCounts?: number;
  readonly relinkCounts?: number;
}

const read = (path: string, rows: { readonly added: LinkRows; readonly relinked: LinkRows }) =>
  Effect.sync(() => {
    const db = new Database(path);
    const point = rowsPoint({ db, code: CODE, ...rows, paragraphs: PARAGRAPHS.length });
    db.close();
    return { ok: point.ok, line: point.lines[3] ?? '' };
  });

/** The rows point over the corpus at `path`. */
const pointOver = Effect.fn('pointOver')(function* <E, R>(
  path: string,
  commands: CorpusCommands<E, R>,
  options: Case,
) {
  yield* start(commands, options.held);
  yield* byHand(path, options.heldThen);
  const { report, added, relinked } = yield* addThenRelink(path, CODE, {
    remove: commands.remove,
    add: commands.add.pipe(
      Effect.map((done) => ({ ...done, links: done.links + (options.addCounts ?? 0) })),
      Effect.tap(() => byHand(path, options.afterAdd)),
    ),
    relink: commands.relink.pipe(
      Effect.map((links) => links + (options.relinkCounts ?? 0)),
      Effect.tap(() => byHand(path, options.afterRelink)),
    ),
  });
  expect(report.paragraphs).toBe(PARAGRAPHS.length);
  return yield* read(path, { added, relinked });
});

/** The commands `addAfresh` runs over a copy of the corpus made as its one
 *  file, its write-ahead log folded in first: a corpus at rest, with no -wal or
 *  -shm beside it. */
const commandsRun = Effect.fn('commandsRun')(function* <E, R>(
  path: string,
  commands: CorpusCommands<E, R>,
  held: boolean,
) {
  const fs = yield* FileSystem.FileSystem;
  yield* start(commands, held);
  const db = new Database(path);
  db.run('PRAGMA wal_checkpoint(TRUNCATE)');
  db.close();
  const copy = `${path}-${String(held)}`;
  yield* fs.copyFile(path, copy);
  const run: string[] = [];
  yield* addAfresh(copy, CODE, {
    remove: Effect.sync(() => run.push('remove')),
    add: Effect.sync(() => ({ links: run.push('add') })),
  });
  return run;
});

const JOHN = 'bible_book = 43 AND bible_chapter = 3';
const GONE = `DELETE FROM paragraph_bible_refs WHERE ${JOHN}`;
const MOVED = `UPDATE paragraph_bible_refs SET bible_verse = 17 WHERE ${JOHN}`;
const TWICE =
  'INSERT INTO paragraph_bible_refs SELECT * FROM paragraph_bible_refs WHERE bible_verse IS NULL';
const CITED =
  "UPDATE paragraphs SET nodes_json = replace(nodes_json, 'John 3:16', 'John 3:18'), content_text = replace(content_text, 'John 3:16', 'John 3:18') WHERE puborder = 1";

const pointsOver = <E, R>(path: string, commands: CorpusCommands<E, R>, held: boolean) =>
  Effect.all({
    untouched: pointOver(path, commands, { held }),
    gone: pointOver(path, commands, { held, afterAdd: GONE }),
    movedAfterAdd: pointOver(path, commands, { held, afterAdd: MOVED }),
    movedAfterRelink: pointOver(path, commands, { held, afterRelink: MOVED }),
    addedTwice: pointOver(path, commands, { held, afterAdd: TWICE, addCounts: 1 }),
    relinkedTwice: pointOver(path, commands, { held, afterRelink: TWICE, relinkCounts: 1 }),
    cited: pointOver(path, commands, { held, afterAdd: CITED }),
    commands: commandsRun(path, commands, held),
  });

const ROWS = Array.from({ length: 5030 }, (_, index) => `1.${String(index)} 23.53.`);
const ONCE = { reported: 5030, rows: ROWS };
const REPEATED = { reported: 5031, rows: [...ROWS.slice(0, 1), ...ROWS] };

/** Every case over the one corpus at `path`, open in write-ahead-log mode. */
export const allPoints = <E, R>(path: string, commands: CorpusCommands<E, R>) =>
  Effect.all({
    without: pointsOver(path, commands, false),
    holding: pointsOver(path, commands, true),
    stale: pointOver(path, commands, { held: true, heldThen: GONE }),
    long: read(path, { added: ONCE, relinked: ONCE }),
    longTwice: read(path, { added: REPEATED, relinked: ONCE }),
  });

const EQUAL = {
  ok: true,
  line: `link rows: the add ${String(LINKS)}, manna egw relink ${String(LINKS)}: equal`,
};

/** The tests of what `allPoints` found. */
export const pointLaws = (points: Effect.Success<ReturnType<typeof allPoints>>) => {
  describe.each([
    ['a corpus without the book', points.without],
    ['a corpus that already holds the same book', points.holding],
  ])('point 4 over %s', (_, over) => {
    test('finds the add and the relink storing the same rows', () => {
      expect(over.untouched).toEqual(EQUAL);
    });

    test('fails when a link row the add stored is gone', () => {
      expect(over.gone.ok).toBe(false);
      expect(over.gone.line).toContain('DIFFERENT');
    });

    test('fails when a link row differs and the counts agree', () => {
      expect([over.movedAfterAdd.ok, over.movedAfterRelink.ok]).toEqual([false, false]);
      expect(over.movedAfterAdd.line).toContain('DIFFERENT');
      expect(over.movedAfterAdd.line).toContain('43.3.17');
    });

    test('fails when a whole-chapter row is stored twice and counted on one side', () => {
      expect([over.addedTwice.ok, over.relinkedTwice.ok]).toEqual([false, false]);
      expect(over.addedTwice.line).toContain('the add 3, manna egw relink 2: DIFFERENT');
      expect(over.addedTwice.line).toContain('23.53. (the add only)');
      expect(over.relinkedTwice.line).toContain('the add 2, manna egw relink 3: DIFFERENT');
      expect(over.relinkedTwice.line).toContain('23.53. (the relink only)');
    });

    test('fails when a stored paragraph cites another verse than the add linked', () => {
      expect(over.cited.ok).toBe(false);
      expect(over.cited.line).toContain('DIFFERENT');
    });
  });

  test('point 4 over a corpus whose stored rows an older reader left compares the rows the add stores now', () => {
    expect(points.stale).toEqual(EQUAL);
  });

  test('point 4 calls 5031 rows added against 5030 relinked different', () => {
    expect(points.longTwice.ok).toBe(false);
    expect(points.longTwice.line).toStartWith(
      'link rows: the add 5031, manna egw relink 5030: DIFFERENT',
    );
    expect(points.long.ok).toBe(true);
  });

  test('a copy of a corpus at rest is read for the book, removed before the add only where held', () => {
    expect(points.holding.commands).toEqual(['remove', 'add']);
    expect(points.without.commands).toEqual(['add']);
  });
};
