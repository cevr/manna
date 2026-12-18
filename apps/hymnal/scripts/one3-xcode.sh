#!/bin/sh
x=/Applications/Xcode-27.2.0.app/Contents/Developer
if [ -z "$DEVELOPER_DIR" ] && [ -d "$x" ]; then
  DEVELOPER_DIR=$x
  export DEVELOPER_DIR
fi
exec "$@"
