# Declared differences

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr; a manifest's fault in the original's words.
- Guard: `fails` steps compare the exit status and all that was printed before.

## A handbook that is written for the first time

- TypeScript: writes to the file's own name, so a run that is killed can leave a part of it.
- Ergo: a new file is made whole or not at all; one that is there is written over in place in both (`notes.Disk.Make`), and keeps its links and its creation date.
- Guard: the session that saves twice, and the one through a link that leads nowhere.

## The order of symbols in another script

- TypeScript: `localeCompare`, ICU's order of every script.
- Ergo: ICU's order for Latin letters, marks, digits and signs, and for `æ œ ß ø đ ð ł ħ`; other letters (`ŋ`, `ŧ`, `ı`, Greek, Hebrew), digits of other scripts (`٢`, `²`) and signs that take no room or are odd spaces (U+200B, U+FEFF, U+00A0) by code point.
- Guard: `ALetterSpelledAsTwoSortsAsThem`, `CompareIsLocaleCompare`.
