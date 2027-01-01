# Declared differences

These are of `find` and `ties` both, except the last two, which are of `find`.

## A relative `BIBLE_DATA_DIR`

- TypeScript: `file://` before a relative path is no path of a file, so every index in it reads as stale: `cannot read ../x/bible.db; install it with \`manna init\` changed since it was built`.
- Ergo: reads it from the working directory, and names it in a message as it was given.
- Guard: none.

## An index that is stamped but does not answer

A table is missing from it, though its `built_from` is current.

- TypeScript: a log line with the time and a stack trace; status 1.
- Ergo: `manna find: ` or `manna ties: ` and SQLite's reason on stderr; status 1.
- Guard: none.

## The onnxruntime library

- TypeScript: copies `data/onnxruntime/*.dylib` beside the binary into `TMPDIR` and loads them there. With none it says `the embedding model … is unavailable` and the loader's error.
- Ergo: loads `libonnxruntime.1.dylib` where it is: `data/onnxruntime` beside the binary (links followed), beside its folder, or, as the last resort, `TMPDIR`. With none it says `the embedding model … is unavailable: no libonnxruntime.1.dylib beside manna, in data/onnxruntime`.
- Guard: the `find` suite runs with an empty `TMPDIR` of its own, so the library beside the binary is the one that loads.

## A model that is there but does not load

- TypeScript: `the embedding model … is unavailable: ` and the message of transformers.js.
- Ergo: the same start and onnxruntime's or the tokenizer's own reason.
- Guard: none. A model file that is missing gives the original's message, word for word (`AMissingFileIsNamedAsTheOriginalDoes`), with the `/$bunfs/` folder that the compiled TypeScript binary prints.

## A store that `find --build` reads its stamps of but not its rows

A table or a column is missing from it.

- TypeScript: a log line with the time and a stack trace; status 1.
- Ergo: `manna: ` and SQLite's reason on stderr; status 1. Both leave the unfinished `.part` file.
- Guard: the `find-build` suite's `no rows` session, a `fails` step.
