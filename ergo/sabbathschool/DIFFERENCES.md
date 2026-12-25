# Declared differences

## A file that breaks off

- TypeScript: writes to the file's own name. A run that is killed while it writes leaves a part of a PDF there, and every later run takes it for the whole and fetches it no more.
- Ergo: a file is made whole under its name or not at all (`notes.Disk.Make`).
- Guard: step `the files` with a body that is cut: neither program leaves a file of it. The write itself has no parity step.

## The order of weeks whose files are all there

- TypeScript: the order in which the disk's answers come. Of two runs on the same folder one told of week 2 before week 1.
- Ergo: by number.
- Guard: `WeeksThatAreThereKeepTheirOrder`. The suite asks again only for a page of one week.

## A file that is there and cannot be read

- TypeScript: reads the whole file, only to know that it is there, and fails when it may not be read.
- Ergo: asks whether it is there, and reads nothing. A folder in its place fails in both.
- Guard: the session with a folder in a file's place.

## An address that is not of http or https

- TypeScript: Bun's `fetch` also takes `file:`, `data:` and `blob:`, so a page could have a file of this computer copied to the outputs.
- Ergo: refuses it.
- Guard: `NoAddressIsRefused`.

## An answer that stands still

- TypeScript: no limit in its own code; Bun's `fetch` gave up after 361 s, and the run ended with status 1.
- Ergo: curl's limit of 300 s below 1 byte a second (`Idle`); the run ended after 307 s with status 1.
- Guard: `BodyOfIsAWholeAnswer`; both measured once against a server that sends a part and no more.

## What the site is told of the asker

- TypeScript: `User-Agent: Bun/…` and `Accept-Encoding: gzip, deflate, br, zstd`.
- Ergo: `User-Agent: manna`, as the topics' manifest is asked for, and `Accept-Encoding: gzip, deflate`.
- Guard: none; the replayed site does not look at it.

## An answer in a coding that was not asked for

- TypeScript: reads `br` and `zstd`, for which it asks.
- Ergo: does not ask for them, and fails on a server that sends one all the same: status 1 and no file.
- Guard: `ABodyIsDecodedAsBunDoes`.

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout, and Bun's `Decompression error: …` on stderr for a body whose coding is broken.
- Ergo: `manna: …` on stderr, with the address and the reason.
- Guard: `fails` steps compare the exit status and all that was printed before.

## `-y` past the running year, and the year and quarter of today

- Both: the most is the running year, and the defaults are the quarter of today in UTC.
- Guard: `QuarterOfIsTheMonthsQuarter` and `AWithinIsBetweenItsBounds`; step `fetch -y 9999` compares the exit status alone, since its words name the year of the run.
