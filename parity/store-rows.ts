/* oxlint-disable effect/noUnknownParameters, effect/noRuntimeTypeof, effect/noKnownValueWidening, effect/noUnsafeDictionaryType -- the rows of any store, whatever its tables hold. */
import { Database } from 'bun:sqlite';
import { Effect, FileSystem, Path, Schema } from 'effect';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

/** A text longer than this is compared by its digest. */
const LONG = 4000;

/** A row with what each run has of its own taken out: a time of this run is
 *  `$NOW`, one of the fixture stays; a link revision is `$REVISION`. */
const settled = (value: unknown, began: number): unknown => {
  if (typeof value !== 'string') return value;
  if (value.length > LONG) {
    const digest = new Bun.CryptoHasher('sha256').update(value).digest('hex');
    return `${value.length} characters ${digest}`;
  }
  if (/^[0-9a-f]{32}$/.test(value)) return '$REVISION';
  if (/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(value) && Date.parse(value) >= began - 1000) return '$NOW';
  return value;
};

/** Everything a store holds, as text: the files beside it, how it journals, each
 *  table's statement as SQLite keeps it, each row by its rowid (the paragraphs
 *  that no step wrote by one digest), and whether the full-text index is the
 *  paragraphs'. It reads a copy, so that a look changes
 *  neither the store nor its log. */
export const rowsOf = Effect.fn('rowsOf')(function* (file: string, began: number) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  if (!(yield* fs.exists(file))) return 'no store\n';
  const beside = (yield* fs.readDirectory(path.dirname(file)))
    .filter((name) => name.startsWith(path.basename(file)))
    .toSorted();
  const copy = path.join(yield* fs.makeTempDirectoryScoped({ prefix: 'manna-rows-' }), 'store.db');
  yield* Effect.forEach(beside, (name) =>
    fs.copyFile(path.join(path.dirname(file), name), copy + name.slice(path.basename(file).length)),
  );
  return yield* Effect.acquireUseRelease(
    Effect.sync(() => new Database(copy)),
    (db) =>
      Effect.sync(() => {
        const all = (sql: string) => db.query<Record<string, unknown>, []>(sql).all();
        const lines = [
          `files ${beside.join(' ')}`,
          ...['journal_mode', 'page_size', 'auto_vacuum', 'user_version', 'integrity_check'].map(
            (name) => `${name} ${encodeJson(all(`PRAGMA ${name}`))}`,
          ),
        ];
        const made = all('SELECT type, name, sql FROM sqlite_master ORDER BY type, name');
        for (const { type, name, sql } of made) {
          lines.push(`${String(type)} ${String(name)}: ${String(sql)}`);
          if (type !== 'table' || String(name).startsWith('paragraphs_fts')) continue;
          const rows = all(`SELECT rowid AS "rowid", * FROM "${String(name)}" ORDER BY rowid`);
          const written = (row: Record<string, unknown>) =>
            settled(row['updated_at'], began) === '$NOW' || name !== 'paragraphs';
          const kept = rows.filter(written);
          for (const row of kept) {
            lines.push(`  ${encodeJson(Object.values(row).map((value) => settled(value, began)))}`);
          }
          if (kept.length === rows.length) continue;
          const others = rows.filter((row) => !written(row));
          const digest = new Bun.CryptoHasher('sha256').update(encodeJson(others)).digest('hex');
          lines.push(`  ${others.length} rows that are older than the session ${digest}`);
        }
        if (made.some(({ name }) => name === 'paragraphs_fts')) {
          db.run("INSERT INTO paragraphs_fts(paragraphs_fts, rank) VALUES ('integrity-check', 1)");
          const found = all("SELECT rowid FROM paragraphs_fts WHERE paragraphs_fts MATCH 'the'");
          lines.push(`the full-text index holds ${found.length} rows with "the"`);
        }
        return `${lines.join('\n')}\n`;
      }),
    (db) => Effect.sync(() => db.close()),
  );
}, Effect.scoped);
