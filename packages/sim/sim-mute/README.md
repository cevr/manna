# sim-mute

Keeps the iOS Simulator's sound off this Mac's speakers while the simulated app still plays. It is one Swift file behind a small script, `sim-mute`, and needs macOS 14.2 or later and Xcode. It installs no driver and asks for no admin password.

**You do not start it by hand.** Every path of this repository that starts a simulator, or something in one, holds the mute itself and starts nothing when it cannot: `@manna/sim` (`../src/mute.ts`, so each app's `sim` script and the hymnal's `scripts/follow.ts`, `sticky.ts` and `readout.ts`), the hymnal's pilot (`apps/hymnal/tools/ios-mute.ts`) and its `ios` script. The gate's `sim-quiet` leg (`packages/scripts/src/sim-quiet.ts`) fails on a file that starts one any other way. The only unmuted path is the ear check's control run, below.

It uses a Core Audio process tap (`AudioHardwareCreateProcessTap`). The tap's `CATapDescription` has `muteBehavior = .muted`, and it covers every audio process of the Simulator: the Simulator app, the CoreSimulator services (`SimAudioProcessorService`), and each process under a simulated device's `launchd_sim`. A simulated app is a host process, and it plays straight to Core Audio itself. An aggregate device built on the tap alone reads it, so the tap still sees what the Simulator plays.

## The first run asks you once

The first hold may make macOS ask whether the program that started it (your terminal, or the app an agent runs in) may record this computer's audio. Press **Allow**: the tap reads the Simulator's sound to keep it off the speakers, and writes none of it anywhere. macOS remembers the answer. If you refused, turn that program on under System Settings, Privacy & Security, Screen & System Audio Recording, and start the run again; until then a run that macOS gives no tap says so in one line and starts nothing.

The first run after a change to `sim-mute.swift` also builds it, which takes a few seconds. The build is kept by the source's hash in the user's cache folder (`getconf DARWIN_USER_CACHE_DIR`, `manna-sim-mute`), so every checkout shares it.

## Use

```sh
sim-mute hold <simulator>             # returns once the simulator (its name or UDID, or `any`) is muted; the mute outlives the command
sim-mute release <simulator>          # ends that mute once the simulator is shut down, with the peak of the whole run
sim-mute list                         # the default output, the taps and aggregate devices that exist now
sim-mute clean                        # removes taps and devices left by a sim-mute that was killed with SIGKILL
sim-mute run -- <command> [args...]   # mutes the Simulator while one command runs; exits with its code
sim-mute probe                        # the processes it would tap, then 3 s of the peak it reads (no mute)
sim-mute meter [s]                    # every process's stream to the default output, read before any mute
```

`hold` starts a holder, a process of its own that no signal to the run reaches, and returns only once its tap exists. The mute then lasts as long as the simulator is booted, since the app plays on between commands and after a run that was killed. The holder ends at `release`, or by itself 30 s after its simulator went down, or after an hour in which it was never booted. `release` waits until the simulator has stayed down for 3 s, since a driver's daemon can boot it again to finish what a stopped run asked; if it is still booted, `release` says so, keeps the mute and exits 3.

Holds are safe together. There is one holder for each simulator, and a second `hold` of it joins the first. Holders of two simulators, and a `run` around either, each have a tap of their own: every tap mutes every simulator, so the last to end is the one that lets sound out again, and by then its simulator is down.

A holder and a `run` watch the list of Core Audio processes and retarget the tap at any Simulator process that starts later, and make the tap again if Core Audio dropped it. Each second in which sound flows logs `tapped peak=…`, to the terminal for `run` and for a holder to `<simulator>.log` in the same cache folder. `run` passes SIGINT, SIGTERM and SIGHUP to its command, then ends its tap.

SIGKILL cannot be caught, so a sim-mute killed with it leaves its muting tap: the Simulator stays silent, and the next `hold`, `run` or `clean` removes the tap and prints `removed stale tap 'sim-mute <pid>', left by a sim-mute that was killed (SIGKILL)`. To clean up at once, run `sim-mute clean`. Taps and devices are named `sim-mute <pid>`, and only those whose process is gone are removed.

## What is proven, and what only the ear can prove

Core Audio offers no reader after the mute is applied. Three readers all report the muted process's sound unchanged: a system-wide tap (`stereoGlobalTapButExcludeProcesses: []`), a tap of the default output's stream, and ScreenCaptureKit's system audio. The output device keeps running too. So with no loopback driver, no program can show that nothing reaches the speakers. Only a listener can. Run the ear check, which takes about 10 s:

```sh
./ear-check.sh            # a gentle chime plays in verify-hymnal-one3 under sim-mute: expect silence
./ear-check.sh --control  # the same chime without sim-mute: expect to hear it
```

`--control` is this repository's one opt-out from the mute, for the owner's ear alone. `SIM_MUTE_EAR_SOUND=<file>` swaps the chime for another file, for example an inaudible tone to dry-run the script. `simplay.swift` is the tiny iOS-simulator player the check spawns with `xcrun simctl spawn`.
