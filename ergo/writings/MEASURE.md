# Measured: `egw lookup` and `egw commentary`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 7.72 to 8.39: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=writings`.

| Work                                                 | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ---------------------------------------------------- | --------------- | ------------- | --------------- | ------------- |
| `egw lookup PP 351.1`                                | 106.0 and 93.8  | 9.4 and 6.2   | 124.4 and 108.2 | 9.7 and 9.5   |
| `egw lookup PTUK February 4, 1897, page 70.2 --json` | 104.5 and 95.5  | 10.9 and 5.8  | 123.6 and 110.5 | 9.7 and 9.4   |
| `egw commentary john 3:16`                           | 144.2 and 126.8 | 26.3 and 23.1 | 165.9 and 151.8 | 48.2 and 47.9 |

## Notes

At the median Ergo answers in 1/5 to 1/11 of the time and 1/3 to 1/13 of the memory. `egw commentary` gains least: it reads far more of the store than a lookup does.

The binary, by `stat -f %z` on `ergo build -o manna-ergo ./cmd/manna`: 8,162,082 bytes before these commands and 8,646,834 with them.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=egw-read --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer: 535 of 535 for seed 42 and for seed 7. The steps that `DIFFERENCES.md` names hold only the exit status and that stderr is not empty.
