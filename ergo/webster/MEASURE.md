# Measured: `webster`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.22 to 10.56: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=webster`.

| Work                                             | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ------------------------------------------------ | -------------- | ----------- | --------------- | ------------- |
| `webster search divine favor --limit 100 --json` | 93.8 and 92.6  | 4.1 and 3.8 | 121.8 and 107.0 | 13.9 and 13.8 |
| `webster loveth`                                 | 93.9 and 90.8  | 3.7 and 3.2 | 121.7 and 108.4 | 10.7 and 10.5 |

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case      | Seed 42    | Seed 7     |
| --------- | ---------- | ---------- |
| `webster` | 213 of 213 | 213 of 213 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
