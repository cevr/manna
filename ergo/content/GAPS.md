# Gaps

## A `catch` after a parenthesised `if` checks clean and does not build

`(if a { f() } else { g() }) catch { … }` passes `ergo check`, then `ergo build` says `1 function bodies fall back to the text path … catch of a non-call`. `opened` (`sqlite/installed.ergo`) makes it a call. Seen at 5b4af7e2ab.
