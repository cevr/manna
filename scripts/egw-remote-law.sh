#!/bin/sh
# The law of the commands that search the library itself: `manna egw search
# --remote` and `manna egw study <subject>` answer as the TypeScript CLI does,
# in Ergo alone, from a clone with nothing built.
set -eu
here="$(dirname "$0")/.."
exec sh "$here/parity/law.sh" --at-once=2 --case=egw-remote
