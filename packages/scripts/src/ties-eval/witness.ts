import { Effect, FileSystem, Path, Schema } from 'effect';
import { isTeaching } from './extract.ts';
import { EVAL_DIR, fail, git, readText, rowsOf } from './freeze.ts';
import { sha256Of } from './lock.ts';
import { drawn } from './sample.ts';
import { type Resolve, witnessPool } from './witness-pool.ts';

/** How many items the witness test draws. */
const WITNESS_DRAW = 60;
const WITNESS_SEED = 1;
const WITNESS_DIR = `${EVAL_DIR}/../witness`;
const WITNESS_FILE = 'witness.jsonl';
const WITNESS_LOCK = 'witness.lock';

const WitnessRow = Schema.fromJsonString(
  Schema.Struct({
    id: Schema.String,
    query: Schema.String,
    refcode: Schema.String,
    paragraph: Schema.String,
    file: Schema.String,
    line: Schema.Finite,
    split: Schema.Literals(['dev', 'held-out']),
  }),
);

const lockLines = (input: {
  readonly source: string;
  readonly counts: ReadonlyArray<readonly [string, number]>;
  readonly sum: string;
}): string =>
  [
    'ties-eval witness v1',
    `seed ${WITNESS_SEED}`,
    `source ${input.source} packages/cli/outputs`,
    ...input.counts.map(([name, count]) => `count ${count} ${name}`),
    `sha256 ${input.sum} ${WITNESS_FILE}`,
  ].join('\n') + '\n';

/** Draws and writes the witness test once, from the teaching files at the main test's source
 *  commit; a witness lock already there stops it. */
export const freezeWitness = Effect.fn('tiesEval.freezeWitness')(function* (
  source: string,
  resolve: Resolve,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const lockPath = path.join(WITNESS_DIR, WITNESS_LOCK);
  if (yield* fs.exists(lockPath))
    return yield* fail(`${WITNESS_LOCK} exists: the witness test is frozen`);
  const paths = rowsOf(
    yield* git(['ls-tree', '-r', '--name-only', source, '--', 'packages/cli/outputs']),
  ).filter(isTeaching);
  const files = yield* Effect.forEach(
    paths,
    (file) => Effect.map(git(['show', `${source}:${file}`]), (text) => ({ path: file, text })),
    { concurrency: 8 },
  );
  const { pool, dropped } = witnessPool(files, resolve);
  if (pool.length < WITNESS_DRAW) {
    return yield* fail(`only ${pool.length} clean witness items, under ${WITNESS_DRAW}`);
  }
  const items = drawn(pool, (item) => item.id, WITNESS_SEED, WITNESS_DRAW);
  const lines = yield* Effect.forEach(items, (item) => Schema.encodeEffect(WitnessRow)(item));
  yield* fs.makeDirectory(WITNESS_DIR, { recursive: true });
  const file = path.join(WITNESS_DIR, WITNESS_FILE);
  yield* fs.writeFileString(file, `${lines.join('\n')}\n`);
  const counts: ReadonlyArray<readonly [string, number]> = [
    ['teaching files read', files.length],
    ['pool', pool.length],
    ...dropped.map(([reason, count]): readonly [string, number] => [`dropped: ${reason}`, count]),
  ];
  yield* fs.writeFileString(lockPath, lockLines({ source, counts, sum: yield* sha256Of(file) }));
  return items;
});

/** The frozen witness test; a file not the locked one fails. */
export const loadWitness = Effect.fn('tiesEval.loadWitness')(function* () {
  const path = yield* Path.Path;
  const lock = yield* readText(path.join(WITNESS_DIR, WITNESS_LOCK));
  const file = path.join(WITNESS_DIR, WITNESS_FILE);
  const locked = /^sha256 (\S+) /mu.exec(lock)?.[1] ?? '';
  const sum = yield* sha256Of(file);
  if (sum !== locked) return yield* fail(`${WITNESS_FILE} changed since ${WITNESS_LOCK}`);
  const items = yield* Effect.forEach(rowsOf(yield* readText(file)), (row) =>
    Schema.decodeEffect(WitnessRow)(row),
  );
  return { items, sum };
});
