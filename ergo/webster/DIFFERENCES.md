# Declared differences

## A Webster store that is missing, broken or of another schema

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: Webster's dictionary cannot answer ...` on stderr.
- Guard: the `stores` sessions compare the exit status, 1, and a non-empty stderr.

## `webster search --limit` outside 1 to 100

- TypeScript: the same log and stack trace.
- Ergo: `manna: --limit must be a whole number from 1 to 100` on stderr.
- Guard: usage steps compare the exit status, 1, and a non-empty stderr.
