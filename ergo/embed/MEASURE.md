# Measured: one query embedded, TypeScript against Ergo

`manna find` calls this package: the whole command is measured in `../find/MEASURE.md`. Here two drivers stand for the encoder alone, so `measure.json` lists no command.

## Summary

Apple M4 Pro, Ergo at 869bd8f46a, load average 8, by hand (Commands below): median of 5 processes, no minimum kept. The same model files, in the page cache, the same onnxruntime (1.30.0), 4 threads each, find's geometry.

| Work                                       | TypeScript: ms | Ergo: ms | TypeScript: MB | Ergo: MB |
| ------------------------------------------ | -------------- | -------- | -------------- | -------- |
| start and load the model, no query (N = 0) | 1240           | 490      | 1949           | 618      |
| start, load and one query (N = 1)          | 980            | 420      | 1949           | 617      |
| 101 queries in one process (N = 101)       | 1930           | 1210     | 1956           | 616      |

A further query once warm, (N = 101 less N = 1) / 100, takes 9.5 ms against 7.9.

## Notes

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
