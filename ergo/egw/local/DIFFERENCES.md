# Declared differences

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr.
- Guard: `fails` steps of `parity/suites/egw-local.ts` and `parity/suites/egw-relink.ts` compare the exit status and all that was printed before; the store's rows are compared whole.
