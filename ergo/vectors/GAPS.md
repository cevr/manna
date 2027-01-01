# Gaps

Seen at 5b4af7e2ab, on an Apple M4 Pro.

## No vector instructions

A row's dot product is 256 products of signed bytes. The C the TypeScript CLI loads (`packages/core/native/vector-scan.c`, NEON or AVX2) multiplies 16 bytes with each pair of instructions; Ergo has nothing for it on either route. `modules/simd` holds plain byte loops, and its README says that a vector body returns when the native backend can emit one. The smallest program is the loop:

```ergo
func dot(a []int8, b []int8) int {
	let mut sum = 0
	for i in 0..a.Len() { sum += int(a[i]) * int(b[i]) }
	sum
}
```

`dot.ergo` does two products with each 64-bit multiplication instead, about half the time of the plain loop (29 against 57 ms a scan at best, in a probe), and stays four to five times slower than NEON on one core (`MEASURE.md`). Bounds checks are not what is left: built without any (`GOFLAGS=-gcflags=all=-B`), a scan on one task takes 30.7 to 33.2 ms at the median, and 31.7 to 32.3 ms with them. What would close it is an operation of std on two `[]int8`, or on a `fs.Text` and a `[]int8`, that gives the sum of the products as an `int`.

## `try f(try g(x))` in a loop over a sequence stops the Go compiler

`ergo check` passes and `ergo build` fails with `internal compiler error: non-monotonic scope positions`. Over a list it builds. `cmd/vector-scan/main.ergo` names the inner value first.

```ergo
import io

type Bad {}

type Worse {}

func inner(s string) string fails Bad { if s == "" { fail Bad } else { s } }

func outer(s string) string fails Worse { if s == "x" { fail Worse } else { s } }

func run() fails Bad | Worse needs io.Stdin | io.Stdout {
	for line in io.Stdin.Lines() { io.Stdout.Println(try outer(try inner(line))) }
}

func main() fails Bad | Worse needs Ambient {
	with context { io.Stdin: io.NewStdin(), io.Stdout: io.NewHost() } { try run() }
}
```

## A tuple pattern in a `for` is checked but not built

`for (a, b) in [](int, int){(1, 2)} { io.NewHost().Println("\(a+b)") }` in `main` passes `ergo check`, and `ergo build` refuses it: `1 function bodies fall back to the text path ... for-in pattern`. `Encode` (`artifact.ergo`) calls `numbered` five times instead.

## The native route refuses a resource captured by `tasks.Transform`

`ergo build` takes this and `ergo-self build` does not: `S108: held is captured by an escaping closure with no keeper released before its borrow ends`. `nearest` (`scan.ergo`) meets it, so the driver has no native image.

```ergo
import fs
import io
import tasks

type Held { file fs.Mapped, at int }

func total(held Held) int {
	let text = held.file.Text()
	let parts = tasks.Transform([]int{0}, 1, func(i int) int { int(text[held.at+i]) })
	parts[0]
}

func main() needs Ambient {
	let held = Held{file: fs.MapText("a"), at: 0}
	io.NewHost().Println("\(total(held))")
}
```

## Not gaps of this package

There is a memory map: `fs.MapFile`, which `Open` uses. The native route's other limits on this Mac (no C calls, Go modules not found) are in `../store/GAPS.md`.

## `fs.Stat` does not say when a file was last written

`fs.NewHost().Stat(path)` gives an `fs.Info` with no such field; `ReadEntry(path)` has `ModTime`, but of a link itself. So `writtenAt` (`build/build.ergo`) asks `Resolve` for the file first. Seen at 5b4af7e2ab.
