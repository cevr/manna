# Measured: `topics status`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.42 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=topics`.

| Work                   | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ---------------------- | --------------- | ------------- | --------------- | ------------- |
| `topics status --json` | 105.3 and 102.0 | 12.8 and 12.0 | 124.6 and 109.5 | 10.1 and 10.0 |

## Notes

It is asked offline, through a proxy that nothing listens on. Most of its time is curl, whose memory is not in the table.

## Why `topics status` runs curl

With Go's `net/http` linked in, the binary was 11,372,178 bytes and loaded macOS's CoreFoundation and Security at every start (`otool -L`), so commands that never use the network paid too. Medians of 30 runs, the binaries by turns, at load 8 to 9, Ergo at a866168bdf:

| Command                   | Before these commands | With `net/http` | With curl       |
| ------------------------- | --------------------- | --------------- | --------------- |
| `--help`                  | 2.9 ms, 6.9 MB        | 5.8 ms, 12.2 MB | 3.0 ms, 7.2 MB  |
| `verse john 3:16`         | 3.6 ms, 9.2 MB        | 6.8 ms, 14.7 MB | 3.8 ms, 9.6 MB  |
| `concordance H157 --json` | 5.1 ms, 14.3 MB       | 8.3 ms, 19.8 MB | 5.2 ms, 14.7 MB |

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case     | Seed 42    | Seed 7     |
| -------- | ---------- | ---------- |
| `topics` | 138 of 138 | 138 of 138 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`). `topics update` is not ported: Ergo refuses its bad arguments and hands the rest on.
