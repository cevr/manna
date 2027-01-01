# Measured: `egw search` and `egw daemon`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 8.14 to 7.49: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=search`.

| Work                                            | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ----------------------------------------------- | --------------- | ------------- | --------------- | ------------- |
| `egw search law grace`                          | 114.0 and 106.4 | 4.9 and 4.6   | 131.1 and 120.0 | 14.4 and 14.2 |
| `egw search what is the patience of the saints` | 149.8 and 146.5 | 25.0 and 24.0 | 183.7 and 174.5 | 56.2 and 55.7 |
| `egw search GC 2.1 --json`                      | 102.5 and 100.3 | 4.8 and 4.4   | 124.5 and 115.8 | 13.3 and 13.2 |

These are the suite's own stores: 360 paragraphs and a model of a few rows.

## Is the daemon still needed

Yes, for a search by meaning. A generated store of 1,000,000 paragraphs with 500,000 vectors in scope and the real model, load 9 to 10, by hand, one case after another and then all again; the medians of both rounds:

| A query of ten words, `--limit 3` | ms            | The search, MB | The daemon, MB |
| --------------------------------- | ------------- | -------------- | -------------- |
| TypeScript, no daemon             | 1488 and 1201 | 2252           |                |
| TypeScript, its daemon            | 181 and 190   | 139            | 2186           |
| TypeScript, Ergo's daemon         | 147 and 164   | 139            | 859            |
| Ergo, no daemon                   | 278 and 280   | 680            |                |
| Ergo, its daemon                  | 43 and 45     | 12             | 859            |

Ergo without a daemon is slower than TypeScript with one, since each run loads the model again: about 200 ms, by an earlier run at a higher load. With a daemon it is over 6 times faster than without.

A search that does not read the meaning asks no daemon. In the same store `covenant` takes 342 ms and `faith love` 209, against 406 and 291 for TypeScript: nearly all of it is SQLite's ranking.
