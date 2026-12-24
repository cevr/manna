# Measured: `find` and `ties`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 14.60 to 58.56: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=find`, with `data/onnxruntime` beside both binaries.

| Work                                     | TypeScript: ms    | Ergo: ms        | TypeScript: MB    | Ergo: MB        |
| ---------------------------------------- | ----------------- | --------------- | ----------------- | --------------- |
| `find faith without works is dead`       | 1049.3 and 958.8  | 557.4 and 480.8 | 1992.1 and 1670.6 | 626.1 and 610.5 |
| `find cleansing of the sanctuary`        | 2433.6 and 1616.0 | 587.6 and 526.1 | 1672.5 and 1656.8 | 628.9 and 621.3 |
| `find the patience of the saints --json` | 2541.4 and 1151.9 | 550.0 and 493.0 | 1665.2 and 1656.5 | 627.3 and 624.2 |
| `ties Daniel 8:14`                       | 143.9 and 139.8   | 29.4 and 27.2   | 149.5 and 134.0   | 66.0 and 65.6   |
| `ties Heb 8:1-2 --json`                  | 149.0 and 143.0   | 28.7 and 27.8   | 150.4 and 128.2   | 59.8 and 58.7   |

## Notes

The load was high: after ten minutes of waiting it was still above 8. The times are rough, and the TypeScript medians move the most; the minimums and the memory are steadier. At the minimum `find` answers in 1/2 to 1/3 of the time and `ties` in 1/5; `find` peaks at under 2/5 of the memory and `ties` at under 1/2. What `find` still holds is mostly the model: the encoder alone peaks at 617 MB (`../embed/MEASURE.md`).

## First runs

Each program, its library, the model and the stores cloned (`cp -c`) into a new folder, then run twice there under `/usr/bin/time -l`, by hand, load 42 to 59. New files have no pages cached by the system under their names, but the disk's own cache was not emptied. Median and minimum of the first runs, 9 of `find` (three queries, three times each) and 3 of `ties`:

| Work               | TypeScript: s | Ergo: s       | TypeScript: MB | Ergo: MB    |
| ------------------ | ------------- | ------------- | -------------- | ----------- |
| `find`             | 4.18 and 3.34 | 1.79 and 1.71 | 1680 and 1667  | 625 and 612 |
| `ties Daniel 8:14` | 1.26 and 1.16 | 0.38 and 0.28 | 148 and 147    | 66 and 65   |

## Size

By `stat -f %z` on `ergo build ./cmd/manna`: 8,646,834 bytes before these commands and 9,521,874 with them. Without `find` it is 9,115,602, so `find`, with the embedder and its Go adapter, is 406,272 of the 875,040. The adapter alone was not measured.

Beside the binary `find` needs `data/onnxruntime/libonnxruntime.1.dylib`, 44,589,928 bytes, and in the model cache five files of embeddinggemma-300m, 1,256,482,927 bytes. The TypeScript CLI needs the same. `ties` needs neither.

## Agreement

Byte for byte with the recorded TypeScript answers, for seeds 42 and 7: `find` 84 of 84 and `ties` 192 of 192, by `bun parity/run.ts --case=<find|ties> --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary. The suites fail a candidate that starts a Bun or a Node.
