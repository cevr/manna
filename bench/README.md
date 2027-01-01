# Bench

What the Ergo port of manna costs on eight commands of daily use, and the budgets
that hold each number to what it was.

```sh
bun run bench                       # measures, writes results.json
bun run bench --original=packages/cli/bin/manna    # the TypeScript manna beside it
bun run bench --check               # exits 1 when a number is above budgets.json
bun run bench --set=20              # after a gain: tightens budgets.json, raises nothing
bun run bench --set=20 --only=a-new-row            # the limits of that row alone
bun run bench --only=verse,egw-lookup              # prints some commands, writes nothing
```

It needs macOS on arm64, `bun install`, `cc` and Go. `ERGO` names a built
`ergo`. Without it the bench builds the one that `ergo-toolchain.json` pins, in
scratch, which takes some minutes and the network.

## Today

2026-12-31, Apple M4 Pro, 12 cores, Darwin 27.0.0, ergo v0.0.0-20261224182145-5b4af7e2abcd, Go go1.27.4, the least of 40 runs, while other work ran.
Megabytes are millions of bytes.

| Command                                    | Instructions, M | TypeScript | Peak, MB | TypeScript | Allocations | Allocated, MB | Start, ms | TypeScript |
| ------------------------------------------ | --------------- | ---------- | -------- | ---------- | ----------- | ------------- | --------- | ---------- |
| `empty`, an Ergo program that does nothing | 15.9            |            | 2.7      |            | 228         | 16.8          | 2.7       |            |
| `verse`                                    | 32.7            | 1649       | 4.8      | 81.6       | 1417        | 17.1          | 4.0       | 126        |
| `concordance`                              | 52.4            | 1613       | 11.1     | 82.0       | 4229        | 18.3          | 6.0       | 125        |
| `egw-lookup`                               | 34.1            | 1716       | 4.9      | 83.0       | 1524        | 17.0          | 4.2       | 126        |
| `egw-commentary`                           | 148.2           | 2116       | 33.7     | 92.9       | 46919       | 38.0          | 13.5      | 145        |
| `egw-search`                               | 181.7           | 2039       | 10.9     | 92.7       | 5124        | 17.7          | 16.1      | 135        |
| `egw-vectors`                              | 2824.2          | 10113      | 151.6    | 292.0      | 390324      | 209.8         | 419.7     | 1064       |
| `egw-vectors-again`                        | 3451.1          | 13573      | 71.4     | 96.2       | 1715259     | 376.6         | 254.0     | 1452       |
| `egw-add`                                  | 1413.3          | 3152       | 41.8     | 89.2       | 439514      | 51.8          | 73.4      | 154        |
| `vector-scan`                              | 2118.8          | 5384       | 102.2    | 467.0      | 964184      | 140.4         | 135.1     | 453        |

| Binary, bytes    | Ergo       | TypeScript |
| ---------------- | ---------- | ---------- |
| an empty program | 1,642,674  |            |
| manna            | 12,349,554 | 94,542,818 |
| vector-scan      | 2,316,162  | 89,358,050 |

- `egw-add` reads a book of 600 paragraphs and 1,200 citations and plans it
  against the store. It writes nothing (`--dry-run`), so every run meets the same
  stores.
- `egw-search` is by words, with no vectors and no daemon. Its row was measured
  later than the others, when it was ported, and its limits come from 20 series
  with no added load. `results.json` holds the numbers from before.
- No command of the port reaches the scan of `vectors.bvi` yet, so `vector-scan`
  is `ergo/cmd/vector-scan`, on one task: it reads the artifact and answers one
  question. The TypeScript one is `parity/vectors-original.ts`, compiled.
- `egw-vectors` builds the index of 2,950 made paragraphs from nothing, and
  `egw-vectors-again` finds nothing to do over 59,000. The model is a small one
  made here, so the rows are the work around it and say nothing of the real one's
  rate (`ergo/vectors/MEASURE.md`). Both were measured a day later than the others.
- 16.8 MB of what each program allocates is one block by which Ergo's runtime
  sets its heap floor. It is not touched, so it is not in the peak.
- The peak is the process's own memory. `rss` in `results.json` holds also the
  pages of mapped files, which the system can drop: 258 MB of the vector scan's.

## What runs

`stores.ts` makes the stores from a seed, so every clone measures the same bytes
and nothing of the owner's is read. The Bible has 30,914 verses and 371,000
places of 14,197 Strong's entries, and the vector artifact 961,253 rows: the size
of the installed ones. The writings are 50,000 paragraphs, not 3 million, with
as many that cite John 3:16 as the installed store has. `find` is not here: its
time is the embedding model's, which no clone has.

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

A limit is the highest of 20 series plus their spread, highest less lowest. Every
second series ran beside a busy process on each core, but for the two `egw-vectors`
rows: theirs ran with `--set=20 --quiet`, which starts none, at a load of 14 to 59
from other work. A number over its limit is
measured again, up to four times, in new stores, and the best counts. `--set`
never raises a limit: one that must rise is deleted by hand, in a commit that says
why. Another compiler or machine gives other numbers, and a failure says so.

| Metric          | Room above the middle series, by row                                           |
| --------------- | ------------------------------------------------------------------------------ |
| instructions    | 0.5 to 7.4% (`vector-scan`; the others 4.2% at most)                           |
| peak            | 0.3 to 9.4% (`vector-scan`; `egw-vectors-again` 4.5%, the others 1.5% at most) |
| allocations     | 0.11% at most                                                                  |
| allocated bytes | 0.1% (`egw-vectors-again`; the others 0.03% at most)                           |
| binary size     | none                                                                           |

`--check` first measures `verse` from two copies of the checkout (`place.ts`): one
at a short path, one 200 bytes longer with a longer PATH and TMPDIR and more
variables. Their allocations must agree byte for byte, and their instructions to
1%, since those differ a little between any two runs.
