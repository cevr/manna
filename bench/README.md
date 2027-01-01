# Bench

What the Ergo port of manna costs on commands of daily use, and the budgets
that hold each number to what it was.

```sh
bun run bench                       # measures, writes results.json
bun run bench --original=packages/cli/bin/manna    # the TypeScript manna beside it
bun run bench --check               # exits 1 when a number is above budgets.json
bun run bench --check --worse       # the same with a cost planted in manna: exits 1, or the limits hold nothing
bun run bench --set=20              # after a gain: tightens budgets.json, raises nothing
bun run bench --set=20 --only=a-new-row            # the limits of that row alone
bun run bench --only=verse,egw-lookup              # prints some commands, writes nothing
```

It needs macOS on arm64, `bun install`, `cc` and Go. `ERGO` names a built
`ergo`. Without it the bench builds the one that `ergo-toolchain.json` pins, in
scratch, which takes some minutes and the network.

What there is to win back, largest first, is in `COSTS.md`, and the smallest program for
each cost that is Ergo's in `rows/`: `bun bench/rows.ts` measures them.

## Today

2027-01-01, Apple M4 Pro, 12 cores, Darwin 27.0.0, ergo v0.0.0-20261224182145-5b4af7e2abcd, Go go1.27.4, the least of 40 runs, while other work ran.
Megabytes are millions of bytes.

| Command                                    | Instructions, M | TypeScript | Peak, MB | TypeScript | Allocations | Allocated, MB | Start, ms | TypeScript |
| ------------------------------------------ | --------------- | ---------- | -------- | ---------- | ----------- | ------------- | --------- | ---------- |
| `empty`, an Ergo program that does nothing | 16.0            |            | 2.7      |            | 228         | 16.8          | 2.0       |            |
| `start`                                    | 35.9            | 1505       | 5.1      | 81.7       | 1206        | 17.0          | 2.8       | 85         |
| `verse`                                    | 39.1            | 1618       | 5.3      | 83.6       | 1717        | 17.1          | 3.2       | 90         |
| `concordance`                              | 58.4            | 1617       | 11.6     | 82.2       | 4530        | 18.3          | 4.7       | 90         |
| `egw-lookup`                               | 40.3            | 1699       | 5.5      | 84.7       | 1855        | 17.1          | 3.4       | 93         |
| `egw-commentary`                           | 154.3           | 2112       | 34.3     | 93.8       | 47248       | 38.0          | 11.2      | 105        |
| `egw-search`                               | 185.2           | 2010       | 11.3     | 91.8       | 5421        | 17.7          | 13.7      | 106        |
| `egw-search-cold`                          | 643.6           | 4119       | 38.5     | 127.6      | 51882       | 31.5          | 40.4      | 146        |
| `egw-search-daemon`                        | 40.7            | 1912       | 5.6      | 86.4       | 3998        | 17.4          | 21.1      | 120        |
| `find`                                     | 641.8           | 3893       | 94.4     | 144.0      | 164208      | 111.3         | 43.2      | 162        |
| `hymn`                                     | 39.5            | 1580       | 5.4      | 83.4       | 1910        | 17.1          | 3.5       | 89         |
| `topics`                                   | 40.5            | 1614       | 5.3      | 81.9       | 1534        | 17.0          | 10.1      | 89         |
| `egw-vectors`                              | 2791.6          | 10084      | 150.8    | 380.9      | 390570      | 210.2         | 243.7     | 622        |
| `egw-vectors-again`                        | 3498.0          | 13532      | 70.3     | 100.2      | 1715567     | 377.0         | 207.8     | 1015       |
| `egw-add`                                  | 1418.6          | 3150       | 42.2     | 97.0       | 439798      | 51.9          | 73.2      | 140        |
| `vector-scan`                              | 1971.8          | 5417       | 111.6    | 476.8      | 964182      | 140.4         | 100.0     | 322        |

| Binary, bytes    | Ergo       | TypeScript |
| ---------------- | ---------- | ---------- |
| an empty program | 1,642,674  |            |
| manna            | 17,798,962 | 94,542,818 |
| vector-scan      | 2,316,162  | 89,358,050 |

- `egw-add` reads a book of 600 paragraphs and 1,200 citations and plans it
  against the store. It writes nothing (`--dry-run`), so every run meets the same
  stores.
- `start` is `manna --version`. `egw-search` is by words, with no vectors and no
  daemon. `egw-search-cold` asks by meaning and loads the model itself;
  `egw-search-daemon` asks the same of a daemon that runs already, and counts only
  the asking program. `find` asks the Bible and 40 paragraphs of each pioneer book.
- `topics` is `manna topics status` where no manifest can be reached: nothing here
  uses the network.
- `vector-scan` is the scan of `vectors.bvi` alone, without a model. It is
  `ergo/cmd/vector-scan`, on one task: it reads the artifact and answers one
  question. The TypeScript one is `parity/vectors-original.ts`, compiled.
- `egw-vectors` builds the index of 2,950 made paragraphs from nothing, and
  `egw-vectors-again` finds nothing to do over 59,000. The model is a small one
  made here, so the rows are the work around it and say nothing of the real one's
  rate (`ergo/vectors/MEASURE.md`).
- 16.8 MB of what each program allocates is one block by which Ergo's runtime
  sets its heap floor. It is not touched, so it is not in the peak.
- The peak is the process's own memory. `rss` in `results.json` holds also the
  pages of mapped files, which the system can drop: 258 MB of the vector scan's.

## What runs

`stores.ts` makes the stores from a seed, so every clone measures the same bytes
and nothing of the owner's is read. The Bible has 30,914 verses and 371,000
places of 14,197 Strong's entries, and the vector artifact 961,253 rows: the size
of the installed ones. The writings are 50,000 paragraphs, not 3 million, with
as many that cite John 3:16 as the installed store has. The model of
the rows that ask by meaning is the small one made here too.

Each program must give its answer (`commands.ts`) before it is measured, and with
`--original` both give the same bytes. The TypeScript manna runs in stores of its
own: it leaves the writings in another journal mode, and then a lookup costs 5% more.

The programs are built from a copy of `ergo/` in the scratch folder, as
`scripts/ergo-build.sh` builds them. They are given nothing of the caller's: a
PATH and an environment written in `world.ts`, and a scratch folder in
`/private/tmp` whose path always has one length. They run with `GOMAXPROCS=1`,
since on every core Go's idle threads do work that depends on what else runs. A
loss that shows only on several processors is not seen here.

`meter.c` starts a program and reads what the kernel counted for it alone. Start
is the time to the first byte of its answer, or to its end when it prints none.
Allocations are counted by a twin: the Go text of the same source with one line
added at its exit (`build.ts`).

## The budgets

Held: instructions, peak, allocations, allocated bytes, and the binaries' sizes.
Time is told, not held, since it follows the load.

A limit is the highest of 20 series plus their spread, highest less lowest. They
ran with `--set=20 --quiet`, at a load of 6 to 16 from other work; without `--quiet`
every second series runs beside a busy process on each core. A number over its limit is
measured again, up to four times, in new stores, and the best counts. `--set`
never raises a limit: one that must rise is deleted by hand, in a commit that says
why. Another compiler or machine gives other numbers, and a failure says so.

`vector-scan` keeps the instruction limit it had: 20 series at a load of 57 to 84 spread
wider than it allows, and a quiet limit, 0.1% above the middle, failed by chance.

| Metric          | Room above the middle series, by row                                                      |
| --------------- | ----------------------------------------------------------------------------------------- |
| instructions    | 0.1 to 15% (`vector-scan`; `egw-search-cold` 10.1%, `find` 9.2%, the others 1.7% at most) |
| peak            | 0.2 to 9.5% (`vector-scan`; `egw-vectors-again` 3.8%, the others 1.9% at most)            |
| allocations     | 0.4% at most (`topics`; the others 0.1%)                                                  |
| allocated bytes | 0.11% at most (`egw-vectors-again`; the others 0.04%)                                     |
| binary size     | none                                                                                      |

`--check` first measures `verse` from two copies of the checkout (`place.ts`): one
at a short path, one 200 bytes longer with a longer PATH and TMPDIR and more
variables. Their allocations must agree byte for byte, and their instructions to
1%, since those differ a little between any two runs.
