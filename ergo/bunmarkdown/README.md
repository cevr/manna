# bunmarkdown

`HTML` is Markdown as `Bun.markdown.html(text)` of Bun 1.4.4 writes it, with Bun's default options: tables, strikethrough and task lists.

The rules were read in two sources and are written here in this port's own code:

- Bun's `src/md` (<https://github.com/oven-sh/bun>, MIT), the writer that the TypeScript CLI calls.
- md4c (<https://github.com/mity/md4c>, MIT), which Bun's is a port of.

What only Bun's other options reach is not here: permissive autolinks, wiki links, footnotes, directives, math, the tag filter and heading ids.

`tables.ergo` is data taken once from Bun's: entities, case folding and the characters that are marks. `parity/notes-text.ts` asks Bun about each of them.
