#!/bin/sh
# Builds bin/manna-ergo and links the compiled TypeScript manna beside it as
# bin/manna-ts, which answers the commands not ported yet.
#   ERGO_ROOT=<an Ergo checkout> scripts/ergo-build.sh [go|native]
#   ERGO=<a built ergo> scripts/ergo-build.sh
#   COMMIT=<short commit> scripts/ergo-build.sh    what `manna --version` names, not "dev"
# The TypeScript binary itself is `bun run --cwd packages/cli build`.
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
[ -n "${ERGO:-}" ] || : "${ERGO_ROOT:?the folder of an Ergo checkout with bin/ergo and bin/ergo-self}"
out="$root/bin/manna-ergo"
mkdir -p "$root/bin"
ln -sf ../packages/cli/bin/manna "$root/bin/manna-ts"
# The library that the embedding model runs in.
[ -e "$root/bin/data" ] || ln -sf ../packages/cli/bin/data "$root/bin/data"
rm -f "$out"
cd "$root/ergo"
if [ -n "${COMMIT:-}" ]; then
  trap 'echo dev >cmd/manna/commit.txt' EXIT
  trap 'exit 1' HUP INT TERM
  echo "$COMMIT" >cmd/manna/commit.txt
fi
case ${1:-go} in
go) "${ERGO:-$ERGO_ROOT/bin/ergo}" build -o "$out" ./cmd/manna ;;
native) ERGO_STD="${ERGO_ROOT:?the native build needs an Ergo checkout}/std" "$ERGO_ROOT/bin/ergo-self" build -o "$out" ./cmd/manna ;;
*) echo "usage: ergo-build.sh [go|native]" >&2; exit 2 ;;
esac
test -x "$out"
