# Measured: the vector scan

No command calls this package yet, so `measure.json` lists none and two drivers are timed in its place: `bin/vector-scan` (`ergo/cmd/vector-scan`, Go route) and `parity/vectors-original.ts`.

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 6.89 to 13.33: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure-vectors.ts`. The artifact is a clone of the installed one: 264,713,082 bytes, 961,253 rows of 256 signed bytes. Each run reads it and answers 1 or 200 queries, 10 rows each.

"Compiled" is `bun build --compile --minify`, as manna ships. It scans with the plain loop: `vector-accel.ts` looks for its C library beside the source, which a compiled binary does not have. The C library (NEON, one thread, through `bun:ffi`) is therefore timed from the checkout.

| Work                                                                    | TypeScript: ms      | Ergo: ms          | TypeScript: MB    | Ergo: MB        |
| ----------------------------------------------------------------------- | ------------------- | ----------------- | ----------------- | --------------- |
| read the artifact and scan 1: compiled, against 1 task                  | 396.1 and 384.7     | 125.6 and 119.9   | 1029.6 and 1025.5 | 367.3 and 366.8 |
| read the artifact and scan 1: compiled, against 4 tasks                 | 396.1 and 384.7     | 101.8 and 92.8    | 1029.6 and 1025.5 | 367.6 and 367.0 |
| read the artifact and scan 1: Bun with the C library, against 1 task    | 370.1 and 337.6     | 125.6 and 119.9   | 1059.1 and 1047.5 | 367.3 and 366.8 |
| read the artifact and scan 1: Bun with the C library, against 4 tasks   | 370.1 and 337.6     | 101.8 and 92.8    | 1059.1 and 1047.5 | 367.6 and 367.0 |
| read the artifact and scan 200: compiled, against 1 task                | 18973.2 and 17826.6 | 6159.1 and 6013.8 | 1035.1 and 1032.1 | 382.5 and 369.6 |
| read the artifact and scan 200: compiled, against 4 tasks               | 18973.2 and 17826.6 | 2180.4 and 2017.1 | 1035.1 and 1032.1 | 383.4 and 369.8 |
| read the artifact and scan 200: Bun with the C library, against 1 task  | 1993.0 and 1811.3   | 6159.1 and 6013.8 | 1472.7 and 1450.2 | 382.5 and 369.6 |
| read the artifact and scan 200: Bun with the C library, against 4 tasks | 1993.0 and 1811.3   | 2180.4 and 2017.1 | 1472.7 and 1450.2 | 383.4 and 369.8 |

## One scan alone

One run over the same 200 queries, by the same command, without reading the artifact:

| One scan                           | Median ms | Minimum ms |
| ---------------------------------- | --------- | ---------- |
| TypeScript, compiled               | 99.3      | 87.7       |
| TypeScript, Bun with the C library | 7.8       | 7.3        |
| Ergo, 1 task                       | 35.7      | 30.8       |
| Ergo, 4 tasks                      | 11.1      | 8.7        |
| Ergo, 12 tasks                     | 10.2      | 6.1        |

## Notes

- Against the compiled TypeScript, one Ergo scan takes about 1/3 of the time on one task and 1/9 on four.
- Against the C library, which uses one core, Ergo is 4.6 times slower on one task and 1.4 times slower on four: Ergo has no vector instructions (`GAPS.md`). A process that answers one query is still 3 to 4 times faster, since it does not copy the artifact; one that answers 200 is 1.1 times slower on four tasks.
- Ergo's memory is mostly the mapped file, 265 MB that the system can drop at any time. Its own is about 101 MB (`/usr/bin/time -l`, peak memory footprint, one run), nearly all from reading the manifest.
- `bin/vector-scan` is 2,316,162 bytes, the compiled TypeScript driver 89,358,050 (`ls -l bin`).

## Agreement

`bun parity/vectors.ts`, seeds 42 and 7 with 200 queries each, 1, 10 and 100 rows kept, over all books and over some, and 7 scans at the edges:

| Compared                                         | Equal          |
| ------------------------------------------------ | -------------- |
| scans, with the C library                        | 2,407 of 2,407 |
| scans, with the plain loop                       | 2,407 of 2,407 |
| artifacts read or refused, and vectors quantized | 1,127 of 1,127 |
| an artifact written                              | 1 of 1         |
