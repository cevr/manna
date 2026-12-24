# Measured: `verse` and `concordance`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 15.21 to 14.71: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=bible`.

| Work                                  | TypeScript: ms  | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ------------------------------------- | --------------- | ----------- | --------------- | ------------- |
| `verse john 3:16`                     | 103.7 and 99.3  | 4.3 and 3.8 | 124.3 and 107.6 | 9.5 and 9.3   |
| `verse kingdom of heaven --limit 100` | 107.8 and 102.6 | 5.2 and 4.7 | 124.1 and 110.8 | 11.2 and 11.1 |
| `concordance H157 --json`             | 103.1 and 99.5  | 5.6 and 5.2 | 124.8 and 108.8 | 14.6 and 14.5 |

## Notes

At the median Ergo answers in 1/18 to 1/24 of the time and 1/9 to 1/13 of the memory. TypeScript's time hardly moves between commands: starting is most of it.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case          | Seed 42    | Seed 7     |
| ------------- | ---------- | ---------- |
| `verse`       | 197 of 197 | 197 of 197 |
| `concordance` | 199 of 199 | 199 of 199 |

Of these, the missing and broken store steps (2 in `verse`, 4 in `concordance`) hold only the exit status and that stderr is not empty (`DIFFERENCES.md`).
