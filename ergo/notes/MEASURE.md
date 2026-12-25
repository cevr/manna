# Measured: `notes`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 10.61 to 11.01: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=notes`.

| Work                                                                                                        | TypeScript: ms  | Ergo: ms       | TypeScript: MB  | Ergo: MB      |
| ----------------------------------------------------------------------------------------------------------- | --------------- | -------------- | --------------- | ------------- |
| `export --dry-run --split -f packages/cli/outputs/teachings/christian-education/daniel-1-true-education.md` | 130.4 and 120.0 | 14.9 and 14.5  | 148.7 and 136.3 | 30.6 and 30.0 |
| `notes export --file packages/cli/outputs/studies/understanding-prophecy/understanding-prophecy.md`         | 156.3 and 148.3 | 102.1 and 92.9 | 142.8 and 134.3 | 89.4 and 82.1 |
| `notes list --json`                                                                                         | 109.8 and 104.1 | 14.4 and 12.2  | 125.5 and 113.1 | 9.7 and 9.5   |

`NOTES_HURRIED` makes the fake `osascript` answer without its wait of a tenth of a second for more input, for both programs. The second line writes a document of 730 KB as a note.

## Size

`bin/manna-ergo`: 8,646,834 bytes before these commands, 9,667,026 with them.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case       | Seed 42    | Seed 7     |
| ---------- | ---------- | ---------- |
| `notes`    | 192 of 192 | 192 of 192 |
| `studies`  | 220 of 220 | 220 of 220 |
| `readings` | 220 of 220 | 220 of 220 |
| `messages` | 276 of 276 | 276 of 276 |
| `export`   | 143 of 143 | 143 of 143 |

Steps marked `usage` hold only the exit status and that stderr is not empty; steps marked `fails` hold the status and all that was printed before the failure's words (`DIFFERENCES.md`).
