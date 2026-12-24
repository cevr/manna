# Measured: EGW and Webster HTML

Apple M4 Pro, macOS 27.0.1, both stores cloned into a scratch folder, Ergo main a866168bdf on the Go route. `bin/egw-text` is the Ergo readers behind a driver, `bin/egw-text-original` the TypeScript readers behind its twin, compiled with `bun build --compile --minify`. Both read questions from stdin and write answers to stdout, so the times include JSON in and out.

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

## Time and memory

`bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible`, 20 warm runs after 1 that is not counted. The load never fell below 8 in the 20 minutes the run waited for it, so the times are of a busy machine.

| Work                                               | Program                 | Time, ms: median and minimum | Peak memory, MB: median and minimum | Load |
| -------------------------------------------------- | ----------------------- | ---------------------------- | ----------------------------------- | ---- |
| one paragraph                                      | `bin/egw-text-original` | 39.3 and 29.5                | 31.5 and 29.7                       | 14.8 |
| one paragraph                                      | `bin/egw-text`          | 4.1 and 2.8                  | 5.5 and 5.3                         | 14.8 |
| the definition of each of Webster's 62,391 entries | `bin/egw-text-original` | 474.2 and 403.0              | 111.7 and 105.6                     | 14.8 |
| the definition of each of Webster's 62,391 entries | `bin/egw-text`          | 270.0 and 251.8              | 58.6 and 57.5                       | 15.4 |
| 100,000 EGW paragraphs                             | `bin/egw-text-original` | 834.1 and 760.6              | 170.9 and 144.7                     | 14.9 |
| 100,000 EGW paragraphs                             | `bin/egw-text`          | 425.8 and 356.5              | 61.3 and 60.1                       | 16.1 |

`bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible --whole --runs=3`, 3 runs, not 20, since each reads about 2 GB:

| Work                             | Program                 | Time, ms: median and minimum | Peak memory, MB: median and minimum | Load |
| -------------------------------- | ----------------------- | ---------------------------- | ----------------------------------- | ---- |
| every paragraph of the EGW store | `bin/egw-text-original` | 24877.1 and 23357.6          | 282.3 and 273.1                     | 18.9 |
| every paragraph of the EGW store | `bin/egw-text`          | 12570.4 and 12270.7          | 72.8 and 72.5                       | 17.4 |

At the median of the whole store TypeScript reads 121,000 paragraphs a second and Ergo 240,000, in about a quarter of the memory (3,018,806 paragraphs over the times above). Load is the 1-minute load average as each row's runs began.

## Size

| Binary                         | Bytes      |
| ------------------------------ | ---------- |
| `bin/egw-text-original`        | 89,457,122 |
| `bin/egw-text`, Ergo, Go route | 2,610,178  |

From `stat -f %z <binary>`. The native route does not build this driver (GAPS.md, row 13).
