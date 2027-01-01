# Measured: the whole program

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 20.81 to 19.46: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=cmd/manna`.

| Work                | TypeScript: ms | Ergo: ms    | TypeScript: MB  | Ergo: MB      |
| ------------------- | -------------- | ----------- | --------------- | ------------- |
| `--help`            | 94.5 and 91.4  | 3.8 and 3.6 | 117.0 and 106.9 | 9.9 and 9.8   |
| `--completions zsh` | 92.1 and 90.3  | 3.6 and 3.3 | 116.4 and 107.8 | 10.2 and 10.1 |

## Notes

| What               | TypeScript | Ergo       | Command                                     |
| ------------------ | ---------- | ---------- | ------------------------------------------- |
| Binary size, bytes | 94,542,818 | 17,798,962 | `stat -L -f %z bin/manna-ts bin/manna-ergo` |

SQLite's Go driver took the Ergo one from 1.8 to 7.3 MB.

## The native image

The native route refuses this program (`store/GAPS.md`). Before a command opened a store it built (c6d74658ab, Ergo at a866168bdf), as an image of 445,010 bytes. That image answered `--help` in 1.9 ms with 2.0 MB, against 2.8 ms and 7.0 MB on the Go route, medians of 20 runs.
