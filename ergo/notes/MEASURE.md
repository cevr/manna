# Measured: `notes`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 12.04 to 15.02: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=notes`.

| Work                                                                                                        | TypeScript: ms  | Ergo: ms       | TypeScript: MB  | Ergo: MB      |
| ----------------------------------------------------------------------------------------------------------- | --------------- | -------------- | --------------- | ------------- |
| `export --dry-run --split -f packages/cli/outputs/teachings/christian-education/daniel-1-true-education.md` | 114.1 and 112.1 | 12.8 and 12.1  | 145.2 and 136.4 | 28.2 and 27.7 |
| `notes export --file packages/cli/outputs/studies/understanding-prophecy/understanding-prophecy.md`         | 300.0 and 149.6 | 109.5 and 91.9 | 145.9 and 130.4 | 82.9 and 76.3 |
| `notes list --json`                                                                                         | 118.0 and 110.5 | 14.1 and 13.4  | 122.1 and 114.3 | 8.0 and 7.9   |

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
