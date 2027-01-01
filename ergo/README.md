# manna in Ergo

The port of the manna CLI to [Ergo](https://github.com/cevr/ergo), command by
command. `bin/manna-ergo` answers every command line: a ported command itself,
any other by becoming the TypeScript binary beside it (`bin/manna-ts`). An
installed manna is this binary since `scripts/ergo-install.sh` (Install, below).

## Port a command

Units run at the same time and stack, so a unit writes only files named after
its own package, command or rule:

1. The domain in `ergo/<package>/`, with its laws. A provider goes in a package named after what it wraps, such as `ergo/<package>/sqlite/`.
2. The command in `ergo/cmd/manna/<command>.ergo`: change `command.Unported` to `command.Ported{Run: run}` and write `func run(call command.Call) fails os.Exit needs os.Ambient | go.Foreign | command.Original` there; a form it does not answer yet is `try command.Original.Answer(call.Line)`. The functions of all commands share one package, so name yours after the command.
3. The parity suite in `parity/suites/<command>.ts`, recorded with `bun parity/record.ts --case=<command> --seed=42` and `--seed=7`, then held with `parity/run.ts` and `parity/mutants.ts`. What a suite needs besides goes in `parity/<command>-<what>.ts`.
4. A rule that a shared package lacks (`javascript/`, `arguments/`, `store/`, `memory/`): a new file there named after the rule, and its tests in `<rule>_test.ergo`. First fetch the stack branch and look for the rule there (`git grep <what it does> FETCH_HEAD -- ergo/javascript ergo/arguments ergo/store ergo/memory`): another unit may have added it under another name. The unit's request lists every file it added under a shared package.

Beside the package, in `ergo/<package>/`:

| File                         | Holds                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `GAPS.md`                    | what Ergo lacks for this package: a `## ` title for each, the smallest program that shows it, and the toolchain it was seen at |
| `DIFFERENCES.md`             | where the port does not match the TypeScript CLI on purpose: a `## ` title for each, both behaviours and the guard             |
| `mutants.json`               | mutants, each killed by a named test or law of the package; `file` is beside it, and `name` is unique in the port              |
| `measure.json`, `MEASURE.md` | the command lines to time, and their numbers: `scripts/ergo-measure.ts --package=<package>` prints the `## Summary`            |
| `README.md`                  | what the package's own comment (`// Package …`) does not say                                                                   |

A gap or a mutant of a rule added to a shared package goes beside the unit's own
package too, with the file named (`../javascript/<rule>.ergo`), unless the
shared package is the unit's own work.

`scripts/ergo-units-merge-check.ts` holds this: two units made by these steps
merge with no conflict, and the merged port runs both. Whoever joins units runs
`bun scripts/ergo-gather.ts measurements`; no unit writes what it gathers.

Every command already has its file and its line in the command table, which a
port leaves alone. Files are named after the command's words: `manna egw books`
is `egw_books.ergo`. `Call.Args` is what follows those words. A group's own file
(`egw.ergo`) gets the lines no longer command names. Do not print before handing
a line on: the original prints its whole answer.

## Read the port

```sh
grep -rh -A2 '^// Package' ergo          # what each package is
bun scripts/ergo-gather.ts gaps          # every package's gaps; or differences, or mutants
ERGO=<an ergo> bun scripts/ergo-mutants.ts
```

`command/` says what a command is, which one a line names (`RouteOf`), and
`Original`, the contract of the binary that answers the rest. `typescript/` is
`Original` as `manna-ts` in this executable's folder, links followed: the process
becomes it (`execve`), so its pid, streams, terminal, signals and exit status are
the TypeScript binary's own.

`ergo.bind/`, `go.mod` and `go.sum` are the Go modules the port imports. The Ergo
modules are private: set `GOPRIVATE='github.com/cevr/*'`.

## Build

```sh
sh parity/law.sh --case=egw-vectors            # all of it from a bare clone: packages, compiler, both programs, every check
bun run --cwd packages/cli build               # the TypeScript binary
ERGO_ROOT=<an Ergo checkout> scripts/ergo-build.sh        # bin/manna-ergo, bin/manna-ts
bun parity/run.ts --case=all --binary=bin/manna-ergo
bun parity/handoff.ts
```

## Measure

`bun run bench --check` exits 1 when one of seven daily commands takes more
instructions, memory or allocations than its budget, or a binary more bytes
([bench/README.md](../bench/README.md)). Run it before a change to `ergo/` lands.
It builds the compiler that `ergo-toolchain.json` pins, or takes `ERGO`.

## Install

```sh
ERGO_ROOT=<an Ergo checkout> scripts/ergo-install.sh
```

builds the program and installs it into `~/.local/share/manna` (`--prefix`),
which needs no checkout of the port: `bin/manna`, `bin/manna-ts` (a link to the
compiled TypeScript CLI that the `manna` command runs today, or `--ts`), and
`data/onnxruntime`, the library that `find` runs its model with. The folder is
swapped in whole, and the install it replaces is kept as `manna.previous`.

The script does not touch the command. It prints two lines and keeps both in
`SWITCH.md` there: the one that makes the `manna` link lead to the install, and
**the way back**, which puts the link where it was.

What stays in TypeScript: the commands whose file in `cmd/manna/` says
`command.Unported`, `egw search --remote`, `--version`, `--completions`, `--log-level`, `--help` on a
terminal, and any line that names no command. So the TypeScript checkout stays,
built, where `bin/manna-ts` leads: a build there is what those lines run next.
It keeps the documents too: `outputs` is the folder above that binary's own, for
a ported command as for the others, wherever the link is and wherever it is run.

`bun parity/installed.ts` holds this, in a scratch home: every parity case through
the link, the programs a command starts, the switch and the way back, and an
install killed at 20 points.

`scripts/ergo-build.sh native` would build the native image; Ergo refuses it since a command opens a store (`store/GAPS.md`).
