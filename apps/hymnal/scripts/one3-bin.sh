#!/bin/sh
set -e
here=$(cd "$(dirname "$0")" && pwd)
version=$(cat "$here/one3-version")
prefix=$HOME/.local/share/one3/$version
one=$prefix/bin/one
if [ ! -x "$one" ]; then
  ONE_VERSION=$version ONE_CLI_PREFIX=$prefix ONE_NO_MODIFY_PATH=1 sh "$here/one3-install.sh" >&2
fi
exec "$one" "$@"
