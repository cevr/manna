# Declared differences

## A line that ends in a logged failure of the writings

A code that several publications have (`egw lookup PTUK`), a page 0 or past JavaScript's whole numbers, a store that is no database, and a row with no id, no text in a heading or a reference code that cites nothing.

- TypeScript: a log line with the time, a stack trace and the paths of its own files; of a page range, the title before it.
- Ergo: one line on stderr, `manna: …`, that says why; nothing on stdout.
- Guard: the `refused`, `stores` and `odd rows` sessions of `parity/suites/egw-read.ts` compare the exit status, 1, and a non-empty stderr.

## No store yet

- TypeScript: every `egw` line makes `~/.bible/egw-paragraphs.db`, `--help` too.
- Ergo: only a line that reads the store makes it, with the same tables; a line that prints its help or usage does not.
- Guard: `parity/suites/all.ts`, whose `study` and `wiki` steps need the file that `egw books` made. Nothing compares the help lines' folder.

## A store of another layout

- TypeScript: drops the tables of an older layout and makes them again, empty.
- Ergo: refuses with `manna: the store of the writings cannot answer: its layout is …` and changes nothing.
- Guard: none.

## `egw study` with no subject and no sign-in

- TypeScript: signs in to the EGW library before it reads the line, so without `EGW_CLIENT_ID` or a network it fails with a log line.
- Ergo: prints the usage text, which needs neither.
- Guard: the `study` session records the usage text of a TypeScript CLI whose sign-in has not run out.

## A store that another program is writing

- TypeScript: every open writes the layout's version, so a program that keeps the write lock past 5 s fails every line that reads the writings.
- Ergo: a line that reads writes nothing, so it answers at once from what was last committed. A lock that keeps readers out too ends both with status 1 and `database is locked` after 5 s.
- TypeScript: each read of a line sees the store as it is by then, so `egw lookup` of a book that is taken away meanwhile can end with a logged `WritingsPublicationNotFoundError` where it otherwise says that nothing was found.
- Ergo: all reads of a line see the store as it was at the first.
- Guard: the `past` and `together` laws of `parity/locks.ts`.
