# Gaps

## std's `http` reaches no proxy, and TLS costs every start

`web/web.ergo` runs `/usr/bin/curl`, for the reasons in `../content/web/GAPS.md`. A process for each file is what it costs. Seen at 5b4af7e2ab.

## std reads no web address

`Address` does what `new URL` does for the addresses that a page has. It refuses a host with letters past ASCII, which a browser writes in Punycode (`https://é.b/`), and passes on an address with `%` in its host or a host that is a number: curl reads those by its own rules. Smallest program: `import url` finds no package. Seen at 5b4af7e2ab.

## std reads no brotli and no zstd

So `web/coded.ergo` asks for gzip and deflate alone. Smallest program: `import brotli` finds no package. Seen at 5b4af7e2ab.

## std's `Gunzip` refuses what stands after the last member

`gzip` itself, zlib and Bun's fetch leave it out; `zlib.Gunzip` (`std/zlib/gzip.ergo`) fails with `BadGzip` or `Truncated` and does not tell where the last whole member ended. `gunzipped` in `web/coded.ergo` reads the members itself. Smallest program: `zlib.Gunzip(zlib.Gzip([]byte{}).Append(byte(0)), 9)`. Seen at 5b4af7e2ab.

## The compiler's inliner loses a type

`ergo test` of a package fails in the Go build with `ergoir: def: *main.builder is not main.builder` when a function with a `mut` receiver calls one that takes the receiver by value and that calls another such one. `../dom/build.ergo`: `insert` to `place` to `placeIn`. `place` and `placeIn` take `b mut builder` instead. Smallest program, by `ergo build` (`ergo check` finds nothing):

```ergo
type box { n int }

func one(b box) int { b.two(1) }
func two(b box, k int) int { b.n + k }

func three(b mut box) int {
	let to = b.one()
	b.n = to
	to
}

func main() {
	let mut b = box{n: 1}
	let _ = b.three()
}
```

Seen at 5b4af7e2ab.

## Known on this Mac

The native route refuses C calls on darwin, so the binary is built on the Go route.
