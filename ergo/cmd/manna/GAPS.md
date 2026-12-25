# Gaps

## A command cannot register itself

A package has no initialiser and nothing lists a package's values, so `commands.ergo` names all of them by hand. Seen at a866168bdf.

## A program cannot end with status 0 from inside a call

`os.Exit{Code: 0, Message: ""}` is `S108: 0 is not a os.Code`. So `asked` (`scripture.ergo`) and `read` (`reading.ergo`) give an `Option`, None when it has already answered. Seen at 5b4af7e2ab.
