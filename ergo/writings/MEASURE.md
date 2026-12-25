# Measured: `egw lookup` and `egw commentary`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 10.56 to 10.64: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=writings`.

| Work                                                 | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ---------------------------------------------------- | --------------- | ------------- | --------------- | ------------- |
| `egw lookup PP 351.1`                                | 100.7 and 96.9  | 4.6 and 4.1   | 123.9 and 114.7 | 11.0 and 10.7 |
| `egw lookup PTUK February 4, 1897, page 70.2 --json` | 100.9 and 98.2  | 4.4 and 4.2   | 125.6 and 115.4 | 11.0 and 10.8 |
| `egw commentary john 3:16`                           | 133.5 and 125.3 | 27.5 and 24.4 | 168.6 and 152.2 | 49.4 and 49.2 |

## Notes

At the median Ergo answers in 1/5 to 1/23 of the time and 1/3 to 1/11 of the memory. `egw commentary` gains least.

The binary, by `stat -f %z` on `ergo build -o manna-ergo ./cmd/manna`: 8,162,082 bytes before these commands and 8,646,834 with them.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=egw-read --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer: 535 of 535 for seed 42 and for seed 7. The steps that `DIFFERENCES.md` names hold only the exit status and that stderr is not empty.
