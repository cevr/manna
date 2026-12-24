# Measured: the TypeScript manna against the Ergo one

Written by `ERGO_ROOT=<an Ergo checkout> bun scripts/ergo-measure.ts`; run it again to renew it. Both programs are of commit 11c2015172a30633a3f836769107d11ebebcfeb5, on one machine (Apple M4 Pro, 12 cores, macOS 27.0.1, load { 19.51 54.16 49.15 }), with the same scratch HOME and stores. The Ergo toolchain is at 869bd8f46a2ca4479456892e75e2c8054e63e886. The Ergo binary is the Go-route one.

Until every command is ported, the Ergo binary ships with the TypeScript one beside it, so an installation holds both sizes. A handed-on command is the TypeScript binary once the Ergo one has replaced itself with it, so its memory and time are the TypeScript ones plus the hand-off. Only `manna` and `manna --help` are answered by Ergo so far.

| What                                                                                           | TypeScript      | Ergo            | Command                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------- | --------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Binary size, bytes                                                                             | 94,460,258      | 1,846,994       | `stat -L -f %z <binary>`                                                                                                                                                         |
| `--help`, answered by Ergo: peak resident memory, bytes, median of 5                           | 122,388,480     | 4,734,976       | `/usr/bin/time -l <binary> --help`                                                                                                                                               |
| `--help`, answered by Ergo: wall time, ms, median and minimum of 25 warm runs                  | 130.9 and 102.7 | 2.6 and 2.4     | `manna --help`, timed by `bun scripts/ergo-measure.ts`                                                                                                                           |
| `webster grace`, handed on: peak resident memory, bytes, median of 5                           | 118,931,456     | 118,571,008     | `/usr/bin/time -l <binary> webster grace`                                                                                                                                        |
| `webster grace`, handed on: wall time, ms, median and minimum of 25 warm runs                  | 122.0 and 110.4 | 111.0 and 105.6 | `manna webster grace`, timed by `bun scripts/ergo-measure.ts`                                                                                                                    |
| `verse` search, handed on (the workload): peak resident memory, bytes, median of 5             | 124,469,248     | 120,324,096     | `/usr/bin/time -l <binary> verse 'kingdom of heaven' --limit 100`                                                                                                                |
| `verse` search, handed on (the workload): wall time, ms, median and minimum of 25 warm runs    | 111.4 and 106.3 | 115.0 and 109.0 | `manna verse 'kingdom of heaven' --limit 100`, timed by `bun scripts/ergo-measure.ts`                                                                                            |
| native, toolchain 698f2c4391 (fix not yet on main): size, bytes                                |                 | 465,554         | `stat -f %z <binary>`                                                                                                                                                            |
| native, toolchain 698f2c4391 (fix not yet on main): `--help` peak resident memory, bytes       |                 | 2,031,616       | `/usr/bin/time -l <binary> --help`                                                                                                                                               |
| native, toolchain 698f2c4391 (fix not yet on main): `--help` wall time, ms, median and minimum |                 | 2.3 and 2.0     | `manna --help`, timed by `bun scripts/ergo-measure.ts`                                                                                                                           |
| Source lines without tests: the CLI in TypeScript; all Ergo so far                             | 9,354           | 1,004           | `git ls-files 'packages/cli/src/*.ts' \| grep -v '\.test\.ts$' \| xargs cat \| wc -l`; `git ls-files 'ergo/*.ergo' \| grep -v -e _test.ergo -e ergo.bind/ \| xargs cat \| wc -l` |
| Dependencies: declared by the CLI; linked into the binary                                      | 8               | 0               | `sed -n '/"dependencies"/,/}/p' packages/cli/package.json \| grep -c '": "'`; `go version -m bin/manna-ergo \| grep -v 'cevr/ergo' \| grep -c '	dep	' \|\| true`               |

## The native image

`ergo-self build -o <file> ./cmd/manna` in `ergo/` refuses it at this toolchain:

```
ergo build: native route refused: manna/cmd/manna.main: emit link: import: input 21: undefined symbol _setrlimit is not one this linker binds from libSystem (...) [lane E3]
```

## Agreement

The recorded answers of the TypeScript CLI, compared byte for byte with the Ergo binary:

- `bun parity/run.ts --case=all --seed=42 --binary=bin/manna-ergo`: PARITY EXIT: 0 (56 of 56 answers equal, case all, seed 42)
- `bun parity/run.ts --case=all --seed=7 --binary=bin/manna-ergo`: PARITY EXIT: 0 (56 of 56 answers equal, case all, seed 7)
- `bun parity/run.ts --case=verse --seed=42 --binary=bin/manna-ergo`: PARITY EXIT: 0 (86 of 86 answers equal, case verse, seed 42)
- `bun parity/run.ts --case=verse --seed=7 --binary=bin/manna-ergo`: PARITY EXIT: 0 (86 of 86 answers equal, case verse, seed 7)
