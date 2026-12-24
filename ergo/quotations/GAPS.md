# Gaps

## A test may not call Go, so it may not compare words

`Appears` folds with `norm.NFKD.String` (std has no normal forms, `javascript/GAPS.md`), which needs `go.Foreign`. `test T { assert Appears("a", "a") }` is `S102: … not in the capability row of test T`, and a test takes no row. So `parity/notes-text.ts` holds the comparison. Seen at ergo-main-651.
