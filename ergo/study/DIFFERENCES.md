# Declared differences

These are of `study` and `check`.

## A line that ends in a logged failure

A text that is not one verse, a number that is not Strong's, a file that cannot be read, and a store that is missing, is no database or holds a row that does not decode.

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr. The line `malformed <store> row in <operation>: <row> — <why>` before it is the original's own.
- Guard: every step of `parity/suites/study.ts` and `check.ts` is a `fails` step: it compares the exit status and all that is printed before the failure.

## `study strongs` with no writings

- TypeScript: opens `~/.bible/egw-paragraphs.db` too, reads nothing of it, and fails when it is missing.
- Ergo: opens the Bible alone, and answers.
- Guard: none.

## `check` with a Bible that is no database

- TypeScript: says `verse-unresolved` of every verse, as if the reference were wrong; status 1.
- Ergo: `manna: the Bible store cannot answer …`; status 1. `export` does the same.
- Guard: none. A Bible that is missing fails in both, which the `stores` session of `parity/suites/check.ts` holds.

## `check` with a cited paragraph that has no id

- TypeScript: a logged failure of the whole check.
- Ergo: compares the quotation with the paragraph's text. The installed store has no such row.
- Guard: none.
