# Gaps

## std reads no HTML as people write it

`std/html` only writes, and `std/xml` refuses what is not well formed: `xml.NewParser("<p>a<br>b</p>", 0)` ends in `Malformed{… Reason:the end tag </p> does not close <br>}`. This package is such a reader, with HTML's 2,125 named character references. It imports only std and `javascript/`, so the two can be lifted out together. Seen at 5b4af7e2ab.

## A string cannot hold half a UTF-16 pair

`json.Decode` reads `"\ud83d"` as U+FFFD. htmlparser2 gives such a half for a character outside the BMP that ends a document inside a cut-off tag (`<b></b/😀`), so `lastUnit` gives U+FFFD there. Seen at a866168bdf.
