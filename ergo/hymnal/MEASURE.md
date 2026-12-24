# Measured: `hymns`, `webster` and `topics status`

Apple M4 Pro. The 1-minute load was 7.8 at the start and 11.8 at the end, from other work. The installed stores were cloned into a scratch HOME. The Ergo toolchain is main a866168bdf. Each cell of the first table is of 20 warm runs, after 3 that are not counted.

`HOME=<scratch> HTTPS_PROXY=http://127.0.0.1:9 bun scripts/ergo-measure-bible.ts --domain=hymnal` prints:

| Command                                          | Binary         | Time, ms: median and minimum | Peak memory, MB: median and minimum |
| ------------------------------------------------ | -------------- | ---------------------------- | ----------------------------------- |
| `hymns get 118`                                  | TypeScript     | 96.8 and 92.0                | 124.0 and 109.6                     |
| `hymns get 118`                                  | Ergo, Go route | 5.6 and 5.3                  | 11.0 and 10.7                       |
| `hymns search amazing grace --json`              | TypeScript     | 101.3 and 94.6               | 124.7 and 113.4                     |
| `hymns search amazing grace --json`              | Ergo, Go route | 6.1 and 5.8                  | 13.2 and 13.0                       |
| `webster search divine favor --limit 100 --json` | TypeScript     | 112.5 and 96.5               | 122.9 and 108.3                     |
| `webster search divine favor --limit 100 --json` | Ergo, Go route | 5.0 and 3.9                  | 12.4 and 12.2                       |
| `webster loveth`                                 | TypeScript     | 101.4 and 96.9               | 120.5 and 112.5                     |
| `webster loveth`                                 | Ergo, Go route | 3.7 and 3.1                  | 9.3 and 9.0                         |
| `topics status --json`                           | TypeScript     | 104.9 and 100.4              | 123.5 and 108.2                     |
| `topics status --json`                           | Ergo, Go route | 12.7 and 11.8                | 10.1 and 10.0                       |

At the median Ergo answers `hymns` and `webster` in 1/16 to 1/28 of the time and 1/9 to 1/13 of the memory. `topics status` takes 1/8 of the time: it was asked offline, through a proxy that nothing listens on, and most of it is curl, whose memory is not in the table.

| What               | TypeScript | Ergo      | Command                                     |
| ------------------ | ---------- | --------- | ------------------------------------------- |
| Binary size, bytes | 94,460,258 | 8,128,866 | `stat -L -f %z bin/manna-ts bin/manna-ergo` |

Before these commands the Ergo binary was 7,286,514 bytes.

## Why `topics status` runs curl

With Go's `net/http` linked in, the binary was 11,372,178 bytes and loaded macOS's CoreFoundation and Security at every start (`otool -L`), so commands that never use the network paid too. Medians of 30 runs, the binaries by turns, at load 8 to 9:

| Command                   | Before these commands | With `net/http` | With curl       |
| ------------------------- | --------------------- | --------------- | --------------- |
| `--help`                  | 2.9 ms, 6.9 MB        | 5.8 ms, 12.2 MB | 3.0 ms, 7.2 MB  |
| `verse john 3:16`         | 3.6 ms, 9.2 MB        | 6.8 ms, 14.7 MB | 3.8 ms, 9.6 MB  |
| `concordance H157 --json` | 5.1 ms, 14.3 MB       | 8.3 ms, 19.8 MB | 5.2 ms, 14.7 MB |

## The native image

None yet: `ergo-self` does not find the SQLite module (GAPS.md, row 2).

## Agreement

`bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>`, with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case      | Seed 42    | Seed 7     |
| --------- | ---------- | ---------- |
| `hymns`   | 374 of 374 | 374 of 374 |
| `webster` | 213 of 213 | 213 of 213 |
| `topics`  | 138 of 138 | 138 of 138 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`parity/declared-differences.md`). `topics update` is not ported: Ergo refuses its bad arguments and hands the rest on.
