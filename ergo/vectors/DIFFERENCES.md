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
