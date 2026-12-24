# vectors

The scan is held to the TypeScript one, its own loop and its C library both, by the driver `cmd/vector-scan` over a clone of the installed `vectors.bvi`:

```sh
(cd ergo && <ergo> build -o ../bin/vector-scan ./cmd/vector-scan)
bun parity/vectors.ts                  # needs packages/core/dist-native (packages/core/scripts/build-native.sh)
bun scripts/ergo-measure-vectors.ts    # MEASURE.md
```

No command calls this package yet: `find` and `egw search` will, once a query can be embedded.
