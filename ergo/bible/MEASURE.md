# Measured: `verse` and `concordance`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 9.28 to 8.70: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=bible`.

| Work                                  | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ------------------------------------- | -------------- | ----------- | --------------- | ------------- |
| `verse john 3:16`                     | 95.7 and 94.2  | 3.8 and 3.5 | 123.5 and 106.4 | 10.9 and 10.8 |
| `verse kingdom of heaven --limit 100` | 98.0 and 94.8  | 4.3 and 4.0 | 123.3 and 110.4 | 12.7 and 12.7 |
| `concordance H157 --json`             | 96.6 and 94.2  | 5.3 and 4.8 | 123.1 and 109.6 | 16.0 and 15.8 |

## Notes

At the median Ergo answers in 1/18 to 1/25 of the time and 1/8 to 1/11 of the memory. TypeScript's time hardly moves between commands: starting is most of it.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case          | Seed 42    | Seed 7     |
| ------------- | ---------- | ---------- |
| `verse`       | 197 of 197 | 197 of 197 |
| `concordance` | 199 of 199 | 199 of 199 |

Of these, the missing and broken store steps (2 in `verse`, 4 in `concordance`) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
