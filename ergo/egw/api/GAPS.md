# Gaps

## A `where` cannot compare a string

`type Direction string where it == "ltr" || it == "rtl"` is `S108: a where is decidable: comparisons of len(it) with integer literals`. `Direction` and `Permission` (`api.ergo`) use a pattern in its place. Seen at 5b4af7e2ab.
