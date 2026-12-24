# Measured: one query embedded, TypeScript against Ergo

Apple M4 Pro, 12 cores, macOS 27.0.1, load average 8 (a shared machine). The same
model files, in the page cache; the same onnxruntime library version (1.30.0), 4
threads each; find's geometry. Median of 5 processes. The binary is the Go-route
one, toolchain 869bd8f46a.

| What                                                      | TypeScript | Ergo | From    |
| --------------------------------------------------------- | ---------- | ---- | ------- |
| Start and load the model, no query, s                     | 1.24       | 0.49 | N = 0   |
| Start, load and one query, s                              | 0.98       | 0.42 | N = 1   |
| 101 queries in one process, s                             | 1.93       | 1.21 | N = 101 |
| A further query once warm, ms: (N = 101 less N = 1) / 100 | 9.5        | 7.9  |         |
| Peak resident memory, no query, MB                        | 1949       | 618  | N = 0   |
| Peak resident memory, one query, MB                       | 1949       | 617  | N = 1   |
| Peak resident memory, 101 queries, MB                     | 1956       | 616  | N = 101 |

Medians move by up to 0.3 s between rows on this machine: the TypeScript side was
slower with no query than with one. So the load times are rough, and the warm
difference is not a claim that Ergo is faster there, since onnxruntime does that
work on both sides. The memory figures are steady. The TypeScript column is the
encoder alone; a whole `manna find` peaks at 1,975 MB today.

A text of 2,048 tokens needs more: over the 100 texts of `parity/embed.ts` the
Ergo program peaks at 1,129 to 1,302 MB (two runs of
`/usr/bin/time -l bun parity/embed.ts`, whose largest process it is).

The program is 2,502,082 bytes (`stat -f %z bin/manna-embed`), beside the
44,589,928 of the onnxruntime library manna already ships.

## Commands

```sh
model=<models>/onnx-community/embeddinggemma-300m-ONNX
library=packages/cli/data/onnxruntime/libonnxruntime.1.dylib
bun parity/embed-measure.ts --requests --count=N > requests
/usr/bin/time -l bin/manna-embed $library $model < requests                       # Ergo
BIBLE_MODEL_CACHE=<models> /usr/bin/time -l bun parity/embed-measure.ts --count=N # TypeScript
```

Time is its `real`, memory its `maximum resident set size`, in millions of bytes.
