# Measured: EGW and Webster HTML

Apple M4 Pro, macOS 27.0.1, both stores cloned into a scratch folder, Ergo on the Go route. `bin/egw-text` is the Ergo readers behind a driver, `bin/egw-text-original` the TypeScript readers behind its twin, compiled with `bun build --compile --minify`. Both read questions from stdin and write answers to stdout, so the times include JSON in and out.

## The same answers

`bun parity/egw-text.ts` exits 0:

| Compared                                                       | Equal                  |
| -------------------------------------------------------------- | ---------------------- |
| EGW paragraphs, HTML as the API writes it                      | 3,018,806 of 3,018,806 |
| EGW paragraphs, the same HTML written carelessly               | 3,018,806 of 3,018,806 |
| Webster entries, trees                                         | 62,391 of 62,391       |
| Webster entries, definitions                                   | 62,391 of 62,391       |
| API answers kept by the studies                                | 220 of 220             |
| Generated malformed HTML, htmlparser2's events, seeds 42 and 7 | 4,000 of 4,000 each    |
| The same, trees and definitions                                | 8,000 of 8,000 each    |
| Generated references and API records                           | 12,000 of 12,000 each  |

The EGW store keeps trees, not the HTML they came from. The script writes HTML from each tree and gives it to both readers. For 3,018,799 paragraphs the answer is also the stored row, byte for byte. In the other 7 both readers agree with each other and not with the row: some hold neighbouring texts as separate nodes, which HTML cannot say, and some hold a plain text that differs from their own tree's.

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.4 to 13.2: 20 runs after 1 that is not counted, by `bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible`.

| Work                                               | TypeScript: ms  | Ergo: ms        | TypeScript: MB  | Ergo: MB      |
| -------------------------------------------------- | --------------- | --------------- | --------------- | ------------- |
| one paragraph                                      | 29.6 and 28.7   | 2.7 and 2.4     | 31.4 and 30.8   | 5.4 and 5.2   |
| the definition of each of Webster's 62,391 entries | 363.6 and 354.5 | 230.2 and 221.1 | 107.3 and 104.9 | 57.4 and 56.8 |
| 100,000 EGW paragraphs                             | 672.7 and 654.0 | 369.2 and 348.5 | 162.4 and 147.8 | 60.0 and 59.1 |

## The whole store

Measured with Ergo at a866168bdf, and not again. `bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible --whole --runs=3`, 3 runs, not 20, since each reads about 2 GB:

| Work                             | Program                 | Time, ms: median and minimum | Peak memory, MB: median and minimum | Load |
| -------------------------------- | ----------------------- | ---------------------------- | ----------------------------------- | ---- |
| every paragraph of the EGW store | `bin/egw-text-original` | 19370.3 and 17334.5          | 250.9 and 246.8                     | 6.5  |
| every paragraph of the EGW store | `bin/egw-text`          | 12128.6 and 11574.1          | 73.8 and 71.1                       | 9.3  |

Here too the run began under 8, and the second row's load is partly the first row's work.

At the median of the whole store TypeScript reads 156,000 paragraphs a second and Ergo 249,000, 1.6 times as many, in 29% of the memory (3,018,806 paragraphs over the times above). Load is the 1-minute load average as each row's runs began.

## Size

| Binary                         | Bytes      |
| ------------------------------ | ---------- |
| `bin/egw-text-original`        | 89,457,122 |
| `bin/egw-text`, Ergo, Go route | 2,626,690  |

From `stat -f %z <binary>`. The native route does not build this driver (`cmd/egw-text/GAPS.md`).
