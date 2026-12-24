# Declared differences

## A store that cannot answer

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: … cannot answer …` on stderr.
- Guard: the `misquoted` session of `parity/suites/export.ts` compares the exit status, 1, and a non-empty stderr.
