# Costs to win back

What the finished port of manna costs beyond what it must, largest first, so that
a climb starts from a number. Measured 2027-01-01 at the head that answers every
command line, on the machine and compiler that `results.json` names. "The pin" is
the program whose numbers `budgets.json` held before the last five ports landed.
A cost marked **Ergo** is the compiler's or its library's: the smallest program
that shows it is in `rows/`, and `bun bench/rows.ts` measures them all.

## 1. Binary size: 12.35 MB at the pin, 17.80 MB now

| What landed                          | Bytes      | Added      |
| ------------------------------------ | ---------- | ---------- |
| the pin                              | 12,349,554 |            |
| egw search, its daemon and its model | 13,809,602 | +1,460,048 |
| egw vectors                          | 14,165,954 | +356,352   |
| the egw writers                      | 15,545,906 | +1,379,952 |
| the remote egw lines                 | 15,630,370 | +84,464    |
| the last commands                    | 17,798,962 | +2,168,592 |

Each is a build of that merge. The same growth by kind, from the symbol tables of
unstripped builds (`go tool nm -size`):

| Kind                                                                       | At the pin | Now       | Added      |
| -------------------------------------------------------------------------- | ---------- | --------- | ---------- |
| Go's tables: line numbers and frames, types, strings                       | 5,453,510  | 7,643,540 | +2,190,030 |
| the port's own code                                                        | 1,206,240  | 2,464,520 | +1,258,280 |
| code that Ergo generates for records: readers, writers, decoders, encoders | 1,132,896  | 2,211,040 | +1,078,144 |
| Ergo's runtime                                                             | 262,136    | 516,472   | +254,336   |
| Ergo's call names, for traces (`ergoCalls`, `ergoCallNames`, ...)          | 318,448    | 564,216   | +245,768   |
| Go's library                                                               | 1,562,139  | 1,730,235 | +168,096   |
| Go's `net` and `crypto`                                                    | 100,104    | 244,344   | +144,240   |
| SQLite                                                                     | 2,032,537  | 2,043,105 | +10,568    |

- **Go's tables follow the code.** `__gopclntab` is 5,820,716 bytes for
  8,575,828 of `__text`: 0.68 of a byte for each byte of code. So code that goes
  takes two thirds of its size more with it.
- **Ergo: readers that nothing calls.** Of the generated code 1.34 MB is `Read`
  functions, 1,080 of them. A record that is read from JSON gets a reader for each of
  five forms of input (replay, config, query, text, stream) and a writer, used or not.
  One small record that is only written adds 49,840 bytes over `json-linked`, and
  one that is only read 32,114: `rows/codec-encode-only`, `rows/codec-decode-only`.
- **Ergo: the trace tables** are 0.56 MB of data that only a trace reads.
- **SQLite** is the largest library: an empty program that links it is 6.51 MB
  against 1.64 (`rows/sqlite-linked`).

## 2. Before the first line: 36 M instructions to print a version, 16 M for an empty program

`start` is `manna --version`. What is linked costs at every start, whether the line
uses it or not. Each row is the whole program less `rows/nothing`:

| Linked                                  | Instructions | Allocations | Bytes      | Row                  |
| --------------------------------------- | ------------ | ----------- | ---------- | -------------------- |
| SQLite: libc, humanize, database/sql    | +5.1 M       | +413        | +4,866,464 | `sqlite-linked`      |
| purego, for the model's library         | +1.9 M       | +87         | +456,528   | `purego-linked`      |
| a unix socket: Go's `net`, its resolver | +1.5 M       | +57         | +412,256   | `unix-socket-linked` |
| starting another program                | +1.3 M       | +9          | +288,400   | `exec-linked`        |
| std/json, one record                    | +0.3 M       | +12         | +185,392   | `json-linked`        |

They overlap, so they do not add up.

**Top-level lets** cost 4.1 M instructions more: 114 of them are made at each start,
each timed by a mark in the Go text (the mark's own cost taken off).

| Lets of                    | Instructions |
| -------------------------- | ------------ |
| `cmd/manna`, all files     | 3,138,000    |
| of those `slides.ergo`     | 363,000      |
| of those `notes.ergo`      | 241,000      |
| of those `messages.ergo`   | 220,000      |
| `bible/canon.ergo`         | 171,000      |
| `egw/supply/book.ergo`     | 137,000      |
| std/crc32, two tables      | 125,000      |
| `find/worded/worded.ergo`  | 122,000      |
| `egw/citations/rules.ergo` | 120,000      |

**Ergo: lists of constants are made anew.** Most of `cmd/manna`'s share is the command
forms. They hold only constants, but where a record in a list has a union in it, Ergo
makes the lists at start instead of laying them in the binary
(`rows/lists-at-start`: +61 allocations for 61 lists).

## 3. Reading a line: 219 of `verse`'s allocations are copies of the form tree

Of the 897 allocations that a heap profile of `verse` shows (every one sampled), by
what makes them, each with what it calls:

| What                                               | Allocations |
| -------------------------------------------------- | ----------- |
| copies of the command forms while the line is read | 219         |
| the inits of linked packages, half of them libc's  | 183         |
| top-level lets                                     | 179         |
| the environment and the `.env` files               | 152         |
| of those, resolving the links of a path            | 98          |
| opening and reading the Bible                      | 65          |
| `runtime/metrics`, read once by Ergo's runtime     | 48          |

**Ergo: a field of a `mut` record is copied to be read.** `arguments.first` walks from
a form to the command under it. Ergo copies the whole tree, every command with its
flags, each time (`rows/tree-walked`: +124 allocations for one step in a tree of 121).
Until Ergo does not, a walk that holds an index or a path, or a tree built only for the
branch that the line names, avoids it. The last commands made this worse, as the tree
grew: `verse` went from 1,455 allocations to 1,717 with that merge alone.

## 4. Each command against the pin

The least of 40 runs, then and now. Instructions in millions, peak in MB.
`egw-add` was added after the pin.

| Command             | Instructions            | Peak          | Allocations                  |
| ------------------- | ----------------------- | ------------- | ---------------------------- |
| `verse`             | 32.7 → 39.1 (19.7%)     | 4.8 → 5.3     | 1,417 → 1,717 (+300)         |
| `concordance`       | 52.4 → 58.4 (11.3%)     | 11.1 → 11.6   | 4,229 → 4,530 (+301)         |
| `egw-lookup`        | 34.1 → 40.3 (18.1%)     | 4.9 → 5.5     | 1,524 → 1,855 (+331)         |
| `egw-commentary`    | 148.2 → 154.3 (4.1%)    | 33.7 → 34.3   | 46,919 → 47,248 (+329)       |
| `egw-search`        | 181.7 → 185.2 (1.9%)    | 10.9 → 11.3   | 5,124 → 5,421 (+297)         |
| `egw-vectors`       | 2824.2 → 2791.6 (-1.2%) | 151.6 → 150.8 | 390,324 → 390,570 (+246)     |
| `egw-vectors-again` | 3451.1 → 3498.0 (1.4%)  | 71.4 → 70.3   | 1,715,259 → 1,715,567 (+308) |
| `vector-scan`       | 2118.8 → 1971.8 (-6.9%) | 102.2 → 111.6 | 964,184 → 964,182 (-2)       |

The small commands moved by what sections 2 and 3 name: about +6 M instructions,
+0.6 MB and +300 allocations each, whatever they do.

## 5. Costs of one command

Not the linking's, and not yet looked into:

- `find` is 642 M instructions and 94.4 MB, and `egw-search-cold` 644 M and 38.5 MB.
  Both load a model and scan vectors. Their start, 40 to 43 ms, is the slowest of the
  commands that read.
- `egw-search-daemon` waits: 21 ms to its first byte on 3.6 ms of its own processor time.
- `egw-vectors-again` makes 1,715,567 allocations to find nothing to do: 29 for each paragraph.
