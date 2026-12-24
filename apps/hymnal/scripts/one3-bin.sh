#!/bin/sh
one=$HOME/.local/bin/one
if [ ! -x "$one" ]; then
  echo "One 3 is not installed at $one: download https://onestack.dev/install.sh, read it, then run it with sh" >&2
  exit 1
fi
exec "$one" "$@"
