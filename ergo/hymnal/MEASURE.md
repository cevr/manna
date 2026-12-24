# Measured: `hymns`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 14.71 to 13.46: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=hymnal`.

| Work                                | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ----------------------------------- | -------------- | ----------- | --------------- | ------------- |
| `hymns get 118`                     | 101.4 and 98.1 | 5.9 and 5.3 | 124.1 and 110.5 | 11.1 and 10.8 |
| `hymns search amazing grace --json` | 102.9 and 98.6 | 6.7 and 6.2 | 121.9 and 108.0 | 13.4 and 13.2 |

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case    | Seed 42    | Seed 7     |
| ------- | ---------- | ---------- |
| `hymns` | 374 of 374 | 374 of 374 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
