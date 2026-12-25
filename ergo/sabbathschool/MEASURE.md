# Measured: `sabbath-school`

## Summary

Apple M4 Pro, Ergo at 5b4af7e2ab, 1-minute load 11.80 to 10.47: 20 runs after 3 that are not counted, by `bun scripts/ergo-measure.ts --package=sabbathschool`.

| Work                                       | TypeScript: ms  | Ergo: ms      | TypeScript: MB  | Ergo: MB      |
| ------------------------------------------ | --------------- | ------------- | --------------- | ------------- |
| `sabbath-school fetch -y 2026 -q 4 --json` | 161.4 and 151.4 | 46.7 and 44.8 | 157.9 and 150.9 | 18.0 and 17.8 |
| `sabbath-school fetch -y 2025 -q 1 -w 1`   | 140.9 and 131.3 | 47.3 and 44.1 | 131.7 and 119.3 | 10.5 and 10.1 |

Median, then minimum. The 1-minute load was not under 8 in 10 minutes of waiting, so the numbers are from a busy machine.

The first command reads the real page of 373,710 bytes, the second a short page. The pages come from the parity suite's server on this machine, whose time is in both programs' numbers: it runs `ps` for each request. The PDFs are there after the first run, so the times hold no download of them. Ergo asks through `/usr/bin/curl`, a process of its own.

With the tree copied into each link, as `dom.Elements` first gave it, the first command took 272 ms and 860 MB.

A body in gzip is decoded in Ergo, not by curl: 4.5 MB of it to 6 MB take about 40 ms and 30 MB (`web.Decoded` alone, 3 runs). The pages above are in no coding.

## Size of the binary

Both built by `sh scripts/ergo-build.sh`'s own `ergo build` line: 10,912,290 bytes before `sabbath-school` and `handbook` were in it, 11,749,602 with both, 12,181,890 since std's `zlib` decodes the answers.

## Agreement

Byte for byte with the recorded TypeScript answers, by `bun parity/run.ts --case=sabbath-school --seed=<seed> --binary=<binary>` with no `manna-ts` beside the binary, so that Ergo gives every answer:

| Case             | Seed 42    | Seed 7     |
| ---------------- | ---------- | ---------- |
| `sabbath-school` | 496 of 496 | 496 of 496 |

Steps marked `usage` or `fails` hold only the exit status and what is said before the failure (`DIFFERENCES.md`).
