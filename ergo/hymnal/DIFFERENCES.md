# Declared differences

## A hymnal that is missing, broken or of another schema

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: the hymnal cannot answer ...` on stderr.
- Guard: the `stores` sessions compare the exit status, 1, and a non-empty stderr.
