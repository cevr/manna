# Declared differences

`HTML`: none is known. `parity/notes-text.ts` holds the output of 4 000 generated documents for each seed (and of 20 000 when it is asked), and of every document under `packages/cli/outputs`, byte for byte.

`ANSI`: the same law holds it, by as many documents, to what the corpus sync's report can hold (`apps/egw-search/server/cloudflare/sync-report.ts`), which is all that `manna egw report` draws. What that writer never makes, because it escapes the characters that would start it, is not ported. The law leaves out the documents that have one:

| Markdown                            | Bun          | Ergo                       |
| ----------------------------------- | ------------ | -------------------------- |
| A table                             | In a frame   | Its source, as a paragraph |
| A block of JavaScript or TypeScript | With colours | Without                    |
| `[[a wiki link]]`                   | In blue      | As it stands               |
| An address without brackets         | A link       | As it stands               |

- Guard: `drawable` in `parity/notes-text.ts`, which names each of them, and `parity/suites/egw-report.ts`.
