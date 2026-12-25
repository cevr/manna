# Measured: the TypeScript manna against the Ergo one

Every package's own table (`ergo/<package>/MEASURE.md`, Summary) in one, by `bun scripts/ergo-gather.ts measurements`. Whoever joins units writes this file; a unit does not. Time is wall time and memory is peak resident memory, median and minimum.

| Package     | Work                                                                                                        | TypeScript: ms      | Ergo: ms          | TypeScript: MB    | Ergo: MB        |
| ----------- | ----------------------------------------------------------------------------------------------------------- | ------------------- | ----------------- | ----------------- | --------------- |
| `bible`     | `verse john 3:16`                                                                                           | 95.7 and 94.2       | 3.8 and 3.5       | 123.5 and 106.4   | 10.9 and 10.8   |
| `bible`     | `verse kingdom of heaven --limit 100`                                                                       | 98.0 and 94.8       | 4.3 and 4.0       | 123.3 and 110.4   | 12.7 and 12.7   |
| `bible`     | `concordance H157 --json`                                                                                   | 96.6 and 94.2       | 5.3 and 4.8       | 123.1 and 109.6   | 16.0 and 15.8   |
| `cmd/manna` | `--help`                                                                                                    | 92.9 and 90.6       | 3.3 and 3.0       | 121.7 and 107.4   | 8.1 and 8.0     |
| `cmd/manna` | `--completions zsh`                                                                                         | 96.4 and 93.6       | 102.5 and 96.7    | 120.1 and 107.0   | 120.7 and 109.1 |
| `egw`       | one paragraph                                                                                               | 29.6 and 28.7       | 2.7 and 2.4       | 31.4 and 30.8     | 5.4 and 5.2     |
| `egw`       | the definition of each of Webster's 62,391 entries                                                          | 363.6 and 354.5     | 230.2 and 221.1   | 107.3 and 104.9   | 57.4 and 56.8   |
| `egw`       | 100,000 EGW paragraphs                                                                                      | 672.7 and 654.0     | 369.2 and 348.5   | 162.4 and 147.8   | 60.0 and 59.1   |
| `embed`     | start and load the model, no query (N = 0)                                                                  | 1240                | 490               | 1949              | 618             |
| `embed`     | start, load and one query (N = 1)                                                                           | 980                 | 420               | 1949              | 617             |
| `embed`     | 101 queries in one process (N = 101)                                                                        | 1930                | 1210              | 1956              | 616             |
| `find`      | `find faith without works is dead`                                                                          | 1090.4 and 1041.1   | 462.0 and 434.4   | 1981.9 and 1668.7 | 628.4 and 623.9 |
| `find`      | `find cleansing of the sanctuary`                                                                           | 1019.5 and 895.5    | 433.6 and 419.0   | 1983.6 and 1663.6 | 629.1 and 625.8 |
| `find`      | `find the patience of the saints --json`                                                                    | 1092.7 and 1027.8   | 432.3 and 416.9   | 1722.6 and 1669.8 | 628.5 and 626.4 |
| `find`      | `ties Daniel 8:14`                                                                                          | 126.6 and 122.0     | 27.3 and 25.3     | 150.4 and 140.0   | 67.2 and 66.9   |
| `find`      | `ties Heb 8:1-2 --json`                                                                                     | 136.2 and 129.9     | 32.2 and 30.1     | 151.2 and 139.4   | 67.4 and 66.8   |
| `hymnal`    | `hymns get 118`                                                                                             | 120.0 and 97.9      | 7.9 and 6.1       | 124.6 and 112.4   | 12.3 and 12.1   |
| `hymnal`    | `hymns search amazing grace --json`                                                                         | 118.1 and 101.6     | 7.2 and 6.2       | 124.8 and 110.8   | 14.6 and 14.5   |
| `notes`     | `export --dry-run --split -f packages/cli/outputs/teachings/christian-education/daniel-1-true-education.md` | 130.4 and 120.0     | 14.9 and 14.5     | 148.7 and 136.3   | 30.6 and 30.0   |
| `notes`     | `notes export --file packages/cli/outputs/studies/understanding-prophecy/understanding-prophecy.md`         | 156.3 and 148.3     | 102.1 and 92.9    | 142.8 and 134.3   | 89.4 and 82.1   |
| `notes`     | `notes list --json`                                                                                         | 109.8 and 104.1     | 14.4 and 12.2     | 125.5 and 113.1   | 9.7 and 9.5     |
| `study`     | `study verse dan 8:13`                                                                                      | 124.4 and 117.7     | 14.0 and 13.4     | 151.6 and 140.8   | 32.8 and 32.6   |
| `study`     | `study strongs H8548`                                                                                       | 100.3 and 97.6      | 5.1 and 4.4       | 125.2 and 115.5   | 13.6 and 13.5   |
| `study`     | `check packages/cli/outputs/teachings/righteousness-by-faith/romans-7-and-8.md`                             | 119.1 and 115.1     | 14.2 and 13.4     | 142.1 and 128.1   | 25.7 and 25.4   |
| `topics`    | `topics status --json`                                                                                      | 100.6 and 95.4      | 11.8 and 10.9     | 124.6 and 121.8   | 11.6 and 11.5   |
| `vectors`   | read the artifact and scan 1: compiled, against 1 task                                                      | 396.1 and 384.7     | 125.6 and 119.9   | 1029.6 and 1025.5 | 367.3 and 366.8 |
| `vectors`   | read the artifact and scan 1: compiled, against 4 tasks                                                     | 396.1 and 384.7     | 101.8 and 92.8    | 1029.6 and 1025.5 | 367.6 and 367.0 |
| `vectors`   | read the artifact and scan 1: Bun with the C library, against 1 task                                        | 370.1 and 337.6     | 125.6 and 119.9   | 1059.1 and 1047.5 | 367.3 and 366.8 |
| `vectors`   | read the artifact and scan 1: Bun with the C library, against 4 tasks                                       | 370.1 and 337.6     | 101.8 and 92.8    | 1059.1 and 1047.5 | 367.6 and 367.0 |
| `vectors`   | read the artifact and scan 200: compiled, against 1 task                                                    | 18973.2 and 17826.6 | 6159.1 and 6013.8 | 1035.1 and 1032.1 | 382.5 and 369.6 |
| `vectors`   | read the artifact and scan 200: compiled, against 4 tasks                                                   | 18973.2 and 17826.6 | 2180.4 and 2017.1 | 1035.1 and 1032.1 | 383.4 and 369.8 |
| `vectors`   | read the artifact and scan 200: Bun with the C library, against 1 task                                      | 1993.0 and 1811.3   | 6159.1 and 6013.8 | 1472.7 and 1450.2 | 382.5 and 369.6 |
| `vectors`   | read the artifact and scan 200: Bun with the C library, against 4 tasks                                     | 1993.0 and 1811.3   | 2180.4 and 2017.1 | 1472.7 and 1450.2 | 383.4 and 369.8 |
| `webster`   | `webster search divine favor --limit 100 --json`                                                            | 93.8 and 92.6       | 4.1 and 3.8       | 121.8 and 107.0   | 13.9 and 13.8   |
| `webster`   | `webster loveth`                                                                                            | 93.9 and 90.8       | 3.7 and 3.2       | 121.7 and 108.4   | 10.7 and 10.5   |
| `writings`  | `egw lookup PP 351.1`                                                                                       | 100.7 and 96.9      | 4.6 and 4.1       | 123.9 and 114.7   | 11.0 and 10.7   |
| `writings`  | `egw lookup PTUK February 4, 1897, page 70.2 --json`                                                        | 100.9 and 98.2      | 4.4 and 4.2       | 125.6 and 115.4   | 11.0 and 10.8   |
| `writings`  | `egw commentary john 3:16`                                                                                  | 133.5 and 125.3     | 27.5 and 24.4     | 168.6 and 152.2   | 49.4 and 49.2   |

- `bible`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 9.28 to 8.70: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=bible`.
- `cmd/manna`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 8.70 to 9.36: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=cmd/manna`.
- `egw`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.4 to 13.2: 20 runs after 1 that is not counted, by `bun scripts/ergo-measure-egw.ts --stores=<scratch>/.bible`.
- `embed`: Apple M4 Pro, Ergo at 869bd8f46a, load average 8, by hand (Commands below): median of 5 processes, no minimum kept. The same model files, in the page cache, the same onnxruntime (1.30.0), 4 threads each, find's geometry. A further query once warm, (N = 101 less N = 1) / 100, takes 9.5 ms against 7.9.
- `find`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 10.64 to 11.30: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=find`, with `data/onnxruntime` beside both binaries.
- `hymnal`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 9.36 to 10.61: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=hymnal`.
- `notes`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 10.61 to 11.01: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=notes`. `NOTES_HURRIED` makes the fake `osascript` answer without its wait of a tenth of a second for more input, for both programs. The second line writes a document of 730 KB as a note.
- `study`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.01 to 11.22: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=study`.
- `topics`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.22 to 11.22: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=topics`.
- `vectors`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 6.89 to 13.33: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure-vectors.ts`. The artifact is a clone of the installed one: 264,713,082 bytes, 961,253 rows of 256 signed bytes. Each run reads it and answers 1 or 200 queries, 10 rows each. "Compiled" is `bun build --compile --minify`, as manna ships. It scans with the plain loop: `vector-accel.ts` looks for its C library beside the source, which a compiled binary does not have. The C library (NEON, one thread, through `bun:ffi`) is therefore timed from the checkout.
- `webster`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.22 to 10.56: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=webster`.
- `writings`: Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 10.56 to 10.64: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=writings`.
