import { Array as Arr, Effect, FileSystem, Order, Path, Schema } from 'effect';

/** One change to a file, and the tests or laws of its package that must fail
 *  on it. `file` is beside the ledger that names it. */
const Mutant = Schema.Struct({
  name: Schema.String,
  file: Schema.String,
  from: Schema.String,
  to: Schema.String,
  killers: Schema.Array(Schema.String),
});
const Ledger = Schema.fromJsonString(Schema.Struct({ mutants: Schema.Array(Mutant) }));

/** Two ledgers name a mutant alike, so `--only` could not tell them apart. */
class SameName extends Schema.TaggedError<SameName>()('SameName', {
  names: Schema.Array(Schema.String),
}) {
  override get message() {
    return `more than one mutant is named ${this.names.join(', ')}`;
  }
}

/** A file beside a package: the package, its folder under `ergo/`, and the
 *  file's text. */
interface Beside {
  readonly package: string;
  readonly text: string;
}

/** Every file of this name under a checkout's `ergo/`, by package. */
export const beside = Effect.fn('beside')(function* (root: string, name: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const folder = path.join(root, 'ergo');
  const files = (yield* fs.readDirectory(folder, { recursive: true })).filter(
    (file) => path.basename(file) === name && path.dirname(file) !== '.',
  );
  return yield* Effect.forEach(Arr.sort(files, Order.String), (file) =>
    Effect.map(fs.readFileString(path.join(folder, file)), (text): Beside => ({
      package: path.dirname(file),
      text,
    })),
  );
});

/** The `## ` sections of every file of this name, each title after its package. */
export const sections = Effect.fn('sections')(function* (root: string, name: string) {
  const files = yield* beside(root, name);
  return files
    .flatMap((file) =>
      file.text
        .split(/^## /m)
        .slice(1)
        .map((section) => `## ${file.package}: ${section.trim()}\n`),
    )
    .join('\n');
});

/** Every mutant of every ledger, its file from `ergo/`. */
export const mutants = Effect.fn('mutants')(function* (root: string) {
  const path = yield* Path.Path;
  const all = (yield* Effect.forEach(yield* beside(root, 'mutants.json'), (file) =>
    Effect.map(Schema.decodeEffect(Ledger)(file.text), (ledger) =>
      ledger.mutants.map((mutant) => ({ ...mutant, file: path.join(file.package, mutant.file) })),
    ),
  )).flat();
  const names = all.map(({ name }) => name).filter((name, at, every) => every.indexOf(name) !== at);
  if (names.length > 0) return yield* SameName.make({ names });
  return all;
});

/** The head of the table that a MEASURE.md holds under `## Summary`. Time is in
 *  milliseconds and peak memory in megabytes, median and minimum. */
export const SUMMARY = [
  '| Work | TypeScript: ms | Ergo: ms | TypeScript: MB | Ergo: MB |',
  '| --- | --- | --- | --- | --- |',
];

/** Runs of one program: milliseconds and peak resident megabytes. */
export type Runs = ReadonlyArray<{ readonly ms: number; readonly megabytes: number }>;

/** The median, the mean of the middle two when the count is even, and the minimum. */
const medianAndMinimum = (values: ReadonlyArray<number>) => {
  const sorted = Arr.sort(values, Order.Number);
  const upper = Math.floor(sorted.length / 2);
  const lower = Math.ceil(sorted.length / 2) - 1;
  const median = ((sorted[lower] ?? 0) + (sorted[upper] ?? 0)) / 2;
  return `${median.toFixed(1)} and ${(sorted[0] ?? 0).toFixed(1)}`;
};

/** A row of the summary. */
export const summaryRow = (work: string, original: Runs, port: Runs) =>
  `| ${[
    work,
    ...[original, port].map((runs) => medianAndMinimum(runs.map(({ ms }) => ms))),
    ...[original, port].map((runs) => medianAndMinimum(runs.map(({ megabytes }) => megabytes))),
  ].join(' | ')} |`;

/** The rows of every package's summary in one table, and how each was measured. */
export const measurements = Effect.fn('measurements')(function* (root: string) {
  const parts = (yield* beside(root, 'MEASURE.md')).map((file) => {
    const [, summary = ''] = file.text.split(/^## Summary$/m);
    const lines = (summary.split(/^## /m)[0] ?? '').split('\n');
    return {
      package: file.package,
      how: lines.filter((line) => line.trim() !== '' && !line.startsWith('|')).join(' '),
      rows: lines.filter((line) => line.startsWith('|')).slice(SUMMARY.length),
    };
  });
  return [
    '| Package | Work | TypeScript: ms | Ergo: ms | TypeScript: MB | Ergo: MB |',
    '| --- | --- | --- | --- | --- | --- |',
    ...parts.flatMap((part) => part.rows.map((row) => `| \`${part.package}\` ${row}`)),
    '',
    ...parts.map((part) => `- \`${part.package}\`: ${part.how}`),
    '',
  ].join('\n');
});
