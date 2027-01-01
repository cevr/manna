# Declared differences

## `osascript` that fails

- TypeScript: for all but `slides list`, its exit status is not looked at. A script that Keynote refused (no permission, Keynote not installed) prints an empty line and ends with status 0, as if the deck were made.
- Ergo: `manna: osascript ended with status 1: …` and status 1.
- Guard: `AScriptThatEndsBadlyHasFailed` in `ergo/notes`, whose `Osascript` runs these scripts too.
