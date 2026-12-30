#!/bin/bash
# The owner's ear check: a gentle chime plays in the verify-hymnal-one3 simulator for 8 s.
#   ./ear-check.sh            under sim-mute: you should hear nothing.
#   ./ear-check.sh --control  without sim-mute: you should hear the chime.
#                             The one unmuted path of this repository, for the owner's ear alone.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="${TMPDIR:-/tmp}/sim-mute-ear"
udid="$(xcrun simctl list devices | sed -n 's/.*verify-hymnal-one3 (\([0-9A-F-]*\)).*/\1/p' | head -1)"
[ -n "$udid" ] || { echo "no verify-hymnal-one3 simulator"; exit 1; }
mkdir -p "$out"
xcrun -sdk iphonesimulator swiftc -target arm64-apple-ios17.0-simulator -O "$here/simplay.swift" -o "$out/simplay"
sound="${SIM_MUTE_EAR_SOUND:-/System/Library/Sounds/Glass.aiff}"
play() {
  booted=0
  xcrun simctl list devices booted | grep -q "$udid" && booted=1
  [ "$booted" = 1 ] || { xcrun simctl boot "$udid"; xcrun simctl bootstatus "$udid" -b >/dev/null; }
  xcrun simctl spawn "$udid" "$out/simplay" "$sound" 8
  [ "$booted" = 1 ] || xcrun simctl shutdown "$udid"
}
export -f play
export udid out sound
if [ "${1:-}" = "--control" ]; then
  echo "CONTROL: no sim-mute. In a moment you should HEAR the Glass chime repeat for about 8 s."
  lockf -k /tmp/manna-ios-build.lock bash -c play
  echo "That was the control: you should have heard the chime."
else
  echo "MUTED: the Glass chime plays in the simulator for about 8 s under sim-mute. You should hear NOTHING."
  lockf -k /tmp/manna-ios-build.lock "$here/sim-mute" run -- bash -c play
  echo "Done. You should have heard nothing; the 'tapped peak' lines above are the chime the tap read instead."
fi
