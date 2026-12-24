# Measured: `verse` and `concordance`

Apple M4 Pro, macOS 27.0.1, load 13 from other work, the installed Bible store cloned into a scratch HOME. The Ergo binary is the Go-route one, by the toolchain at 869bd8f46a. Each cell of the first table is of 20 warm runs, after 3 that are not counted.

`HOME=<scratch> bun scripts/ergo-measure-bible.ts` prints:

| Command                               | Binary     | Time, ms: median and minimum | Peak memory, MB: median and minimum |
| ------------------------------------- | ---------- | ---------------------------- | ----------------------------------- |
| `verse john 3:16`                     | TypeScript | 95.7 and 94.1                | 124.1 and 107.5                     |
| `verse john 3:16`                     | Ergo       | 3.3 and 3.0                  | 9.3 and 9.2                         |
| `verse kingdom of heaven --limit 100` | TypeScript | 95.9 and 94.3                | 124.3 and 107.7                     |
| `verse kingdom of heaven --limit 100` | Ergo       | 3.9 and 3.6                  | 10.9 and 10.8                       |
| `concordance H157 --json`             | TypeScript | 97.2 and 94.0                | 123.9 and 111.8                     |
| `concordance H157 --json`             | Ergo       | 5.0 and 4.4                  | 14.4 and 14.2                       |

At the median Ergo answers in 1/19 to 1/29 of the time and 1/9 to 1/13 of the memory. TypeScript's time hardly moves between commands: starting is most of it.

| What               | TypeScript | Ergo      | Command                                     |
| ------------------ | ---------- | --------- | ------------------------------------------- |
| Binary size, bytes | 94,460,258 | 7,286,514 | `stat -L -f %z bin/manna-ts bin/manna-ergo` |

Before this change the Ergo binary was 1.8 MB: SQLite's Go driver is most of the growth (GAPS.md, row 6). Until every command is ported, the TypeScript binary ships beside it.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>`, and the same with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case          | Seed 42    | Seed 7     |
| ------------- | ---------- | ---------- |
| `verse`       | 197 of 197 | 197 of 197 |
| `concordance` | 199 of 199 | 199 of 199 |

Of these, the missing and broken store steps (2 in `verse`, 4 in `concordance`) hold only the exit status and that stderr is not empty (`parity/declared-differences.md`).
