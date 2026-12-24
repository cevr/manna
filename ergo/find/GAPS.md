# Gaps

## The native route builds neither find nor ties

It refuses C calls on darwin, and `ergo-self` finds no package of a Go module, so the program ships on the Go route (`ergo build`). The programs that show it are in `../embed/GAPS.md` and `../store/GAPS.md`. Seen at 5b4af7e2ab.

## A row's blob cannot be read as an `fs.Text`

`sql.Bytes` holds a `[]byte` and `vectors.Nearest` scans an `fs.Text`, so `sqlite/store.ergo` copies the 7,962,112 bytes of the verse vectors twice: `fs.MapText(data.Text()).Text()`. The smallest program is `func scan(b []byte) fs.Text { fs.MapText(b.Text()).Text() }`; nothing in `std/fs` takes the bytes themselves. Seen at 5b4af7e2ab.

## No collation

`std` has no locale order of texts, which `localeCompare` is. `Compare` in `../javascript/collate.ergo` holds ICU's root order for Latin letters, digits and signs, and so for all that a year or a reference of the pioneer index is made of; `CompareIsLocaleCompare` holds it to the pairs of printable ASCII and the en dash that Bun ordered. Seen at 5b4af7e2ab.
