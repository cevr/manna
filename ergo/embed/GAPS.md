# Gaps

## The native route calls no C on this Mac

So `ort/` is Go. A shared library, onnxruntime or libSystem's own `dlopen`, is `emit hosted: hosted is Linux's form: a darwin image binds libSystem through dyld already [lane E1]`; a static archive (`link c shim static shim.a`, one `int32` function of two) is `emit ccall: darwin/arm64's C call is not emitted yet: Apple's arm64 ABI packs stack arguments and passes variadic ones on the stack [lane E1]`. Seen at 869bd8f46a.

```ergo
extern c libc type cLib

extern c libc.dlopen func cOpen(path c.CString, mode int32) Option[cLib] fails c.InteriorNul needs c.Foreign

func main() fails c.InteriorNul needs c.Foreign { let _ = try cOpen(try c.NewCString("/usr/lib/libz.dylib"), 2) }
```

## `extern c` cannot call through a C function pointer

It binds a named symbol only. onnxruntime exports one function and hands out the rest as a struct of pointers, so a native binding also needs a C shim or a declaration for such a call. `ort/ort.go` does it with purego. Seen at 869bd8f46a.
