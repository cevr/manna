# Declared differences

## Front matter in a language of its own (`---js`, `---toml`)

- TypeScript: `---js` runs the block as a program, and another language stops with a stack trace.
- Ergo: refused, with status 1. A document is not run.
- Guard: `BrokenDataIsRefused`.

## A date as a key, and a `%` directive

- TypeScript: the key is `String(date)`, which names this Mac's time zone; a directive is read.
- Ergo: both are refused, with status 1.
- Guard: none of the documents that the repository keeps has one (`parity/notes-text.ts` reads them all).

## A date as an id or as a topic

- TypeScript: printed as `String(date)`, in this Mac's time zone.
- Ergo: printed as ISO text.
- Guard: `parity/notes-text.ts` compares the ISO text of both.

## Half of a UTF-16 pair (`"\uD83D"`)

- TypeScript: kept, and written as the same escape.
- Ergo: U+FFFD, since an Ergo string holds whole characters.
- Guard: `parity/notes-text.ts` reads the halves of both as U+FFFD.

## `__proto__: !!binary …`

- TypeScript: the key sets the object's prototype to a buffer, and the write then stops with a stack trace.
- Ergo: the key is left out, as with any other value.
- Guard: seen once in 80 000 generated files, and left there.
