# Gaps

## A folder is read in one order only

`fs.ReadDir` sorts, and the original takes the disk's order. No call gives that: `fs.NewHost().ReadDir(folder)`. It shows in `messages link`, which prints its files as it finds them, and in `readings list` for two files of one chapter. Seen at ergo-main-651.

## A row of capabilities has no name

`noting` in `cmd/manna/notes.ergo` and each closure given to it spell out `notes.AppleScript | notes.Files | io.Stdout | io.Stderr`. `type Noting = A | B` is a union of values. Seen at ergo-main-651.

## The native image

It is refused as in `store/GAPS.md`: no C call on darwin, and no packages of a Go module. An image that starts a program, as these commands start `osascript`, has besides been seen to spin or crash on arm64. This port ships on the Go route.
