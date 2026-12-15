/**
 * Bun-runtime layer constructors for EGWParagraphDatabase.
 *
 * Kept separate from `book-database.ts` so that consumers that bring their own
 * `SqlClient` can import the driver-agnostic core without pulling
 * `@effect/sql-sqlite-bun` (and its `bun:sqlite` import) in.
 */

import * as SqliteBun from '@effect/sql-sqlite-bun/SqliteClient';
import { Config, Effect, FileSystem, Layer, Path } from 'effect';
import type { PlatformError } from 'effect/PlatformError';
import type { SqlError } from 'effect/sql/SqlError';

import { EGWParagraphDatabase } from './book-database.js';

/**
 * Convenience layer for Bun runtimes. Resolves the database file from the
 * `EGW_PARAGRAPH_DB` config (default: ~/.bible/egw-paragraphs.db), ensures the
 * containing directory exists, and provides a sqlite-bun SqlClient.
 */
export const layerBunConfig: Layer.Layer<
  EGWParagraphDatabase,
  SqlError | Config.ConfigError | PlatformError,
  FileSystem.FileSystem | Path.Path
> = EGWParagraphDatabase.layerCore.pipe(
  Layer.provide(
    Layer.unwrap(
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const homeDir = yield* Config.String('HOME').pipe(
          Config.orElse(() => Config.String('USERPROFILE')),
          Config.withDefault('.'),
        );
        const defaultDbPath = path.join(homeDir, '.bible', 'egw-paragraphs.db');
        const dbFile = yield* Config.String('EGW_PARAGRAPH_DB').pipe(
          Config.withDefault(defaultDbPath),
        );
        const dbPath = path.resolve(dbFile);
        yield* fs.makeDirectory(path.dirname(dbPath), { recursive: true }).pipe(Effect.orDie);
        return SqliteBun.layer({ filename: dbPath });
      }),
    ),
  ),
);

/**
 * Convenience layer for Bun runtimes that uses a fixed filename. Skips
 * directory creation — caller is responsible for ensuring the parent exists.
 */
export const layerBun = (filename: string): Layer.Layer<EGWParagraphDatabase, SqlError> =>
  EGWParagraphDatabase.layerCore.pipe(Layer.provide(SqliteBun.layer({ filename })));

/**
 * The database service with the SQL client it runs on, both over `filename`:
 * for a caller that writes tables beside the service's own (a local book's
 * `local_books`, `@manna/core/local-book`). Built fresh: a command whose
 * parent already built `layerCore` over the default file would otherwise be
 * handed that service, over another database than the client.
 */
export const layerBunWithClient = (filename: string) =>
  Layer.fresh(EGWParagraphDatabase.layerCore).pipe(
    Layer.provideMerge(SqliteBun.layer({ filename })),
  );

/**
 * A SQL client that only reads `filename` and never creates it: an empty
 * in-memory database when no file is there. A file with no -wal or -shm
 * beside it (a plain copy of a WAL database) is opened immutable, so SQLite
 * writes no side file beside it; one with them is opened read-only through
 * them, so a write in the -wal is read too.
 */
export const layerBunReadOnlyClient = (filename: string) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      if (!(yield* fs.exists(filename))) return SqliteBun.layer({ filename: ':memory:' });
      const sides = yield* Effect.forEach([`${filename}-wal`, `${filename}-shm`], (side) =>
        fs.exists(side),
      );
      if (sides.some(Boolean)) return SqliteBun.layer({ filename, readonly: true });
      const uri = filename.replaceAll('%', '%25').replaceAll('?', '%3f').replaceAll('#', '%23');
      return SqliteBun.layer({ filename: `file:${uri}?immutable=1`, readonly: true });
    }),
  );

/** A SQL client that reads and writes `filename`, which must exist. */
export const layerBunExistingClient = (filename: string) =>
  SqliteBun.layer({ filename, create: false });

/**
 * Backwards-compatible alias. Resolves the EGW_PARAGRAPH_DB config and
 * provides sqlite-bun. Same dependency surface as the old `Live` layer.
 */
export const Live: Layer.Layer<
  EGWParagraphDatabase,
  SqlError | Config.ConfigError | PlatformError,
  FileSystem.FileSystem | Path.Path
> = layerBunConfig;

export const Default = Live;
