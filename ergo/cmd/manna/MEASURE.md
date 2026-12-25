# Measured: the whole program

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 8.70 to 9.36: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=cmd/manna`.

| Work                | TypeScript: ms | Ergo: ms       | TypeScript: MB  | Ergo: MB        |
| ------------------- | -------------- | -------------- | --------------- | --------------- |
| `--help`            | 92.9 and 90.6  | 3.3 and 3.0    | 121.7 and 107.4 | 8.1 and 8.0     |
| `--completions zsh` | 96.4 and 93.6  | 102.5 and 96.7 | 120.1 and 107.0 | 120.7 and 109.1 |

## Notes

`--completions zsh` is handed on: the process becomes the TypeScript binary, so its time and memory are that program's and the hand-off's.

| What               | TypeScript | Ergo      | Command                                     |
| ------------------ | ---------- | --------- | ------------------------------------------- |
| Binary size, bytes | 94,460,258 | 8,162,082 | `stat -L -f %z bin/manna-ts bin/manna-ergo` |

Until every command is ported, the TypeScript binary ships beside the Ergo one. SQLite's Go driver took the Ergo one from 1.8 to 7.3 MB.

## The native image

The native route refuses this program (`store/GAPS.md`). Before a command opened a store it built (c6d74658ab, Ergo at a866168bdf), as an image of 445,010 bytes. That image answered `--help` in 1.9 ms with 2.0 MB, against 2.8 ms and 7.0 MB on the Go route, medians of 20 runs.
