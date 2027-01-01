#!/bin/sh
# The law of the commands that write the writings' store: `manna egw add`,
# `remove`, `relink`, `catalog`, `download` and `sync` answer as the TypeScript
# CLI does, in Ergo alone, from a clone with nothing built.
set -eu
exec sh "$(dirname "$0")/../parity/law.sh" --at-once=2 \
  --case=egw-local --case=egw-relink --case=egw-catalog --case=egw-supply
