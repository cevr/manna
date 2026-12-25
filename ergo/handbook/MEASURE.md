# Measured: `handbook`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.80 to 11.80: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=handbook`.

| Work                                                                                                                        | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| --------------------------------------------------------------------------------------------------------------------------- | -------------- | ----------- | --------------- | ------------- |
| `handbook save packages/cli/outputs/studies/laws-of-health --manifest ergo/handbook/testdata/laws-of-health.json --dry-run` | 109.2 and 96.7 | 6.3 and 5.9 | 116.5 and 109.1 | 10.3 and 10.2 |

Median, then minimum. The 1-minute load was not under 8 in 10 minutes of waiting, so the numbers are from a busy machine.

## Size of the binary

Both built by `sh scripts/ergo-build.sh`'s own `ergo build` line: 10,912,290 bytes before `sabbath-school` and `handbook` were in it, 11,749,602 with both, 12,181,890 since `sabbath-school` decodes with std's `zlib`.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=handbook --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case       | Seed 42    | Seed 7     |
| ---------- | ---------- | ---------- |
| `handbook` | 204 of 204 | 204 of 204 |

Steps marked `usage` or `fails` hold only the exit status and what is said before the failure (`DIFFERENCES.md`).
