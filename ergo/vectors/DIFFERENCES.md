# Declared differences

## A key that a manifest holds twice

- TypeScript: only the last member of a key counts, whatever the first one holds.
- Ergo: the last one counts, but the first is read too, so one of the wrong kind refuses the file. Nothing writes such a manifest.
- Guard: `EachOfAKeyIsRead`.

## Fewer than no rows to keep

- TypeScript: `topK` below 0 throws a `RangeError`.
- Ergo: finds nothing, as with 0.
- Guard: `NoRowsAreKeptBelowZero`.

## The upper half of a surrogate pair alone, escaped in an id

- TypeScript: `"\ud800"` stays as it is.
- Ergo: it reads as U+FFFD, so two such ids can count as repeated. Nothing writes such an id.
- Guard: `ALoneSurrogateIsAMark`.

## What `--threads` of `egw vectors` counts

- TypeScript: the threads of the model's one run.
- Ergo: how many runs there are at once, each on one thread. 0 is one run on as many threads as the library chooses, in both. The index is the same.
- Guard: `parity/suites/egw-vectors.ts`, which builds with 0 to 4 and compares every byte.

## The log beside `vectors.db`

- TypeScript: leaves `vectors.db-wal` there after a build.
- Ergo: takes it into `vectors.db` as it ends. The rows are the same.
- Guard: `parity/suites/egw-vectors.ts`, which compares the rows of the store.

## What a stopped `egw vectors` keeps

- TypeScript: drops the batch it was at.
- Ergo: ends the batches under way and keeps them. Both write the index over what they have and exit 130, and the next build goes on from there over the same paragraphs. In both, what was left is put in other batches than without a stop, so a model whose vector for a text depends on its batch may give another one.
- Guard: `parity/egw-vectors-stop.ts`.
