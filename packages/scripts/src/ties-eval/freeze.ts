import { Console, Effect, FileSystem, Path, Runtime, Schema, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { extract } from './extract.ts';
import { checkLock, lockText, LOCKED, parseLock, sha256Of } from './lock.ts';

/** The repo root: this file is four levels below it. */
export const repoRoot = new URL('../../../../', import.meta.url).pathname.replace(/\/$/u, '');
export const EVAL_DIR = `${repoRoot}/packages/scripts/src/ties-eval/eval`;
export const VERSION = 1;
export const SEED = 1;
export const LOCK = `v${VERSION}.lock`;

/** A ties:eval run that cannot go on: a changed test file, a missing lock, a git failure. */
export class EvalFailed extends Schema.TaggedError<EvalFailed>()('EvalFailed', {
  message: Schema.String,
}) {
  override readonly [Runtime.errorReported] = false;
}

export const fail = (message: string) => Effect.fail(EvalFailed.make({ message }));

const SpanSchema = Schema.Tuple([Schema.Finite, Schema.Finite, Schema.Finite, Schema.Finite]);
const Split = Schema.Literals(['dev', 'held-out']);
export const FindRow = Schema.fromJsonString(
  Schema.Struct({
    id: Schema.String,
    group: Schema.Literals(['gloss', 'map', 'garbled']),
    query: Schema.String,
    verse: Schema.String,
    spans: Schema.Array(SpanSchema),
    file: Schema.String,
    line: Schema.Finite,
    split: Split,
    ops: Schema.Array(Schema.String),
  }),
);
export const TieRow = Schema.fromJsonString(
  Schema.Struct({
    id: Schema.String,
    kind: Schema.Literals(['chain', 'tangent', 'thread']),
    from: Schema.String,
    fromVerse: Schema.Tuple([Schema.Finite, Schema.Finite, Schema.Finite]),
    to: Schema.String,
    toSpans: Schema.Array(SpanSchema),
    file: Schema.String,
    line: Schema.Finite,
    split: Split,
  }),
);

/** One JSON object per line, each key in the order its schema declares, a newline at the end. */
const jsonl = <A>(schema: Schema.Codec<A, string>, rows: readonly A[]) =>
  Effect.map(
    Effect.forEach(rows, (row) => Schema.encodeEffect(schema)(row)),
    (lines) => `${lines.join('\n')}\n`,
  );

export const rowsOf = (text: string) => text.split('\n').filter((line) => line.trim() !== '');

export const readText = Effect.fn('tiesEval.readText')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  return yield* fs.readFileString(file);
});

/** The stdout of a git command run at the repo root, or EvalFailed when it exits non-zero. */
export const git = (args: ReadonlyArray<string>) =>
  Effect.gen(function* () {
    const spawner = yield* ChildProcessSpawner;
    const child = yield* spawner.spawn(
      ChildProcess.make('git', args, { cwd: repoRoot, forceKillAfter: '5 seconds' }),
    );
    const [stdout, stderr, code] = yield* Effect.all(
      [
        Stream.mkString(Stream.decodeText(child.stdout)),
        Stream.mkString(Stream.decodeText(child.stderr)),
        child.exitCode,
      ],
      { concurrency: 3 },
    );
    if (Number(code) !== 0) return yield* fail(`git ${args.join(' ')}: ${stderr.trim()}`);
    return stdout;
  }).pipe(Effect.scoped);

const KjvAsset = Schema.fromJsonString(
  Schema.Struct({
    verses: Schema.Array(
      Schema.Struct({
        book: Schema.Finite,
        chapter: Schema.Finite,
        verse: Schema.Finite,
        text: Schema.String,
      }),
    ),
  }),
);

/** The KJV as the core's asset holds it, by verse. */
const kjvText = Effect.fn('tiesEval.kjvText')(function* () {
  const asset = yield* Schema.decodeEffect(KjvAsset)(
    yield* readText(`${repoRoot}/packages/core/assets/kjv.json`),
  );
  const byVerse = new Map(asset.verses.map((v) => [`${v.book}:${v.chapter}:${v.verse}`, v.text]));
  return (book: number, chapter: number, verse: number) =>
    byVerse.get(`${book}:${chapter}:${verse}`) ?? '';
});

/** Writes the test once, from his teaching files at one commit. A lock already there stops
 *  it: the test is frozen, and a new version is a new lock. */
export const freeze = Effect.fn('tiesEval.freeze')(function* (sourceRef: string, out: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const lockPath = path.join(out, LOCK);
  if (yield* fs.exists(lockPath)) return yield* fail(`${LOCK} exists: the test is frozen`);
  const source = (yield* git(['rev-parse', '--verify', `${sourceRef}^{commit}`])).trim();
  const paths = rowsOf(
    yield* git(['ls-tree', '-r', '--name-only', source, '--', 'packages/cli/outputs']),
  ).filter((file) => file.endsWith('.md'));
  const files = yield* Effect.forEach(
    paths,
    (file) => Effect.map(git(['show', `${source}:${file}`]), (text) => ({ path: file, text })),
    { concurrency: 8 },
  );
  const made = extract(files, yield* kjvText(), SEED);
  yield* fs.makeDirectory(out, { recursive: true });
  yield* fs.writeFileString(path.join(out, 'find.jsonl'), yield* jsonl(FindRow, made.find));
  yield* fs.writeFileString(path.join(out, 'ties.jsonl'), yield* jsonl(TieRow, made.ties));
  const exclude = path.join(out, 'exclude.txt');
  if (!(yield* fs.exists(exclude))) yield* fs.writeFileString(exclude, '');
  const sums = yield* Effect.forEach(LOCKED, (file) =>
    Effect.map(sha256Of(path.join(out, file)), (sum) => [file, sum] as const),
  );
  yield* fs.writeFileString(
    lockPath,
    lockText({
      version: VERSION,
      seed: SEED,
      source,
      counts: made.counts,
      sums,
      files: made.files,
    }),
  );
  yield* Console.log(
    `froze ${made.find.length} find items and ${made.ties.length} ties at ${source}`,
  );
});

/** Records a new strike list in the lock: the struck ids must each name an item of the test,
 *  and every other test file must still be the locked one. */
export const lockExcludes = Effect.fn('tiesEval.lockExcludes')(function* (dir: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const lockPath = path.join(dir, LOCK);
  const lock = yield* parseLock(yield* readText(lockPath));
  const changed = (yield* checkLock(dir, lock))
    .filter((c) => !c.ok && c.file !== 'exclude.txt')
    .map((c) => c.file);
  if (changed.length > 0)
    return yield* fail(`test file changed since ${LOCK}: ${changed.join(', ')}`);
  const ids = new Set(
    [
      ...rowsOf(yield* readText(path.join(dir, 'find.jsonl'))),
      ...rowsOf(yield* readText(path.join(dir, 'ties.jsonl'))),
    ].map((row) => /"id":"([^"]+)"/u.exec(row)?.[1] ?? ''),
  );
  const struck = rowsOf(yield* readText(path.join(dir, 'exclude.txt')))
    .map((line) => line.trim())
    .filter((line) => !line.startsWith('#'));
  const unknown = struck.filter((id) => !ids.has(id));
  if (unknown.length > 0) return yield* fail(`exclude.txt names no item: ${unknown.join(', ')}`);
  const sum = yield* sha256Of(path.join(dir, 'exclude.txt'));
  const sums = lock.sums.map(([file, old]) => {
    if (file === 'exclude.txt') return [file, sum] as const;
    return [file, old] as const;
  });
  yield* fs.writeFileString(lockPath, lockText({ ...lock, sums }));
  yield* Console.log(`locked ${struck.length} struck items`);
});
