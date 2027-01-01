# Gaps

## `tasks.Transform` takes no function without a result

`tasks.Transform([]int{1}, 1, func(at int) { let _ = at })` in `main` passes `ergo check`; `ergo build` ends with `S109: internal compiler error: a std function parameter returns [B error] for 0 Ergo results`. So `each` (`supply.ergo`) gives back a number that nobody reads. Seen at 5b4af7e2ab.

## std's `archive` reads a zip only whole

It refuses a zip for one damaged file, where the original finds that file out when its chapter's turn comes, and has earlier chapters staged by then. So `zip.ergo` reads the list of files and unpacks one at a time. Seen at 5b4af7e2ab.
