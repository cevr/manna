# Parity harness

The Ergo port (`ergo/`) is checked against the TypeScript CLI's own outputs,
recorded once and frozen under `frozen/<suite>-<seed>.json`.

- `suites/<name>.ts`: one suite per file, found by its file's name: its stores,
  the mutants it must catch, and sessions of steps (`args`, `stdin`, `env`),
  fixed ones and ones generated from a seed (42 and 7 are recorded). `all` gives
  each of the CLI's 21 commands a read-only step; `suite.ts` says what a suite may
  ask for (home stores, files, a `setup` such as a replay server, watched files,
  watched folders: `trees`, every name, mode and byte).
- `world.ts`: the world each session runs in: a scratch `HOME` with clones of the
  installed stores a suite names, `NO_COLOR=1`, `TERM=dumb`, a proxy nothing
  listens on, and fakes of `osascript`, `afplay`, `say` and `open` that write what
  they were asked into `home/host-calls.log`. Its path reads as `$WORLD` in the
  answers.
- `record.ts --case=<suite> --seed=N`: runs `bun packages/cli/src/main.ts` for
  each step and writes the record file. Its header holds the reference commit
  and the sha256 of every store file the suite reads.
- `run.ts --case=<suite> --seed=N [--binary=bin/manna-ergo]`: refuses to run when
  a store differs from the header, then compares stdout, stderr and the exit
  status byte for byte. With `--alone` a copy of the binary runs with no TypeScript
  binary beside it, so a command that is handed on fails. A usage step compares only its exit status and that
  stderr is not empty (its text may hold the time or a path; `suites/lines.ts` holds
  every help and refusal byte for byte). A step that `fails` compares
  also all that was printed before the failure's own words.
- `law.sh --case=<suite>`, once for each suite: the whole proof of a command, from a clone
  with nothing built. It installs the packages, builds the compiler that `ergo-toolchain.json` pins
  (or takes `ERGO`) and both programs, then runs `run.ts --alone` and `mutants.ts` with
  both seeds (`--at-once=N` mutants side by side), `handoff.ts`, and the suites' own
  checks (`MORE` in `law.ts`), and says how long each took.
- `mutants.ts --case=<suite> [--binary=… | --reference]`: wraps the candidate in
  `mutate.ts` (drops the last newline, swaps the exit status, reorders JSON keys,
  drops stderr, empties stdout, reverses the arguments); each must fail `run.ts`, and the unchanged
  candidate must pass.
- `handoff.ts [--binary=…]`: a stub in place of the TypeScript binary shows that a
  command line handed on keeps its arguments, environment, folder, input,
  terminal, signals, exit status and process id.
- `notes-text.ts --binary=<ergo/cmd/notes-text>`: asks the TypeScript functions
  and the port the same questions about generated texts and every document of
  `packages/cli/outputs`: front matter, HTML, sections, quotations, name order.
- `writers-disk.ts --binary=… [--law=…] [--form=…]`: what the commands that write
  documents leave on the disk, beside the TypeScript binary from the same start:
  names up to 255 bytes, output nobody reads, metadata and links, runs that are
  interrupted or killed, a document taken away while its note is made, a write
  that a file-size limit cuts, whether a document is ever seen empty, and the time
  a note is without its id; `writers-mutants.ts` its mutants.
- `installed.ts [--law=answers|programs|switch|kill] [--case=…] [--seed=N]`: the
  command as `scripts/ergo-install.sh` installs it, run through a link in a scratch
  home, beside the compiled TypeScript binary run through the same link: every case's
  answers and documents, the programs a line starts, the lines that switch the
  command and put it back, and an install killed at 20 points. It needs both
  binaries built from this checkout, and `ERGO_ROOT`.
- `locks.ts [--law=together|past] [--seed=N] [--rounds=500]`: 2, 4 and 8 commands at
  once, Ergo's, both programs' and beside a writer, on a store with a log beside it
  and without, each answering as it does alone; and what a line does at a lock that
  outlasts its wait.
- `egw-vectors-stop.ts [--binary=…]`: `egw vectors` stopped by SIGINT and by SIGTERM
  among the texts of a tier, then run again: its status, what it kept, and the same
  index as without a stop, by a model that gives a text one vector in every batch.
- `built.ts`, `wizard.ts`, `init-packaged.ts`: what the records, made from source, do not
  hold of the two built programs: the commit `--version` names and how `sync` ends; the
  questions of `--wizard` on a terminal; and what `init` finds beside an install.
- `surroundings.ts [--law=dotenv|folder] [--seed=N]`: 30 generated folders of `.env`
  files read as the compiled TypeScript binary reads them; and the lines that need
  the documents' folder when no TypeScript binary says where it is.
- `*-record.ts`: a package's recorder writes the reference's answers into
  `ergo/<package>/testdata/`; its own comment names the test that reads them.
- `parse-receipt.ts`: the TypeScript side of Parse's receipt.
- `embed.ts`: the rows of `bin/manna-embed` against the TypeScript embedders' for the
  100 texts of `embed-texts.ts`, recorded in `frozen/embed.json`; `embed-mutants.ts`
  its mutants, `embed-testdata.ts` the fixtures of `ergo/embed`'s own tests,
  `embed-measure.ts` the TypeScript side of `ergo/embed/MEASURE.md`.

Differences the port keeps on purpose are in `ergo/<package>/DIFFERENCES.md`
(`bun scripts/ergo-gather.ts differences` prints all of them).
