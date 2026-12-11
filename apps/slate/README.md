# Slate

A macOS app that uses the iPhone as its camera (Continuity Camera, which the
Mac sees as a capture device), shows the live picture in a window, records,
and leaves each take as a .mov in the repository's `inbox/`. Built with One 3
(`one build --target macos`); the capture is a Swift package beside it.

## Build and run

```sh
bun run --filter @manna/slate build   # → apps/slate/.one/native/macos/Slate.app (behind /tmp/manna-ios-build.lock)
open apps/slate/.one/native/macos/Slate.app
bun run --filter @manna/slate check   # one check --target macos: JSX, CSS, imports and types
bun run --filter @manna/slate test    # the unit tests (state/)
bun run --filter @manna/slate drive   # the built app driven with its test source (below)
```

The build needs `one` 3 at `~/.local/bin/one` and Xcode. It writes the
repository it was built from into the app (`ONE_PUBLIC_SLATE_REPO`); the
default inbox is `<that repository>/inbox/`, which git ignores. The app is
signed ad hoc with `slate.entitlements` (camera, audio input), so macOS may
ask for the camera and the microphone again after a rebuild.

## First launch with the iPhone

1. iPhone and Mac on the same Apple ID, Wi-Fi and Bluetooth on both.
2. Lock the phone and set it near the Mac (on a stand, landscape, rear camera
   toward you).
3. Open Slate. macOS asks for the camera, then the microphone: allow both.
   Refused, Slate says so with the path: System Settings ▸ Privacy &
   Security ▸ Camera (and Microphone).
4. The iPhone's camera is picked when present; a choice you make in the
   Camera and Microphone rows is kept across launches.

Slate is one instance (`LSMultipleInstancesProhibited`, set by
`scripts/build.ts` after One's build, which then signs the app again ad
hoc): a second launch brings up the running one.

## The window

- The live picture, large. Without one it says why: no camera found, the
  iPhone not connected (with how to connect it), permission refused.
- ● Record starts a take; it turns into ■ Stop with the elapsed time. The
  meter beside it shows the microphone's level. A take starts only with
  2 GiB free on the inbox's disk; under that the window says how much is free.
- The camera's best format up to 3840×2160 at 30 fps, encoded HEVC (H.264
  where HEVC is refused) with AAC audio, in a .mov.
- Inbox: the folder takes go to; Change… picks another, kept across launches.
- The strip under it lists this session's takes: Play (in the window),
  Show in Finder, Move to Trash.

## Where takes go

A take is written to a hidden partial file in the inbox
(`.slate-<id>.partial.mov`) and renamed to
`<yyyy>-<mm>-<dd>-<hhmmss>-take-<nnn>.mov` only once the writer has
finished. The number is one past the highest take number in the folder, and a
rename never overwrites: a name some other file took first is passed over. A
take whose writer failed leaves nothing behind.

Quitting mid-take (Cmd-Q, or a SIGTERM) finishes the take before the app ends
and moves it to the name chosen when it began. The movie is written in
one-second fragments, so a take cut off with no chance to finish (a SIGKILL, a
crash, power loss) still reads up to its last second. Each partial has an owner: an
advisory lock (`flock`) on `<partial>.lock` beside it, held while its
writer lives and dropped by the kernel when that process ends however it
ends. At launch every partial left in the inbox whose owner is gone is
recovered (one whose lock is held is left exactly as it is): as a take named for when it began when it
reads as a movie, else moved to the Trash; never deleted, never left.
`state/takes.ts` is that rule; `state/takes.test.ts` holds it over seeded
runs.

After each take the camera and microphone are chosen again, so a device lost
mid-take gives way to one still connected.

## Code

- `native/slatecapture/`: the Swift package. `Capture.swift` is the module
  the app imports (devices, permission, record and stop, files, Finder);
  `Engine.swift` is the frame path: each video frame to the preview layer and,
  while recording, to an `AVAssetWriter`; each audio buffer to the meter and
  the writer. `SampleFeed.swift` is the test source, a movie played into the
  same frame path in real time. `Preview.swift` and `Player.swift` are the
  SwiftUI views the window shows.
- `state/`: `slate.ts` holds the window's atoms and acts, `devices.ts` the
  device choice (the remembered device, else the iPhone, else the first),
  `takes.ts` the inbox rule, `words.ts` what the window says.
- `ui/Slate.tsx`: the window. `routes/_desktop.ts` declares it.

## The drive

`scripts/drive.ts` launches the built app in the background (`open -g`)
with three variables a normal launch never sets: `SLATE_SAMPLE` (the
bundled `test/sample.mov` in place of the camera and microphone, so no
permission is asked), `SLATE_INBOX` (a scratch folder) and `SLATE_SCRIPT`
(`record:<ms>`, `hold:<ms>` to leave a take open, `quit`). It runs five
cases, each into its own scratch inbox: a take recorded and stopped; a quit
mid-take; a SIGTERM mid-take; a second instance launched on the inbox of a
take being recorded (it must leave the live partial as it is, and a second
`open -n` must start no other Slate); a SIGKILL mid-take and a relaunch. Each passes
when the inbox then holds exactly one take that ffprobe reads as a video and
an audio track, and no hidden file. Nothing plays through the speakers.
