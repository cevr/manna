# Gaps

## std's `http` reaches no proxy, and TLS costs every start

So `web.ergo` runs `/usr/bin/curl` for its one request. std's client has no proxy setting and reads no `HTTPS_PROXY`, which the reference honours: with `HTTPS_PROXY=http://127.0.0.1:9`, any `http.Client` request goes direct. And a Go-route program that links TLS loads macOS's CoreFoundation and Security at every start (`otool -L`): Go's `net/http` in this binary cost each command, `--help` too, about 3 ms and 5 MB (`topics/MEASURE.md`). The native route has no TLS. Seen at a866168bdf.
