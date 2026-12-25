# Gaps

## The native route does not find the packages of a Go module

`store.ergo` meets it, so the native image of this port is refused: `import github.com/cevr/ergo/modules/sqlite/sqlite` in any `main` is `S104: unknown package "github.com/cevr/ergo/modules/sqlite/sqlite"` from `ergo-self build`. `ergo build` finds it. Seen at 5b4af7e2ab.

## SQLite's native binding builds on no Mac

So `store.ergo` takes the Go driver, `modernc.org/sqlite`, on the Go route. That import is the only one in the port, so the binding (`modules/sqlite/native/sqlite`) replaces the driver there. Any `extern c` shows the refusal: `extern c libc.getpid func pid() int32 needs c.Foreign`, called from `main`, is `native route refused` by `ergo-self build`. The driver took the binary from 1.8 to 7.3 MB. Seen at 5b4af7e2ab.

## An or-pattern cannot read a field that its cases share

Five cases of `sql.Failure` have a `Message`, but in `case sql.Closed as e, sql.Other as e:`, `e.Message` is `S104: sql.Failure has no field or method Message`. `unavailable` names each case. Seen at 5b4af7e2ab.

## `ergo get` of the private module fails

`ergo get github.com/cevr/ergo/modules/sqlite@<commit>` waits minutes, then fails with `sum.golang.org ... 404 Not Found`, because the module is private. `GOPRIVATE='github.com/cevr/*'` is the workaround (`go.mod`). Seen at a866168bdf; not asked again since, as it needs the network.
