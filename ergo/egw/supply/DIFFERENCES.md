# Declared differences

## A zip of more than 4 GB

- TypeScript: reads the zip64 list of files.
- Ergo: `invalid zip data`.
- Guard: none; the greatest book is some MB.

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr. The words that `sync` prints for a book, and those kept in the store, are the same.
- Guard: `fails` steps of `parity/suites/egw-supply.ts` compare the exit status and all that was printed before; the store's rows are compared whole.
