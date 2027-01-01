# Declared differences

## The log of a search

- TypeScript: lines such as `[info] search.timing` on stdout, among the answer, so that `--json` is no JSON; warnings on stderr.
- Ergo: none.
- Guard: a `logs` step of the `egw-search` suite leaves out these lines alone. All others are compared.

## Scores that differ in their last bits

SQLite's `bm25` rounds its steps otherwise when compiled by another compiler. Of 142 scores of one query in a generated store, 34 differ between Bun's SQLite and the one in Go, by at most 4e-16 of their size. Two paragraphs that tie but for that can change places; no others can. Words that are in more than half of the paragraphs weigh the same, so their searches have such ties.

- TypeScript: the order of Bun's rounding.
- Ergo: the order of its own.
- Guard: `parity/egw-search-law.ts` searches two such words with each program and compares the paragraphs found, not their order. In the recorded suites no query has two scores nearer than 1e-9 of their size that are not equal.

## `--limit` below 1, and `--book` with no text

- TypeScript: a stack trace; status 1.
- Ergo: `--limit must be 1 or more`, or `--book needs the code of a book`; status 1.
- Guard: none.

## `EGW_PARAGRAPH_DB`

- TypeScript: opens the file it names too, and makes it when it is missing. The search reads `~/.bible/egw-paragraphs.db` all the same.
- Ergo: leaves it alone.
- Guard: none.

## When a daemon is started

- TypeScript: every search asks for a daemon. With none it starts one beside its own work, for the next search.
- Ergo: only a search by meaning asks for one, since the others are faster without. With none it starts one after its answer is printed, and only when it loaded the model itself.
- Guard: `parity/egw-search-law.ts`: the answers are the same with no daemon, with either program's and with one just started.

## What the daemon says of a query it cannot read

- TypeScript: the path of the wrong field.
- Ergo: `the query does not read`. A filter by section, type or subtype, which no command sends, is refused: `the query is none that this daemon answers`.
- Guard: `AFilterThisDaemonLacksIsRefused`. What both commands send gets the same bytes from either daemon, by the law.
