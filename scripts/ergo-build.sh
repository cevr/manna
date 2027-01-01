#!/bin/sh
# Builds bin/manna-ergo and links the compiled TypeScript manna beside it as
# bin/manna-ts, which answers the commands not ported yet.
#   ERGO_ROOT=<an Ergo checkout> scripts/ergo-build.sh [go|native]
# The TypeScript binary itself is `bun run --cwd packages/cli build`.
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
: "${ERGO_ROOT:?the folder of an Ergo checkout with bin/ergo and bin/ergo-self}"
out="$root/bin/manna-ergo"
mkdir -p "$root/bin"
ln -sf ../packages/cli/bin/manna "$root/bin/manna-ts"
# The library that the embedding model runs in.
[ -e "$root/bin/data" ] || ln -sf ../packages/cli/bin/data "$root/bin/data"
rm -f "$out"
cd "$root/ergo"
case ${1:-go} in
go) "$ERGO_ROOT/bin/ergo" build -o "$out" ./cmd/manna ;;
native) ERGO_STD="$ERGO_ROOT/std" "$ERGO_ROOT/bin/ergo-self" build -o "$out" ./cmd/manna ;;
*) echo "usage: ergo-build.sh [go|native]" >&2; exit 2 ;;
esac
test -x "$out"
