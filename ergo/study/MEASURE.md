# Measured: `study verse`, `study strongs` and `check`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.01 to 11.22: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=study`.

| Work                                                                            | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ------------------------------------------------------------------------------- | --------------- | ------------- | --------------- | ------------- |
| `study verse dan 8:13`                                                          | 124.4 and 117.7 | 14.0 and 13.4 | 151.6 and 140.8 | 32.8 and 32.6 |
| `study strongs H8548`                                                           | 100.3 and 97.6  | 5.1 and 4.4   | 125.2 and 115.5 | 13.6 and 13.5 |
| `check packages/cli/outputs/teachings/righteousness-by-faith/romans-7-and-8.md` | 119.1 and 115.1 | 14.2 and 13.4 | 142.1 and 128.1 | 25.7 and 25.4 |

## Notes

Each cell is the median and the minimum. At the median Ergo answers in 1/8 to 1/20 of the time and 1/5 to 1/9 of the memory. The checked document holds 95 quotations, all verified.

The binary, by `stat -f %z` on `ergo build -o manna-ergo ./cmd/manna`: 10,558,498 bytes before these commands and 10,875,410 with them.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<study or check> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer: 391 of 391 of `study` and 152 of 152 of `check`, for seed 42 and for seed 7. `DIFFERENCES.md` names what is not compared.
