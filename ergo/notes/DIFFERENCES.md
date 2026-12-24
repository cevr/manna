# Declared differences

## `osascript` that fails

- TypeScript: its exit status is not looked at. A script that Notes refused (no permission, Notes not running) is reported as a note made, with an empty id, which is written in the file.
- Ergo: `manna: osascript ended with status 1: …`, status 1, and the file does not change.
- Guard: `AScriptThatEndsBadlyHasFailed`.

## A write that stops in the middle

- TypeScript: the file is emptied and written over, so a write that stops leaves part of it. With `ulimit -f 100`, `studies export` of a file of 260 004 bytes left 102 400.
- Ergo: a new file takes the old one's place, so the old text stays whole. The same command left 260 004 bytes, and status 1. The file has a new inode: a second hard link keeps the old text. In a folder that takes no new file, the file is written over as in TypeScript.
- Guard: the sessions of `parity/notes-shelf.ts` compare names, modes and bytes, with a read-only folder, a link and files of modes 600, 755 and 444.

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr.
- Guard: `fails` steps compare the exit status and all that was printed before (`parity/session.ts`).

## The order of the files in `messages link`, and of two files of one chapter

- TypeScript: the disk's.
- Ergo: by name (`GAPS.md`).
- Guard: the `link` session gives each folder one file, and the `readings` suite keeps one file for each chapter.

## A list of files whose names are in another script

- TypeScript: `localeCompare`, ICU's order of every script.
- Ergo: ICU's order for Latin letters, marks, digits and signs; other scripts by code point.
- Guard: `parity/notes-text.ts` sorts generated Latin names; no name that the repository keeps has another script.

## Where the documents are

- Both: the `outputs` folder above the folder of the program, with links followed.
- Ergo: `MANNA_CLI_ROOT` names another, which the suites use; they give the same folder to the TypeScript CLI with a preload.
