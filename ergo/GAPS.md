# Gaps

What this port meets in Ergo at origin/main 869bd8f46a: where, and the smallest
program that shows it.

1. The native build is refused, so the Go-route binary ships. Every program that uses `exec` meets it (`typescript/binary.ergo`, `Replace`): the linker's libSystem list (`compiler/objfmt/machoexec.ergo`) lacks `_setrlimit`, which `compiler/nativert/ergo_exec_darwin.c` calls. Fixed at 698f2c4391, not yet on main. Shown by `import exec`, `import os`, `func main() needs os.Ambient { exec.NewHost().Replace(exec.New("/bin/echo", []string{"hi"})) catch { case _: } }`. The refusal's line is in `MEASUREMENTS.md`.
2. `ergo-self build` does not find the packages of a Go module, and exits 0 without writing a file: `import github.com/cevr/ergo/modules/sqlite/sqlite` in any `main` is `S104: unknown package "github.com/cevr/ergo/modules/sqlite/sqlite"`. `ergo build` finds it. No file here meets it yet; the first command that opens a store will.
3. `import go` (`ergo.bind/golang.org/x/text/unicode/norm/norm.ergo`): std has no Unicode normal forms, so `é` cannot be folded to `e`. Shown by `norm.NFD.String("é")`, which has no std spelling. No file uses the binding yet.
4. A command cannot register itself: a package has no initialiser and nothing lists a package's values, so `cmd/manna/commands.ergo` names all of them by hand.
5. `ergo get github.com/cevr/ergo/modules/sqlite@<commit>` waits minutes, then fails with `sum.golang.org ... 404 Not Found`, because the module is private; `GOPRIVATE='github.com/cevr/*'` is the workaround (`go.mod`).
6. No program with `extern c` builds natively on darwin/arm64, so `embed/ort/` is Go. A shared library, onnxruntime or libSystem's own `dlopen`, is `emit hosted: hosted is Linux's form: a darwin image binds libSystem through dyld already [lane E1]`. Shown by `extern c libc type cLib`, `extern c libc.dlopen func cOpen(path c.CString, mode int32) Option[cLib] fails c.InteriorNul needs c.Foreign` and one call of it.
7. The same with a static archive (`link c shim static shim.a`, one `int32` function of two): `emit ccall: darwin/arm64's C call is not emitted yet: Apple's arm64 ABI packs stack arguments and passes variadic ones on the stack [lane E1]`.
8. `extern c` binds a named symbol only, and cannot call through a C function pointer. onnxruntime exports one function and hands out the rest as a struct of pointers, so a native binding also needs a C shim or a declaration for such a call. `embed/ort/ort.go` does it with purego.
