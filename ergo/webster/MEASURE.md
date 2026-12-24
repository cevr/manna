# Measured: `webster`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 13.46 to 13.42: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=webster`.

| Work                                             | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ------------------------------------------------ | -------------- | ----------- | --------------- | ------------- |
| `webster search divine favor --limit 100 --json` | 101.7 and 98.2 | 6.1 and 4.7 | 123.0 and 107.8 | 12.3 and 12.2 |
| `webster loveth`                                 | 104.2 and 97.0 | 3.6 and 3.0 | 122.2 and 108.2 | 9.3 and 9.2   |

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case      | Seed 42    | Seed 7     |
| --------- | ---------- | ---------- |
| `webster` | 213 of 213 | 213 of 213 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
