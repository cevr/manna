# Gaps

## std's Markdown is another writer

`markdown.HTML(text, markdown.GFM())` follows the specification, and Bun follows md4c, so 12 of the 907 documents that the repository keeps came out otherwise. The smallest: `[a](b'c)` is `<a href="b'c">` from std and `<a href="b&#x27;c">` from Bun. std has no hook for how a node is written. Seen at ergo-main-651.
