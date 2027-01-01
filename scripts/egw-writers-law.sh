#!/bin/sh
# The law of the commands that write the writings' store: `manna egw add`,
# `remove`, `relink`, `catalog`, `download` and `sync` answer as the TypeScript
# CLI does, in Ergo alone. A fresh clone needs nothing built: this installs the
# packages where they are missing, and builds the compiler that
# ergo-toolchain.json pins unless ERGO names one.
set -eu
cd "$(dirname "$0")/.."
test -d node_modules || bun install --frozen-lockfile
exec bun parity/egw-writers-law.ts
