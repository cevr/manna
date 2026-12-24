# embed: a query embedded in an Ergo program

A text becomes the int8 row manna's vector indexes hold, with no Bun or Node
process: the prompt of its side, EmbeddingGemma's tokens, the model's sentence
vector, the stored geometry.

- `embed.ergo`: `Embed`, the two geometries (`Search`: 2,048 tokens; `Find`:
  512 tokens, the vector made a unit before the cut) and `Model`, the contract
  of whatever runs the graph.
- `tokenizer.ergo`, `merges.ergo`: `tokenizer.json` as
  `@huggingface/tokenizers` reads it.
- `geometry.ergo`: the first 256 numbers, normalised, as int8.
- `gemma/`: `Model` in onnxruntime. `ort/`: its Go adapter.
- `cmd/manna-embed/`: a program over the above, one JSON request a line.

## Route: Go, through purego

The Go route runs the model. `ort/ort.go` loads the onnxruntime library manna
already ships with [purego](https://github.com/ebitengine/purego), takes the
`OrtApi` struct from `OrtGetApiBase` and calls its members by position. There is
no cgo and no C shim, and the binary stays `CGO_ENABLED=0`. It is the only Go
file; everything else is Ergo. purego loads libraries at run time, so the path is
an argument, and it is the one dependency this adds.

What the Go route cannot do is `extern c`: it refuses it by design (S109). A
binding written in Ergo needs the native route, which on darwin/arm64 refuses
every `extern c` program today, on libSystem as on onnxruntime (`../GAPS.md`, rows
6 to 8). When it stops refusing, only `ort/` and `gemma/` change.

A model run in Ergo alone, without onnxruntime, is thinkable but not equal. The
graph is a 24-layer transformer of common operators. An estimate, not a
measurement: some 1 billion multiply-adds for a 10-token query, so about a second
in a scalar loop where onnxruntime takes 8 ms, and minutes for a full window. Its sums would round differently, so
the law would have to be the cosine one.

## Laws

- `bun parity/embed.ts`: 100 texts in both geometries, 200 rows, equal the rows
  recorded from the TypeScript embedders, int8 for int8 and token for token. It
  needs the model (`BIBLE_MODEL_CACHE`, else `~/.bible/models`) and
  `bin/manna-embed`. `--record` asks the TypeScript embedders again.
- `bun parity/embed-mutants.ts`: five wrong programs (another output of the
  graph, no normalising, a window one token short, find with search's window, a
  prompt without its space) each fail it.
- `ergo test ./embed`: the tokenizer over a small vocabulary and the geometry
  against what `parity/embed-testdata.ts` recorded, without the model. Its
  mutants are in `../mutants.json`.

The record holds texts embedded one at a time. A padded batch of several is
built (`BatchOf`) but not compared with the TypeScript embedders yet.

## Build

```sh
cd ergo
GOPRIVATE='github.com/cevr/*' ergo build -o ../bin/manna-embed ./embed/cmd/manna-embed
```
