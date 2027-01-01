#!/bin/sh
# Installs the Ergo manna built from this checkout into a folder that needs no
# checkout: the program, a link to the TypeScript manna whose folder keeps the
# documents, the library that `find` runs its model with, and the stores that
# `init` installs from.
#   ERGO_ROOT=<an Ergo checkout> scripts/ergo-install.sh [--prefix DIR] [--link PATH] [--ts PATH] [--built FILE]
#     --prefix  the folder to install into (~/.local/share/manna)
#     --link    the link that is the manna command (the one on the PATH)
#     --ts      the compiled TypeScript manna (the one the command runs today)
#     --built   an Ergo manna already built, instead of building one
# It leaves the command as it is: it prints the line that switches it and the
# line that puts it back, and keeps both in DIR/SWITCH.md. The folder is swapped
# in whole; the install it replaces is kept as DIR.previous.
set -eu

fail() { echo "ergo-install: $1" >&2; exit 1; }
quoted() { printf "'%s'" "$(printf %s "$1" | sed "s/'/'\\\\''/g")"; }
clone() { cp -c "$1" "$2" 2>/dev/null || cp "$1" "$2"; }
# Puts each of two folders where the other is, in one step (renameatx_np, RENAME_SWAP).
swap() { /usr/bin/perl -e 'exit(syscall(488, -2, $ARGV[0], -2, $ARGV[1], 2) == 0 ? 0 : 1)' "$1" "$2"; }

root=$(cd "$(dirname "$0")/.." && pwd -P)
prefix=${HOME:?}/.local/share/manna link= ts= built=
while [ $# -gt 0 ]; do
  case $1 in --prefix | --link | --ts | --built) ;; *) fail "unknown argument $1" ;; esac
  [ -n "${2-}" ] || fail "$1 needs a value"
  case $1 in
  --prefix) prefix=$2 ;;
  --link) link=$2 ;;
  --ts) ts=$2 ;;
  --built) built=$2 ;;
  esac
  shift 2
done

mkdir -p "$(dirname "$prefix")"
prefix=$(cd "$(dirname "$prefix")" && pwd -P)/$(basename "$prefix")
for each in "$prefix" "$prefix.previous"; do
  if [ -e "$each" ] || [ -L "$each" ]; then
    [ ! -L "$each" ] && [ -f "$each/SWITCH.md" ] || fail "$each is there and is no manna install"
  fi
done

# The command as it is now, and what puts it back: before a switch its own
# target, after one the target that the install kept.
[ -n "$link" ] || link=$(command -v manna || echo "$HOME/.bun/bin/manna")
case $link in /*) ;; *) link=$PWD/$link ;; esac
old=
if [ -L "$link" ]; then
  old=$(readlink "$link")
  if [ "$old" = "$prefix/bin/manna" ]; then old=$(cat "$prefix/link-was"); fi
elif [ -e "$link" ]; then
  fail "$link is no link, so no command could put it back; name the link with --link"
fi

if [ -z "$ts" ]; then
  [ -n "$old" ] || fail "no manna is installed at $link; name the TypeScript binary with --ts"
  case $old in /*) ts=$old ;; *) ts=$(dirname "$link")/$old ;; esac
fi
ts=$(realpath "$ts") || fail "no TypeScript manna at $ts"
[ -f "$ts" ] && [ -x "$ts" ] || fail "$ts does not run"
[ ! -e "$(dirname "$ts")/manna-ts" ] || fail "$ts is an Ergo manna; name the TypeScript binary with --ts"

library=
for folder in "$root/packages/cli/data" "$(dirname "$ts")/data" "$(dirname "$ts")/../data"; do
  file=$folder/onnxruntime/libonnxruntime.1.dylib
  if [ -z "$library" ] && [ -f "$file" ]; then library=$file; fi
done
[ -n "$library" ] || fail "no onnxruntime library: build the TypeScript manna (bun run --cwd packages/cli build)"

if [ -z "$built" ]; then
  COMMIT=$(git -C "$root" rev-parse --short HEAD) "$root/scripts/ergo-build.sh" >&2
  built=$root/bin/manna-ergo
fi

# What killed installs left; the process id in a name says whether its install still runs.
for left in "$prefix".new.*; do
  if [ -d "$left" ] && ! kill -0 "${left##*.}" 2>/dev/null; then rm -r "$left"; fi
done

new=$prefix.new.$$
trap 'rm -rf "$new"' EXIT
trap 'exit 1' HUP INT TERM
mkdir "$new" "$new/bin" "$new/data" "$new/data/onnxruntime"
clone "$built" "$new/bin/manna"
chmod 755 "$new/bin/manna"
ln -s "$ts" "$new/bin/manna-ts"
clone "$library" "$new/data/onnxruntime/libonnxruntime.1.dylib"
# The stores that `manna init` installs from, where the TypeScript build ships them.
for name in webster.db webster.manifest.json webster1828-LICENSE.txt webster1828-NOTICE.md topics.db; do
  for folder in "$(dirname "$ts")/data" "$(dirname "$ts")/../data"; do
    if [ ! -e "$new/data/$name" ] && [ -f "$folder/$name" ]; then clone "$folder/$name" "$new/data/$name"; fi
  done
done
printf %s "$old" >"$new/link-was"

switch="ln -sfn $(quoted "$prefix/bin/manna") $(quoted "$link")"
if [ -n "$old" ]; then back="ln -sfn $(quoted "$old") $(quoted "$link")"; else back="rm $(quoted "$link")"; fi
cat >"$new/SWITCH.md" <<END
# manna in Ergo, installed

Built from commit $(git -C "$root" rev-parse --short HEAD). It keeps the documents above the folder of the TypeScript manna:
$ts

Make this the manna command:

    $switch

Put back the one from before:

    $back
END

"$new/bin/manna" --help >/dev/null || fail "the new manna does not run; nothing was changed"
"$new/bin/manna-ts" --version >/dev/null || fail "$ts does not run; nothing was changed"

if [ -d "$prefix" ]; then
  swap "$new" "$prefix" || fail "$prefix could not be replaced; nothing was changed"
  if [ -d "$prefix.previous" ]; then swap "$new" "$prefix.previous"; else mv "$new" "$prefix.previous"; fi
else
  mv "$new" "$prefix"
fi

echo "installed: $prefix"
echo "switch:    $switch"
echo "put back:  $back"
