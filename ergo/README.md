# manna in Ergo

The port of the manna CLI to [Ergo](https://github.com/cevr/ergo), command by
command. `bin/manna-ergo` answers every command line: a ported command itself,
any other by becoming the TypeScript binary beside it (`bin/manna-ts`). The
TypeScript CLI stays the installed one until the switch unit.

## Port a command

1. Write its domain in `ergo/<domain>/`, with its laws. A provider goes in a package named after what it wraps.
2. In `ergo/cmd/manna/<command>.ergo`, change `command.Unported` to `command.Ported{Run: run}` and write `func run(call command.Call) fails os.Exit needs os.Ambient | go.Foreign | command.Original` there; a form it does not answer yet is `try command.Original.Answer(call.Line)`.
3. Add `parity/suites/<command>.ts`, record it with `bun parity/record.ts --case=<command> --seed=42` and `--seed=7`, then hold it with `parity/run.ts` and `parity/mutants.ts`.

Every command already has its file and its line in `commands.ergo`, so two
units that port two commands share no file. Files are named after the command's
words: `manna egw books` is `egw_books.ergo`. `Call.Args` is what follows those
words. A group's own file (`egw.ergo`) gets the lines no longer command names.
Do not print before handing a line on: the original prints its whole answer.

## Layout

- `command/`: what a command is, which one a line names (`RouteOf`), and
  `Original`, the contract of the binary that answers the rest.
- `typescript/`: `Original` as `manna-ts` in this executable's folder, links
  followed. The process becomes it (`execve`), so its pid, streams, terminal,
  signals and exit status are the TypeScript binary's own.
- `cmd/manna/`: the program: binds the two and lists the commands. It prints
  `overview.txt` for `manna` and `usage.txt` for `manna --help`, the TypeScript
  CLI's own text. On a terminal `--help` is handed on, since the original colours
  it there.
- `bible/`: the Bible domain: `Book` and the canon (`canon.ergo`, generated
  from `packages/core/src/bible/canon.ts` by `scripts/ergo-canon.ts`), `Parse`
  (the reference parser's rules as a typed scanner), `Format`, the `Corpus`
  contract with its laws, `Look` and the text forms. `reference.ergo` holds
  `ParseIsTheReference`, which checks `Parse` against the TypeScript parser's
  recorded answers (`testdata/parse-42.tsv`, `parity/parse-record.ts`).
  `query/` reads the arguments of `verse` and `concordance`,
  `concordance/` is Strong's concordance and its `Lexicon` contract, and
  `sqlite/` is both contracts over `bible.db`. `MEASURE.md`: their time and
  memory, from `scripts/ergo-measure-bible.ts`.
- `hymnal/`: the hymns, their categories and printed indexes; `webster/`: the
  dictionary of 1828 and the King James forms of its words; `topics/`: the
  topical index in `bible.db`. Each has its contract, its text forms and a
  `sqlite/` provider. `hymnal/MEASURE.md` measures their commands and `topics
  status`.
- `content/`: what `topics status` decides: the installed release, the
  manifest and this build's floor. `sqlite/` reads the release from the file;
  `web/` is the network, over the Go package `web/fetch` (GAPS.md, row 11).
  `ReadIsTheReference` checks the manifest reader against the TypeScript one
  (`testdata/manifest.json`, `parity/manifest-record.ts`).
- `arguments/`: a command's arguments and flags as a `Form`, read as the
  TypeScript CLI's parser reads them, with its help texts and refusals.
- `javascript/`: JavaScript's rules for text and numbers where they differ.
- `store/`: a SQLite file read without writing beside it; the one package that
  names the driver.
- `memory/`: in-memory providers of the contracts, for the laws and tests.
- `cmd/parse-receipt/`: the receipt driver of `Parse` (`floor/parse` is its Go
  floor).
- `ergo.bind/`, `go.mod`, `go.sum`: the Go modules the ports import: SQLite, and
  Unicode normal forms (`golang.org/x/text/unicode/norm`). Nothing uses
  the normal forms yet, and an unused module adds nothing to the binary. The Ergo modules are
  private: set `GOPRIVATE='github.com/cevr/*'`.
- `mutants.json`: the port's mutant ledger (`ERGO=… bun scripts/ergo-mutants.ts`).
- `MEASUREMENTS.md`: size, memory, time and agreement against the TypeScript CLI,
  written by `scripts/ergo-measure.ts`. `GAPS.md`: what Ergo lacks for this port.

## Build

```sh
bun run --cwd packages/cli build               # the TypeScript binary
ERGO_ROOT=<an Ergo checkout> scripts/ergo-build.sh        # bin/manna-ergo, bin/manna-ts
bun parity/run.ts --case=all --binary=bin/manna-ergo
bun parity/handoff.ts
```

`scripts/ergo-build.sh native` would build the native image; Ergo refuses it since a command opens a store (`GAPS.md`, rows 2 and 6).
