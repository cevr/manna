# vectors

The scan is held to the TypeScript one, its own loop and its C library both, by the driver `cmd/vector-scan` over a clone of the installed `vectors.bvi`:

```sh
(cd ergo && <ergo> build -o ../bin/vector-scan ./cmd/vector-scan)
bun parity/vectors.ts                  # needs packages/core/dist-native (packages/core/scripts/build-native.sh)
bun scripts/ergo-measure-vectors.ts    # MEASURE.md
```

`build/` is `manna egw vectors`, which writes the index and reads the one that is there into a new store. `build/sqlite/` is its two files, `build/documents/` its model. It is held to the TypeScript CLI by every byte it writes, over generated corpora and a small model:

```sh
bun parity/run.ts --case=egw-vectors --alone   # and --seed=7; no TypeScript binary beside it
bun parity/mutants.ts --case=egw-vectors
bun parity/egw-vectors-stop.ts                 # stopped by a signal, then gone on with
```

No command scans the index yet: `egw search` and its daemon will.
