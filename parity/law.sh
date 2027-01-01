#!/bin/sh
# The whole proof of one ported command, from a clone with nothing built:
#   sh parity/law.sh --case=egw-vectors
# It installs the packages where there are none; law.ts does the rest.
set -eu
cd "$(dirname "$0")/.."
[ -d node_modules ] || bun install --frozen-lockfile
exec bun parity/law.ts "$@"
