# Gaps

## The JSON encoder has no form of JavaScript's

std writes U+0008, U+000C, U+2028 and U+2029 as `\u` escapes, where `JSON.stringify` writes `\b`, `\f` and the two separators raw, and has no option for it. `javaScript` (`json.ergo`) puts JavaScript's forms back. Shown by `json.EncodeIndent(json.Codec[string]{MaxBytes: 0, MaxDepth: 0}, "\u2028", "", "  ")`. Seen at 5b4af7e2ab.

## std has no classes for marks, numbers and letters with a case

`utf8` has `IsLetter`, and nothing for `\p{M}`, `\p{N}`, `\p{Cased}` and `\p{Case_Ignorable}`. Go's `unicode` has tables, but `unicode.Other_Lowercase` is `S109: a Go variable is host state`, and the native route reads no `import go`. So `ranges.ergo` holds JavaScript's own ranges, by `scripts/ergo-ranges.ts`. Seen at 5b4af7e2ab.

## std has no Unicode normal forms

`é` cannot be folded to `e`: Go's `norm.NFD.String("é")` (bound in `ergo.bind/golang.org/x/text/unicode/norm`) has no std spelling. No file uses the binding yet. Seen at a866168bdf.
