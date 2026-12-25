# Declared differences

## A number in a reference past 10^18

- TypeScript: a JavaScript number, which loses precision past 2^53.
- Ergo: saturates at 10^18 (`numberCap`), so it is never a real chapter or verse.
- Guard: the generator draws numbers below 2^53; both answers are a search or out of range.

## A Bible store that is missing or broken (`verse`, `concordance`)

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: the Bible store cannot answer ...` on stderr.
- Guard: the `stores` sessions compare the exit status, 1, and a non-empty stderr.

## No words, and no Bible store

- TypeScript: fails on the store.
- Ergo: prints the usage text.
- Guard: none: with a store the `empty` sessions hold the two equal.
