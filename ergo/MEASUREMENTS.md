# Measured: the TypeScript manna against the Ergo one

Every package's own table (`ergo/<package>/MEASURE.md`, Summary) in one, by `bun scripts/ergo-gather.ts measurements`. Whoever joins units writes this file; a unit does not. Time is wall time and memory is peak resident memory, median and minimum.

| Package     | Work                                               | TypeScript: ms  | Ergo: ms        | TypeScript: MB  | Ergo: MB        |
| ----------- | -------------------------------------------------- | --------------- | --------------- | --------------- | --------------- |
| `bible`     | `verse john 3:16`                                  | 103.7 and 99.3  | 4.3 and 3.8     | 124.3 and 107.6 | 9.5 and 9.3     |
| `bible`     | `verse kingdom of heaven --limit 100`              | 107.8 and 102.6 | 5.2 and 4.7     | 124.1 and 110.8 | 11.2 and 11.1   |
| `bible`     | `concordance H157 --json`                          | 103.1 and 99.5  | 5.6 and 5.2     | 124.8 and 108.8 | 14.6 and 14.5   |
| `cmd/manna` | `--help`                                           | 99.8 and 96.6   | 3.2 and 3.0     | 121.7 and 101.7 | 7.1 and 6.9     |
| `cmd/manna` | `--completions zsh`                                | 98.7 and 92.8   | 100.5 and 97.1  | 120.1 and 108.3 | 120.4 and 103.0 |
| `egw`       | one paragraph                                      | 29.6 and 28.7   | 2.7 and 2.4     | 31.4 and 30.8   | 5.4 and 5.2     |
| `egw`       | the definition of each of Webster's 62,391 entries | 363.6 and 354.5 | 230.2 and 221.1 | 107.3 and 104.9 | 57.4 and 56.8   |
| `egw`       | 100,000 EGW paragraphs                             | 672.7 and 654.0 | 369.2 and 348.5 | 162.4 and 147.8 | 60.0 and 59.1   |
| `hymnal`    | `hymns get 118`                                    | 101.4 and 98.1  | 5.9 and 5.3     | 124.1 and 110.5 | 11.1 and 10.8   |
| `hymnal`    | `hymns search amazing grace --json`                | 102.9 and 98.6  | 6.7 and 6.2     | 121.9 and 108.0 | 13.4 and 13.2   |
| `topics`    | `topics status --json`                             | 105.3 and 102.0 | 12.8 and 12.0   | 124.6 and 109.5 | 10.1 and 10.0   |
| `webster`   | `webster search divine favor --limit 100 --json`   | 101.7 and 98.2  | 6.1 and 4.7     | 123.0 and 107.8 | 12.3 and 12.2   |
| `webster`   | `webster loveth`                                   | 104.2 and 97.0  | 3.6 and 3.0     | 122.2 and 108.2 | 9.3 and 9.2     |

- `bible`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 15.21 to 14.71: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=bible`.
- `cmd/manna`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 16.81 to 15.21: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=cmd/manna`.
- `egw`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.4 to 13.2: 20 runs after 1 that is not counted, by `bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible`.
- `hymnal`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 14.71 to 13.46: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=hymnal`.
- `topics`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.42 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=topics`.
- `webster`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.46 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=webster`.
