# Measured: `hymns`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 9.36 to 10.61: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=hymnal`.

| Work                                | TypeScript: ms  | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ----------------------------------- | --------------- | ----------- | --------------- | ------------- |
| `hymns get 118`                     | 120.0 and 97.9  | 7.9 and 6.1 | 124.6 and 112.4 | 12.3 and 12.1 |
| `hymns search amazing grace --json` | 118.1 and 101.6 | 7.2 and 6.2 | 124.8 and 110.8 | 14.6 and 14.5 |

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case    | Seed 42    | Seed 7     |
| ------- | ---------- | ---------- |
| `hymns` | 374 of 374 | 374 of 374 |

Steps marked `usage` (help, a refused argument, a missing or broken store) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
