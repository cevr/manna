# Gaps

Ergo at 5b4af7e2ab. What a store's driver costs the build (the Go route alone on a Mac) is in `../store/GAPS.md`, and the `catch` that checks clean and does not build in `../content/GAPS.md`.

## std's `utf8` reads no last character

`utf8.DecodeLastRuneInString("PP ")` is no declaration (S104), so what character a text ends with costs all of its characters: `spaced` in `writings.ergo`.
