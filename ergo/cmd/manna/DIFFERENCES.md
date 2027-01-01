# Declared differences

## `manna sync` in an installed manna

It makes the Bible's store from the JSON of a checkout.

- TypeScript: works from source only. In the built binary its assets resolve to `/$bunfs/assets` and its store to `/data/bible.db`, so after its banner it ends with status 1, a log line and `EROFS: read-only file system, mkdir '/data'`.
- Ergo: the same banner and status, and `manna: the Bible's store is made in a checkout: bun run --cwd packages/core sync:bible` on stderr.
- Guard: `parity/sync-built.ts`.
