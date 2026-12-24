# Measured: the TypeScript manna against the Ergo one

Every package's own table (`ergo/<package>/MEASURE.md`, Summary) in one, by `bun scripts/ergo-gather.ts measurements`. Whoever joins units writes this file; a unit does not. Time is wall time and memory is peak resident memory, median and minimum.

| Package     | Work                                                                                                        | TypeScript: ms      | Ergo: ms          | TypeScript: MB    | Ergo: MB        |
| ----------- | ----------------------------------------------------------------------------------------------------------- | ------------------- | ----------------- | ----------------- | --------------- |
| `bible`     | `verse john 3:16`                                                                                           | 103.7 and 99.3      | 4.3 and 3.8       | 124.3 and 107.6   | 9.5 and 9.3     |
| `bible`     | `verse kingdom of heaven --limit 100`                                                                       | 107.8 and 102.6     | 5.2 and 4.7       | 124.1 and 110.8   | 11.2 and 11.1   |
| `bible`     | `concordance H157 --json`                                                                                   | 103.1 and 99.5      | 5.6 and 5.2       | 124.8 and 108.8   | 14.6 and 14.5   |
| `cmd/manna` | `--help`                                                                                                    | 99.8 and 96.6       | 3.2 and 3.0       | 121.7 and 101.7   | 7.1 and 6.9     |
| `cmd/manna` | `--completions zsh`                                                                                         | 98.7 and 92.8       | 100.5 and 97.1    | 120.1 and 108.3   | 120.4 and 103.0 |
| `egw`       | one paragraph                                                                                               | 29.6 and 28.7       | 2.7 and 2.4       | 31.4 and 30.8     | 5.4 and 5.2     |
| `egw`       | the definition of each of Webster's 62,391 entries                                                          | 363.6 and 354.5     | 230.2 and 221.1   | 107.3 and 104.9   | 57.4 and 56.8   |
| `egw`       | 100,000 EGW paragraphs                                                                                      | 672.7 and 654.0     | 369.2 and 348.5   | 162.4 and 147.8   | 60.0 and 59.1   |
| `embed`     | start and load the model, no query (N = 0)                                                                  | 1240                | 490               | 1949              | 618             |
| `embed`     | start, load and one query (N = 1)                                                                           | 980                 | 420               | 1949              | 617             |
| `embed`     | 101 queries in one process (N = 101)                                                                        | 1930                | 1210              | 1956              | 616             |
| `find`      | `find faith without works is dead`                                                                          | 1049.3 and 958.8    | 557.4 and 480.8   | 1992.1 and 1670.6 | 626.1 and 610.5 |
| `find`      | `find cleansing of the sanctuary`                                                                           | 2433.6 and 1616.0   | 587.6 and 526.1   | 1672.5 and 1656.8 | 628.9 and 621.3 |
| `find`      | `find the patience of the saints --json`                                                                    | 2541.4 and 1151.9   | 550.0 and 493.0   | 1665.2 and 1656.5 | 627.3 and 624.2 |
| `find`      | `ties Daniel 8:14`                                                                                          | 143.9 and 139.8     | 29.4 and 27.2     | 149.5 and 134.0   | 66.0 and 65.6   |
| `find`      | `ties Heb 8:1-2 --json`                                                                                     | 149.0 and 143.0     | 28.7 and 27.8     | 150.4 and 128.2   | 59.8 and 58.7   |
| `hymnal`    | `hymns get 118`                                                                                             | 101.4 and 98.1      | 5.9 and 5.3       | 124.1 and 110.5   | 11.1 and 10.8   |
| `hymnal`    | `hymns search amazing grace --json`                                                                         | 102.9 and 98.6      | 6.7 and 6.2       | 121.9 and 108.0   | 13.4 and 13.2   |
| `notes`     | `export --dry-run --split -f packages/cli/outputs/teachings/christian-education/daniel-1-true-education.md` | 114.1 and 112.1     | 12.8 and 12.1     | 145.2 and 136.4   | 28.2 and 27.7   |
| `notes`     | `notes export --file packages/cli/outputs/studies/understanding-prophecy/understanding-prophecy.md`         | 300.0 and 149.6     | 109.5 and 91.9    | 145.9 and 130.4   | 82.9 and 76.3   |
| `notes`     | `notes list --json`                                                                                         | 118.0 and 110.5     | 14.1 and 13.4     | 122.1 and 114.3   | 8.0 and 7.9     |
| `topics`    | `topics status --json`                                                                                      | 105.3 and 102.0     | 12.8 and 12.0     | 124.6 and 109.5   | 10.1 and 10.0   |
| `vectors`   | read the artifact and scan 1: compiled, against 1 task                                                      | 396.1 and 384.7     | 125.6 and 119.9   | 1029.6 and 1025.5 | 367.3 and 366.8 |
| `vectors`   | read the artifact and scan 1: compiled, against 4 tasks                                                     | 396.1 and 384.7     | 101.8 and 92.8    | 1029.6 and 1025.5 | 367.6 and 367.0 |
| `vectors`   | read the artifact and scan 1: Bun with the C library, against 1 task                                        | 370.1 and 337.6     | 125.6 and 119.9   | 1059.1 and 1047.5 | 367.3 and 366.8 |
| `vectors`   | read the artifact and scan 1: Bun with the C library, against 4 tasks                                       | 370.1 and 337.6     | 101.8 and 92.8    | 1059.1 and 1047.5 | 367.6 and 367.0 |
| `vectors`   | read the artifact and scan 200: compiled, against 1 task                                                    | 18973.2 and 17826.6 | 6159.1 and 6013.8 | 1035.1 and 1032.1 | 382.5 and 369.6 |
| `vectors`   | read the artifact and scan 200: compiled, against 4 tasks                                                   | 18973.2 and 17826.6 | 2180.4 and 2017.1 | 1035.1 and 1032.1 | 383.4 and 369.8 |
| `vectors`   | read the artifact and scan 200: Bun with the C library, against 1 task                                      | 1993.0 and 1811.3   | 6159.1 and 6013.8 | 1472.7 and 1450.2 | 382.5 and 369.6 |
| `vectors`   | read the artifact and scan 200: Bun with the C library, against 4 tasks                                     | 1993.0 and 1811.3   | 2180.4 and 2017.1 | 1472.7 and 1450.2 | 383.4 and 369.8 |
| `webster`   | `webster search divine favor --limit 100 --json`                                                            | 101.7 and 98.2      | 6.1 and 4.7       | 123.0 and 107.8   | 12.3 and 12.2   |
| `webster`   | `webster loveth`                                                                                            | 104.2 and 97.0      | 3.6 and 3.0       | 122.2 and 108.2   | 9.3 and 9.2     |
| `writings`  | `egw lookup PP 351.1`                                                                                       | 106.0 and 93.8      | 9.4 and 6.2       | 124.4 and 108.2   | 9.7 and 9.5     |
| `writings`  | `egw lookup PTUK February 4, 1897, page 70.2 --json`                                                        | 104.5 and 95.5      | 10.9 and 5.8      | 123.6 and 110.5   | 9.7 and 9.4     |
| `writings`  | `egw commentary john 3:16`                                                                                  | 144.2 and 126.8     | 26.3 and 23.1     | 165.9 and 151.8   | 48.2 and 47.9   |

- `bible`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 15.21 to 14.71: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=bible`.
- `cmd/manna`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 16.81 to 15.21: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=cmd/manna`.
- `egw`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.4 to 13.2: 20 runs after 1 that is not counted, by `bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible`.
- `embed`: Apple M4 Pro, Ergo at 869bd8f46a, load average 8, by hand (Commands below): median of 5 processes, no minimum kept. The same model files, in the page cache, the same onnxruntime (1.30.0), 4 threads each, find's geometry. A further query once warm, (N = 101 less N = 1) / 100, takes 9.5 ms against 7.9.
- `find`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 14.60 to 58.56: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=find`, with `data/onnxruntime` beside both binaries.
- `hymnal`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 14.71 to 13.46: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=hymnal`.
- `notes`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 12.04 to 15.02: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=notes`. `NOTES_HURRIED` makes the fake `osascript` answer without its wait of a tenth of a second for more input, for both programs. The second line writes a document of 730 KB as a note.
- `topics`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.42 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=topics`.
- `vectors`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 6.89 to 13.33: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure-vectors.ts`. The artifact is a clone of the installed one: 264,713,082 bytes, 961,253 rows of 256 signed bytes. Each run reads it and answers 1 or 200 queries, 10 rows each. "Compiled" is `bun build --compile --minify`, as manna ships. It scans with the plain loop: `vector-accel.ts` looks for its C library beside the source, which a compiled binary does not have. The C library (NEON, one thread, through `bun:ffi`) is therefore timed from the checkout.
- `webster`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.46 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=webster`.
- `writings`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 7.72 to 8.39: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=writings`.
