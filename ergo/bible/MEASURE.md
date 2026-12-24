# Measured: `verse` and `concordance`

Apple M4 Pro, macOS 27.0.1, load 28 from other work, the installed Bible store cloned into a scratch HOME. The Ergo toolchain is main a866168bdf. Each cell of the first table is of 20 warm runs, after 3 that are not counted.

`HOME=<scratch> bun scripts/ergo-measure-bible.ts` prints:

| Command                               | Binary         | Time, ms: median and minimum | Peak memory, MB: median and minimum |
| ------------------------------------- | -------------- | ---------------------------- | ----------------------------------- |
| `verse john 3:16`                     | TypeScript     | 95.6 and 94.1                | 123.9 and 109.0                     |
| `verse john 3:16`                     | Ergo, Go route | 3.4 and 3.2                  | 9.2 and 9.1                         |
| `verse kingdom of heaven --limit 100` | TypeScript     | 98.0 and 96.5                | 121.6 and 112.4                     |
| `verse kingdom of heaven --limit 100` | Ergo, Go route | 4.3 and 4.1                  | 10.9 and 10.8                       |
| `concordance H157 --json`             | TypeScript     | 99.4 and 95.3                | 124.4 and 112.5                     |
| `concordance H157 --json`             | Ergo, Go route | 5.2 and 4.7                  | 14.4 and 14.1                       |

At the median Ergo answers in 1/19 to 1/28 of the time and 1/9 to 1/13 of the memory. TypeScript's time hardly moves between commands: starting is most of it.

| What               | TypeScript | Ergo      | Command                                     |
| ------------------ | ---------- | --------- | ------------------------------------------- |
| Binary size, bytes | 94,460,258 | 7,286,514 | `stat -L -f %z bin/manna-ts bin/manna-ergo` |

Before this change the Ergo binary was 1.8 MB: SQLite's Go driver is most of the growth (GAPS.md, row 6). Until every command is ported, the TypeScript binary ships beside it.

## The native image

`ERGO_ROOT=<Ergo> scripts/ergo-build.sh native` refuses this program at a866168bdf, so no native image answers `verse` or `concordance` yet:

```
bible/sqlite/store.ergo:6:8: S104: unknown package "github.com/cevr/ergo/modules/sqlite/sqlite"
```

The native SQLite binding is no way round it: darwin refuses every C call (GAPS.md, row 6). The program without the two commands, c6d74658ab, does build. Its `--help` beside this program's, with `--native=<image>` added to the command above:

| Command  | Binary                  | Time, ms: median and minimum | Peak memory, MB: median and minimum |
| -------- | ----------------------- | ---------------------------- | ----------------------------------- |
| `--help` | Ergo, Go route          | 2.8 and 2.4                  | 7.0 and 6.8                         |
| `--help` | native, main a866168bdf | 1.9 and 1.7                  | 2.0 and 2.0                         |

That image is 445,010 bytes (`stat -f %z <image>`), against 1,846,994 for the Go-route binary of the same commit.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=<case> --seed=<seed> --binary=<binary>`, and the same with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case          | Seed 42    | Seed 7     |
| ------------- | ---------- | ---------- |
| `verse`       | 197 of 197 | 197 of 197 |
| `concordance` | 199 of 199 | 199 of 199 |

Of these, the missing and broken store steps (2 in `verse`, 4 in `concordance`) hold only the exit status and that stderr is not empty (`parity/declared-differences.md`).
