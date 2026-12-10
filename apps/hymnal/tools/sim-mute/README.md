# sim-mute

Keeps the iOS Simulator's sound off this Mac's speakers while the simulated app still plays. It is one Swift file and needs macOS 14.2 or later. It installs no driver and asks for no admin password.

It uses a Core Audio process tap (`AudioHardwareCreateProcessTap`). The tap's `CATapDescription` has `muteBehavior = .muted`, and it covers every audio process of the Simulator: the Simulator app, the CoreSimulator services (`SimAudioProcessorService`), and each process under a simulated device's `launchd_sim`. A simulated app is a host process, and it plays straight to Core Audio itself. An aggregate device built on the tap alone reads it, so the tap still sees what the Simulator plays.

## Build

```sh
swiftc -O sim-mute.swift -o "$TMPDIR/sim-mute"
```

## Use

```sh
sim-mute run -- <command> [args...]   # mutes the Simulator while the command runs; exits with its code
sim-mute probe                        # the processes it would tap, then 3 s of the peak it reads (no mute)
sim-mute list                         # the default output, the taps and aggregate devices that exist now
sim-mute clean                        # removes taps and devices left by a sim-mute that was killed with SIGKILL
sim-mute meter [s]                    # every process's stream to the default output, read before any mute
```

`run` watches the list of Core Audio processes. It retargets the tap at any Simulator process that starts later: a simulator booted or an app launched after `run` began. Each second it logs `tapped peak=…` while sound flows, and it prints the peak for the whole run at the end. If `run` gets SIGINT, SIGTERM or SIGHUP, it passes the signal to the command and then destroys the tap and the device. SIGKILL cannot be caught. In that case the muting tap stays, so the Simulator stays silent until the next `run` or `clean` removes it. Taps and devices are named `sim-mute <pid>`, and each run starts by sweeping the ones whose process is gone. `--pid <n>` mutes another process as well.

## What is proven, and what only the ear can prove

Core Audio offers no reader after the mute is applied. Three readers all report the muted process's sound unchanged: a system-wide tap (`stereoGlobalTapButExcludeProcesses: []`), a tap of the default output's stream, and ScreenCaptureKit's system audio. The output device keeps running too. So with no loopback driver, no program can show that nothing reaches the speakers. Only a listener can. Run the ear check, which takes about 10 s:

```sh
./ear-check.sh            # a gentle chime plays in verify-hymnal-one3 under sim-mute: expect silence
./ear-check.sh --control  # the same chime without sim-mute: expect to hear it
```

`SIM_MUTE_EAR_SOUND=<file>` swaps the chime for another file, for example an inaudible tone to dry-run the script. `simplay.swift` is the tiny iOS-simulator player the check spawns with `xcrun simctl spawn`.

The first `run` may make macOS ask for audio-recording permission, once, for the program that started it (the terminal).
