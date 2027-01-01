# Gaps

Seen at 5b4af7e2ab.

## A resource cannot sit in `sync.Deferred`

Tasks that want one model wait for the task that loads it, and a `sync.Deferred` cannot hold it, since a resource has one owner. So `parts/resident.ergo` has one task that owns the model and the indexes and answers the questions of a queue.

```ergo
import net
import sync

func main() {
	let held = sync.NewDeferred[net.UnixConn]()
}
```

`NewDeferred cannot take net.UnixConn as its T: T is not marked own, so it binds plain data only`.
