# Gaps

Seen at Ergo 5b4af7e2ab.

## A pattern in a `for` does not build

```
func total(pairs [](string, int)) int {
	let mut sum = 0
	for (name, n) in pairs { sum += len(name) + n }
	sum
}
```

`ergo check` accepts it and `ergo test` runs it. `ergo build` refuses the program: `1 function bodies fall back to the text path (-fallback=off refuses them …): for-in pattern`. So `study.ergo` and `strongs.ergo` judge a row's fields one call after the other.

## The Go route only

The commands open SQLite stores, so they build with `ergo build` and not as a native image: `../store/GAPS.md`.

## A test of a quotation may not fold it

`Appears` needs Go (`../quotations/GAPS.md`). `inOrder`, its judgement, is apart from the folding, so `ANearQuoteIsNotVerified` holds it, and `parity/suites/check.ts` holds the two together.
