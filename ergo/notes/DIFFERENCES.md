# Declared differences

## `osascript` that fails

- TypeScript: its exit status is not looked at. A script that Notes refused (no permission, Notes not running) is reported as a note made, with an empty id, which is written in the file.
- Ergo: `manna: osascript ended with status 1: …`, status 1, and the file does not change.
- Guard: `AScriptThatEndsBadlyHasFailed`.

## A run that is asked to stop

- TypeScript: an interrupt ends it at once, and ends `osascript` too. A note that Notes made by then is in no file.
- Ergo: with SIGINT, SIGTERM or SIGHUP the run ends the document that it is at, says so on stderr, saves the note's id and ends with status 128 and the signal's number. Before its first document, or asked a second time, it ends at once and ends `osascript` too.
- Guard: `AStopWaitsForTheDocument`; law `interrupted` of `parity/writers-disk.ts`.

## A run that is killed after the note is made

- Both: the file is written over in place, at once after Notes gave the id. No program can close the time between: the note is in Notes, and a process killed then (SIGKILL, a power cut) leaves no id in the file. The next run of the same command makes a second note, and saves that one's id; the first stays in Notes with no file, to be deleted by hand. With `--split` this holds for the notes of all sections, whose ids are written together.
- Ergo: the time is shorter: about 2.3 ms against 4.9 ms for a document of 450 KB, most of it `osascript` ending. `osascript` outlives a program that is killed, in both, so a kill while it runs can leave a note too. Of a whole run `osascript` is the larger part in Ergo, which starts sooner, so a SIGKILL at a random point of the run loses the id more often: 164 of 360 against 25; within 30 ms after the note it is 1 of 140 against 8. The new text goes over the old one in one write, and what a longer old text leaves is cut off after it, so no kill leaves the file empty, as in the original; between the two calls a shorter text has the old one's end after it.
- Guard: laws `emptied`, `window` and `interrupted` of `parity/writers-disk.ts`, which count both programs and compare what the next run leaves.

## A full disk that cannot cut a document

- Both: on a full APFS disk the new text goes over the old one, but a shorter text's old end cannot be cut off, so the document has it after the new text.
- TypeScript: says nothing, status 0.
- Ergo: `manna: …: no space left on device`, status 1. The bytes are the same.
- Guard: none runs by itself: it was compared on a full 12 MB disk image, for 2 KB, 100 KB and 1.5 MB, three runs each. A write that a limit stops leaves the same in both: law `cut` of `parity/writers-disk.ts`.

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

- Both: the `outputs` folder above the folder of the TypeScript binary, with links followed: the Ergo one reads it from the `manna-ts` beside it.
- Ergo: `MANNA_CLI_ROOT` names another, which the suites use; they give the same folder to the TypeScript CLI with a preload.
