# Gaps

## A command cannot register itself

A package has no initialiser and nothing lists a package's values, so `commands.ergo` names all of them by hand. Seen at a866168bdf.

## A program cannot end with status 0 from inside a call

`os.Exit{Code: 0, Message: ""}` is `S108: 0 is not a os.Code`. So `asked` (`scripture.ergo`) and `read` (`reading.ergo`) give an `Option`, None when it has already answered. Seen at 5b4af7e2ab.

## A package that is linked and not used costs every start

`manna verse` opens no socket. Since the search daemon's client is linked in, it takes 0.85 M more instructions than its limit in `bench/budgets.json`, 115 KB more peak and 11 more allocations. The smallest program is the socket behind a branch that is not taken:

```ergo
import net
import os

func main() needs os.Ambient {
	if len(os.NewHost().Args()) > 1 {
		let _peer = net.NewHost().DialUnix("/nonexistent") catch {
		case net.Denied, net.DialFailed, net.Unsupported:
			return
		}
	}
}
```

Against the same program with `os.NewHost().Pid()` in the branch and no `net`, each built, counted and run as the bench does, the least of 40 runs:

| Program       | Instructions, M | Peak, KB | Allocations | Binary, bytes |
| ------------- | --------------- | -------- | ----------- | ------------- |
| without `net` | 16.43           | 2786     | 302         | 1,642,786     |
| with `net`    | 18.23           | 2950     | 365         | 2,291,874     |

The allocations are the initialisers of Go's own packages, by `GODEBUG=inittrace=1`: `net` 23, `net/netip` 18, `internal/routebsd` 12, `internal/godebug` 7 and `dnsmessage` 6. A Unix socket needs none of them: `std/net` could open one by `syscall`'s `Socket`, `Connect` and `Bind`, and import Go's `net` for names and TCP alone. Not tried. Seen at 5b4af7e2abcd8ced70cd02e9bbf8e515fefcd812.
