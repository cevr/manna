import { Effect, FileSystem, Path, Schema } from 'effect';
import { Digest } from 'effect/crypto';

import type { Split } from './extract.ts';

/** The files the lock holds to a checksum, in the order it lists them. */
export const LOCKED = ['find.jsonl', 'ties.jsonl', 'exclude.txt'] as const;

/** What a lock records: the seed, the commit the teaching files were read at, the counts
 *  of the draw, each test file's SHA-256 and each source file's split. */
export interface Lock {
  readonly version: number;
  readonly seed: number;
  readonly source: string;
  readonly counts: ReadonlyArray<readonly [name: string, count: number]>;
  readonly sums: ReadonlyArray<readonly [file: string, sha256: string]>;
  readonly files: ReadonlyArray<readonly [path: string, split: Split]>;
}

/** The lock as text: one fact per line, so a diff of two locks reads line by line. */
export const lockText = (lock: Lock): string =>
  [
    `ties-eval v${lock.version}`,
    `seed ${lock.seed}`,
    `source ${lock.source} packages/cli/outputs`,
    ...lock.counts.map(([name, count]) => `count ${count} ${name}`),
    ...lock.sums.map(([file, sum]) => `sha256 ${sum} ${file}`),
    ...lock.files.map(([path, split]) => `split ${split} ${path}`),
  ].join('\n') + '\n';

/** A lock file that does not read as one. */
export class LockError extends Schema.TaggedError<LockError>()('LockError', {
  message: Schema.String,
}) {}

const field = (lines: readonly string[], key: string) =>
  lines.flatMap((line) => {
    if (line.startsWith(`${key} `)) return [line.slice(key.length + 1)];
    return [];
  });

const pair = (rest: string): readonly [string, string] => {
  const at = rest.indexOf(' ');
  return [rest.slice(0, at), rest.slice(at + 1)];
};

/** The lock read back from its text. */
export const parseLock = (text: string): Effect.Effect<Lock, LockError> => {
  const lines = text.split('\n');
  const version = Number(/^ties-eval v(\d+)$/u.exec(lines[0] ?? '')?.[1]);
  const seed = Number(field(lines, 'seed')[0]);
  const source = pair(field(lines, 'source')[0] ?? '')[0];
  if (!Number.isInteger(version) || !Number.isInteger(seed) || source === '') {
    return Effect.fail(LockError.make({ message: 'the lock names no version, seed or source' }));
  }
  return Effect.succeed({
    version,
    seed,
    source,
    counts: field(lines, 'count').map((rest) => {
      const [count, name] = pair(rest);
      return [name, Number(count)] as const;
    }),
    sums: field(lines, 'sha256').map((rest) => {
      const [sum, file] = pair(rest);
      return [file, sum] as const;
    }),
    files: field(lines, 'split').map((rest) => {
      const [split, path] = pair(rest);
      let read: Split = 'dev';
      if (split === 'held-out') read = 'held-out';
      return [path, read] as const;
    }),
  });
};

/** One locked file as checked: its checksum now and whether it is the locked one. */
export interface Checked {
  readonly file: string;
  readonly sha256: string;
  readonly ok: boolean;
}

/** A file's SHA-256 as hex; an absent file has the empty sum. */
export const sha256Of = Effect.fn('tiesEval.sha256Of')(function* (file: string) {
  const fs = yield* FileSystem.FileSystem;
  const hasher = yield* Digest.Digest;
  if (!(yield* fs.exists(file))) return '';
  return yield* hasher.digestHex(Digest.sha256, yield* fs.readFile(file));
});

/** Every file the lock holds, its checksum now against the locked one. A file the lock does
 *  not list fails too: the lock must cover the whole test. */
export const checkLock = Effect.fn('tiesEval.checkLock')(function* (dir: string, lock: Lock) {
  const path = yield* Path.Path;
  const locked = new Map(lock.sums);
  return yield* Effect.forEach(LOCKED, (file) =>
    Effect.map(sha256Of(path.join(dir, file)), (sum): Checked => ({
      file,
      sha256: sum,
      ok: locked.get(file) === sum && sum !== '',
    })),
  );
});
