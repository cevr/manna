---
name: verify-hymnal
description: >
  Launch, check and drive the hymnal app (apps/hymnal, One: React Native on
  iOS and react-native-web) as a reader does, and keep the proof. Use to run
  the hymnal on its own iOS simulator (verify-hymnal) or in a headless
  browser, to open a hymn by deep link or route, to tap and scroll the hymn
  list, a hymn, the player, search or settings, or to check a hymnal change
  in the real app before review or merge.
---

# Verify the hymnal

The hymnal is one One app (README of `apps/hymnal`): the same tree runs on
iOS from a Debug build that loads its JavaScript from a dev server, and on
the web from that dev server. Both launch models go through one helper,
`apps/hymnal/scripts/sim.ts`, an Effect CLI that prints one JSON line per
command. It is the shared driver `@manna/sim` (`packages/sim`) run with the
hymnal's values, `apps/hymnal/scripts/sim-app.ts`:

- **iOS** (the default): the simulator named `verify-hymnal` (created when
  missing, never another one), a Debug build of this checkout installed on
  it, the dev server on a port of 8270-8279.
- **Web**: the same dev server, driven in a muted headless browser through
  `agent-browser`.

The sound is muted by itself on both: every `sim` command, the pilot
(`apps/hymnal/tools/ios-pilot.ts`) and the scripts below hold the simulator off
the Mac's speakers before they start anything, for as long as it is booted, and
fail as `MuteRefused` when they cannot. Wrap nothing by hand, and reach the
simulator only through them.

Start a simulator, or an app in one, only through `packages/sim`'s driver (`packages/sim/src/mute.ts`) or the hymnal's `apps/hymnal/tools/ios-spawn.ts`: no check catches a new script that starts one any other way, and it plays aloud.

The first run on a Mac may bring macOS's one audio-recording question
(`packages/sim/sim-mute/README.md`, which also has the owner's ear check).

**Not covered:** a simulator booted by hand, and an app launched by hand, with
no tool of this repository (`simctl`, `agent-device` or Argent typed in a
terminal or called as an agent's tool, Xcode, the Simulator app). It plays
through the Mac's speakers unless a hold is up. Hold one first with one
command, from the repo root; it lasts until that simulator is shut down:
`packages/sim/sim-mute/sim-mute hold <simulator>`.

**The disk.** iOS's PosterBoard writes about 150 MB more into a simulator at
each boot unless its own setting stops it (`packages/sim/README.md`, The
poster store). `sim boot` sets it on `verify-hymnal`. The pilot boots
`verify-hymnal-one3` by its own code and does not set it: that simulator
keeps the setting it was given until it is erased, or deleted and made again,
or its iOS runtime is updated. After any of these, set it again with one
command, from the repo root:
`lockf -k /tmp/manna-ios-build.lock bun run --cwd packages/sim posters verify-hymnal-one3`.
`sim doctor` on iOS names each simulator without it in `detail.postersUnset`.

Never drive the owner's preview (ports 8191 and 8095) or the owner's
iPhone, and never boot, erase or drive another unit's simulator.

Run every command from the repo root. `RUN` names this run
(`hymnal-<topic>`), `EVIDENCE=$PWD/tmp/verify/$RUN` is its proof folder
(`tmp/` is git-ignored), and `PORT` is a free port of 8270-8279. The
helper keeps the drive's session in session.json under tmp/verify-hymnal; one
drive at a time per checkout, or give each its own `--state <dir>`.

## Launch

1. Work in a worktree of the commit under test. The helper refuses the
   warm main checkout (`/Users/cvr/Developer/personal/manna`, and
   `/workspaces/bible-tools` on the Workbox) with `WarmCheckout`, before it
   reads any argument: never drive or `bun install` there. In the worktree,
   `bun install --frozen-lockfile` once, and again only when `bun.lock`
   changed.
2. Check the host first: a 1-minute load at most 12 (`sysctl -n vm.loadavg`),
   swap below 8 GB (`sysctl -n vm.swapusage`) and at least 10 GB free
   (`df -h /System/Volumes/Data`). A cold iOS build takes about 15 minutes
   and some GB of disk in the app's generated ios folder (git-ignored).
3. Boot. It starts the dev server (`one dev`, its output in
   `$EVIDENCE/server.log`) and, on iOS, boots `verify-hymnal` and points the
   app at the server:

   ```bash
   bun run --cwd apps/hymnal sim boot --platform ios --port $PORT --out "$EVIDENCE"
   ```

   Ready is `{"ok":true,"command":"boot",…,"detail":{"udid":…,"port":…,"serverPid":…}}`
   once the server answers. `--platform web` opens the app's `/` in the
   browser instead. The server runs in a session and process group of its
   own, so it outlives a short shell call that ran `boot`: no long-lived
   shell need hold it, and only `sim down` stops it.

4. iOS only, build and install this checkout's app:

   ```bash
   bun run --cwd apps/hymnal sim install --prebuild
   ```

   It runs `prebuild:native` (with `--prebuild`, or when the app's generated
   ios folder is missing): `one prebuild`. One checks its SDK bindings against
   both the device and simulator SDKs (onejs/one#991). The helper adds the
   `hymnal` URL scheme to that folder's Info.plist (git-ignored),
   builds Debug for the simulator (arm64 only), installs, launches, and
   waits for `label=Hymns`. The build log is `$EVIDENCE/build.log`. Leave
   `--prebuild` off while that folder is fresh: the build after the
   first is incremental. Pass it again when the folder's `build` was
   removed: it holds the codegen pod install wrote, and a build without it
   fails with "Build input file cannot be found". `--app <Hymnal.app>` installs a given build instead
   (a copy, the scheme added, signed ad hoc).

## Doctor

Before the first drive, and again after any surprising result:

```bash
bun run --cwd apps/hymnal sim doctor
```

It is read only. It prints `detail` with `head` (the commit the checkout is
at: compare it with the commit under test), `audioHolders` (lines of
`pmset -g assertions` that hold audio out), `load`, `cores` and
`timingsHold`; when `timingsHold` is false, no timing of this drive claims
anything. Or it fails with `Unhealthy` naming the first check that does not
hold: `server-pid` (the recorded `sim serve` runs: its pid still holds the
start time `boot` recorded, `serverStarted` in the session file; a legacy
session, an older `sim`'s with no start time, fails it, so run `sim down`
and boot again), `port-owner` (the port
is held by that process or a child of it), `server-answers` (the server
answers), `server-log` (no failure line in `server.log` or in the
server's error output `server.err.log`, where a page the server fails to
render goes while it still answers 200), and on iOS
`native-source` (the app's log since boot holds no refusal by its latest
process of a native source the installed build lacks, One's "…; rebuild
the app": run `sim install`) and `posters` (the simulator keeps the setting
that stops PosterBoard from filling the disk: run `sim boot` again after
`sim down`); on iOS a simulator that is not booted fails
as `SimulatorDown`.

## Drive

The feature files write `bun run --cwd apps/hymnal sim` as `sim`. Run a feature as its journey, in one call:
`sim journey <feature> [--skip-video]`. It decodes `features/<feature>.journey.json`, records
`video/<feature>.mp4` (none with `--skip-video`), and runs each step: its action, its expects, then its
receipts (`$EVIDENCE/snapshots/` and `$EVIDENCE/shots/`, named `<feature>-<nn>-<step>`). It prints one JSON line per step and a
summary, appends every line to `$EVIDENCE/results.jsonl`, and stops at the first failed step, which the
summary names in `failedStep` and `failedName`. `--no-shots` keeps each step's snapshot alone and takes
no video, for a drive under a no-screenshot rule. `sim journeys README.md` plays every journey in the
order of [features/README.md](features/README.md)'s `**Journeys in order:**` lines, with chords off and the tab `Sections`
written to the stored settings first, with no screenshot and no video, and names each failed journey's
first failed step and the journey before it (`packages/sim/README.md`, Journeys in order). The journeys:

- [features/about.journey.json](features/about.journey.json), [features/browse.journey.json](features/browse.journey.json), [features/chords-and-capo.journey.json](features/chords-and-capo.journey.json),
  [features/feel.journey.json](features/feel.journey.json), [features/follow.journey.json](features/follow.journey.json), [features/hymn-list.journey.json](features/hymn-list.journey.json),
  [features/hymn-reader.journey.json](features/hymn-reader.journey.json), [features/player.journey.json](features/player.journey.json), [features/search.journey.json](features/search.journey.json),
  [features/settings.journey.json](features/settings.journey.json).

Each journey's first step is a relaunch, so it starts on the home list at its top with only the stored
choices kept, whatever ran before it (a journey that opened `/` first failed after `hymn-list`, which
leaves the list screens down). A journey that starts on a hymn relaunches in a step `start` that waits
for the tab row, then opens its link. `apps/hymnal/scripts/sim/targets.test.ts` names a journey whose
first step is no relaunch.

For the held seek, the development-only silent fixture (`hymnal://probe/scrub`)
and the reader's own (a hold on a playing hymn's words; no button), use
[features/scrub.md](features/scrub.md): thirteen by-hand numeric rows, no journey.
Their numeric/boolean-only receipts (indexes, targetMs, `Position`, rects,
marker presence, offered actions, page number) replace the Evidence section's
video, snapshot and screenshot defaults; keep no raw trees, console or corpus
text. The rows the held seek touches in other features (`reader-scroll`,
`reader-pager`, `reader-back`, `chords-tap`, `follow-hand`, `follow-seek`,
`follow-stanzas`, `player-seek-bar`, `player-seek-tap`) are run in their
focused by-hand portions under the same exception, with Sound and `Sounds and
haptics` read and off before each Play.

The recipe beside each says what to read in its receipts and which steps stay by hand
([features/README.md](features/README.md)). A by-hand step is one `sim` command:

- `sim open <link> --expect <target>`: `hymnal://hymns/100` on iOS, `http://127.0.0.1:$PORT/hymns/100` on
  the web. On iOS it answers the "Open in “Hymnal”?" prompt with Open (`detail.prompts`).
- `sim tap <target>`, `sim fill <target> <text>`, `sim back`, and
  `sim scroll <target|screen> <up|down|left|right>`. On iOS a scroll pans inside the frontmost scroll view
  that scrolls that way (the last in the tree), or, when a later view lies where that pan would start
  (a sheet over the page), in that view, even when its content fits, so it finds the sheet at its end
  and never pans the page the tree still lists under it,
  never from a fixed header or footer around it, waits for the pan's fling to bring the content to rest
  (so the next tap lands on still content), and checks that same view's content moved (a hymn
  page's pager shares the page's frame and is never taken for it):
  `detail.motion` is `moved`, `unmoved` (at the content's end) or `gone` (no scroll view of that frame
  shows any more: a sheet the pan closed), or `ScrollStuck` when a pan moved nothing while the view
  hides more. In a journey, a scroll whose view is gone fails a `shows` expect that then does not show
  as `ScrollGone`, naming the lost view, not as a missing target. A target scroll pans until the target's centre is on screen, inside each scroll view that holds it (a row past a sheet's top edge is clipped, not shown), and hittable
  (`detail.passes`), else `TargetMissing`.
- `sim read [name] [--id <testID>]… [--label <name>]…` (iOS) reads the screen as numbers, never words:
  for each asked testID (a trailing `*` reads every id it begins) and name, its nodes' frames, states
  (`shown`, `hittable`, `checked`, …) and value digits, with the count of each node type, in
  `$EVIDENCE/reads/<name>.json`; `detail` holds the counts (`id=<asked>`, `label=<asked>`). It is the
  shared driver's (`packages/sim/src/screen.ts`); `apps/hymnal/scripts/readout.ts` adds the hymnal's
  silent switches, page, play button and paced press over the same nodes.
- `sim gesture pan <from> <dx> <dy> [--ms 900]` pans from a target's centre. From `id=dial-key`,
  `dx -52` at 900 ms turns one detent; 300 ms glides past two; 1500 ms stops surest.
- **A page turn** is a pan mid-screen: `sim gesture pan 332,437 -262 0 --ms 400` turns a hymn page on,
  `sim gesture pan 70,437 262 0 --ms 400` back. Never `sim scroll screen right` or `left`:
  agent-device's scroll drags with its controlled-scroll profile, which the pager at times does not
  take (the page stays; 2 of 7 on 2026-11-12), where the same drag as a pan turned 8 of 8. The
  journey check `apps/hymnal/scripts/sim/targets.test.ts` refuses a sideways `scroll screen`.
- `sim gesture edge-pan` is the back pan from the screen's left edge.
- `sim gesture pinch <at> <scale>` pinches two fingers about a point (`x,y`) or a target's centre: a scale
  below 1 closes the fingers (a pinch in), above 1 spreads them, at most 4. agent-device sets the pinch's
  speed, so there is no `--ms`. On iOS the home list has no testID in the tree: pinch it at a point
  (`200,450`).
- `sim hold <target> [--ms 900] [--settle 10]`: the press lands 5 to 9 s after it returns, so `--settle`
  waits; leave 10 s between two holds, or they read as one. `sim relaunch` starts the app afresh.
- A target is `label=<accessible name>` or `id=<testID>`, matched whole. Where a name matches twice, put
  the role first: `role=link label=100, Great Is Thy Faithfulness`, `role=button label=Search`. Name a
  target, never a coordinate or a style; the edge pan, a page turn (the pager's pages repeat every name
  and id), and a pinch where no target covers the place, alone start at a point. Every target a journey
  names is one the app can draw (its source, its compiled hymns and topics, or iOS's own: the journey
  check `targets.test.ts`), so a renamed testID or label fails the gate first.
- Reach a state the way a reader does: a tap, a scroll, a deep link the app answers. Never write the
  app's storage or call its atoms to get there.

## Tool notes

What the drivers do that a step does not show:

- **The first open after a relaunch lands on the home list.** `sim open` and a journey's open terminate
  the app and open once more on iOS `TargetMissing` (`detail.retried`), never a third time, unless
  `--no-relaunch` (a journey open's `relaunch: false`) asks them to fail it as it is. The second open
  hands the link over only once the home list's `label=Hymns` shows: a link given while the app's
  JavaScript still loads is dropped. So a first open right after `sim relaunch` takes about 40 s.
- **The pod hermesc.** `sim boot` points the dev server at the checkout's own `hermes-compiler`
  (`detail.hermesc`); a red box "native iOS dev bytecode needs the pod hermesc" means it did not.
- **`label=Key` matches two elements** while chords are on (the bar's button and the word inside it):
  tap `id=key-button`.
- **The follow checker's `TIMING`** (`apps/hymnal/scripts/follow/samples.ts`) lets a mark sit 1500 ms
  from its line's span and assumes a snapshot of about 1 s. When a snapshot takes 2 s (a loaded host),
  `adrift` is a coin toss: read the snapshot's time in the JSON, and claim `adrift` only from a run
  whose snapshots take about 1 s.
- **The web client** (D3): run [Web client](features/web-client.md) after `sim boot --platform web`,
  before any web step. Server HTML alone can satisfy `sim open hymns/100 --expect "label=Stanza 1"`:
  also prove hydration, a home row click and Open player → Reading, with no route-error overlay or raw
  RNW CommonJS requests, by the recipe's numeric and boolean proof; keep hymn words out of evidence.
- **Frame readers** of a journey's video, from the repo root, print one line per frame and read no
  words: `bun .claude/skills/verify-hymnal/scripts/bartop.ts <video.mp4> [from] [to]` prints the bar's
  height in points (its top hairline, the 3x screen of an iPhone 17 Pro);
  `bun .claude/skills/verify-hymnal/scripts/knob.ts <video.mp4> [from] [to]` prints the seeker knob's
  centre `x` while the bar stands tall. Fit the knob's `x` to the clock to prove the seeker moves on
  time (`player-spring`, `chords-sound`).
- **The numeric readout** reads the tree as numbers, never words, from `apps/hymnal`:
  `bun scripts/readout.ts read --state <state> [--id <testID>]… [--label <name>]…` prints one JSON
  line: each asked testID's shown nodes (`chord-*` reads every id it begins) with frame, enabled,
  selected and the numerals of its value; each named chrome node (`Pause hymn 100`); the silent
  switches (`Sound`, `Sounds and haptics`, `Chords`); the page's hymn number; the bar's play button
  and `Position`. `press --target <id=…|label=…> [--settle 700] [--load 12]` is the paced press:
  it waits for a 1-minute load at most `--load`, presses the shown node by its ref (a Switch, then
  a Button), settles and prints the readout. `colours --port $PORT [--id <testID>]…` reads each
  testID's style colours and its texts' ink counts through Argent's `debugger-evaluate`. Its tests:
  `apps/hymnal/scripts/readout.test.ts`. Use it, not a receipt's own snapshot script.

## Argent

[Argent](https://github.com/software-mansion/argent) 0.30.1 reads what `sim` cannot: React render counts and durations, a Hermes CPU profile of the app itself (not a desktop Hermes stand-in), the React component tree, the JS console, and Instruments traces. Its skills are vendored beside this one (`argent-ios-simulator-setup`, `argent-device-interact`, `argent-react-native-profiler`, `argent-react-native-optimization`, `argent-native-profiler`, `argent-metro-debugger`, `argent-react-native-app-workflow`). It reads beside `sim` and never drives: `sim` stays the journey driver. Measured on One 2.11.1 (`~/Developer/personal/manna/tmp/orchestrate/hymnapp/argent/report.md`, 2026-10-28): it attaches, names components, profiles heavy transitions, samples the CPU, reads the console and the accessibility tree; it places no taps and counts no renders in smooth interactions.

- **Install.** The `argent` binary, installed once per machine with Bun: `bun add -g @swmansion/argent@0.30.1`, then `bun pm -g trust tree-sitter tree-sitter-typescript tree-sitter-javascript @fails-components/webtransport-transport-http3-quiche` (Bun blocks their native install scripts, and argent needs them). Check with `argent --version` (`~/.bun/bin/argent`). Never run it through `npx` inside this repo: npm reads the root `package.json`, refuses its Bun catalog override (`EOVERRIDE`), and the server never starts.
- **Reach it.** In a session that loads the project's `.mcp.json` (it runs `argent mcp`), as the `mcp__argent__*` tools. Elsewhere (orchestrate workers have no MCP servers), as `DO_NOT_TRACK=1 argent run <tool> --help`, then the call; `argent tools` lists the tools.
- **Telemetry** stays off: `.mcp.json` sets `DO_NOT_TRACK`, and every CLI call above sets it too.
- **No screenshots.** The project flag in `.argent/flags.json` (`disable-auto-screenshot`) stops the screenshot argent takes after each action; read the accessibility tree it returns instead. Never call its `screenshot`, `screenshot-diff` or screen-recording tools on a hymn page.
- **The tree holds hymn words.** `describe` and the component tree carry what the screen shows: match by hymn number, testID and accessibility handle, as `sim` does, and copy no text from them into evidence, logs or reports.
- **Only the `verify-hymnal` simulator.** Take its udid from `list-devices` and pass it on every call. Never target an entry of kind `"device"` (the owner's iPhone is one over USB), and never boot, erase or drive another simulator.
- **No sound.** Never boot or launch with Argent (`boot-device`, `launch-app`): it holds no mute, and `sim boot` does. Never pass `sound: true`, and never enable the `boot-sound` flag.
- **Read, never steer.** `debugger-evaluate` may read state for a measure; it never writes storage or calls the app's atoms to reach a state (Drive).
- **Attach to One's dev server.** Pass `--port $PORT` (argent defaults to Metro's 8081) and the simulator's udid as `--device_id` to the `debugger-*` and profiler tools.
- **No tap points on One.** `debugger-component-tree` names components but gives no tap points, and `onScreenOnly` filters nothing: argent reads the screen size through Metro's `__r`, which One's Rolldown bundle lacks. Tap by `sim` targets.
- **Hot commits only.** The React profiler keeps per-component detail only for commits of 16 ms or more: profile a heavy transition (opening a hymn), not a smooth scroll. `react-profiler-renders` counts live components, not renders.
- **Analyze needs the root.** `react-profiler-analyze` takes `--project_root <checkout>/apps/hymnal --platform ios`.
- **The CPU profile is coarse.** About one sample per 12 ms on a dev bundle, with dev-only frames: a share under a few samples is a guess.
- **`describe` shows testIDs** (`row-number`, `row-title`) that `sim`'s snapshot does not.
- **Trash argent's files after a run.** It writes profiles to `$TMPDIR/argent-profiler-cwd/` (commit files may hold props, so hymn words) and logs to `~/.argent/tmp/`; neither may reach evidence or the repo.

## Evidence

All of it goes under `$EVIDENCE`, outside the checkout's tracked files:

- `sim journey` takes the video, the receipts and `results.jsonl` itself
  (Drive). A by-hand step adds its own: `sim record start <name>` and
  `sim record stop` around it (`video/<name>.mp4` on iOS, `.webm` on the
  muted web), its JSON line appended to `$EVIDENCE/results.jsonl`, then
  `sim snapshot <step>` (`snapshots/<step>.txt`) and `sim shot <step>`
  (`shots/<step>.png`). Prove a video plays: `ffprobe` reports a duration
  above 0. Skip it only when a run says why.
- `sim log` at the end: `app.log` (the simulator's log for Hymnal since
  boot) or `console.log` (the page's console), beside `server.log`.
- A choice the app keeps (a setting) is proved by a second view: leave the
  screen and come back, or relaunch, and read it again.
- A flaky step is reported as n/n trials with the load.
- A failure is run again on the base commit, in its own checkout and port,
  to tell a new failure from an old one.
- A feature that is not in the build under test is reported as
  `TargetMissing` with the reason from its feature file, never as passed
  through another path.

## Cleanup

```bash
bun run --cwd apps/hymnal sim down --clean
```

`sim down` closes the driver session, shuts down `verify-hymnal` (iOS) and
ends its mute (`detail.mute` is the peak the app played into it),
asks agent-device to stop its daemon in the drive's own HOME, stops the dev
server by its recorded pid and start time (never by name, and never a pid
whose start time no longer matches), and only then moves the session file
into `$EVIDENCE` (as `session.json`, or `session-<n>.json` beside one filed
there already; it never replaces a file). A legacy session (no
`serverStarted`) is filed away with no signal and
`detail.serverStopped: false`: stop its server by hand, after checking with
`ps -o lstart= -p <pid>` that the pid is still it. `down` keeps the drive's
HOME (the state folder's `home`) for the next boot, which reuses
agent-device's runner build there. A `down` that fails, is interrupted or
is killed before the server is stopped leaves the session file in the
state, so run `sim down` again: it finds the server and stops it. One that
could not close a driver (its HOME no longer a folder, an `Escaped`
refusal) still stops the server and files the session, then fails with
that error. `boot`, `down` and `down --clean` hold the state while they
run (the state folder's `holders` folder, one link per holding command,
never removed); a second one at once fails `StateBusy` naming the holder's
pid, and changes nothing. A holder whose command was killed is known by
its pid's start time and reclaimed by the next command. `--clean` then deletes the app's build
output (the clean paths of `apps/hymnal/scripts/sim-app.ts` `app`: the `build` and
`Pods` folders of `apps/hymnal/ios`, and `apps/hymnal/dist`, each checked
to lie inside the app first) and fails `Unhealthy` (`port-free`) while
something still listens on the port. Plain `sim down` keeps the build for
the next incremental one. Evidence stays.

## Helpers

`apps/hymnal/scripts/sim.ts` (`bun run --cwd apps/hymnal sim <command>`;
`--help` on any command). Every command prints one JSON line on stdout,
`{"ok":true,"command":…,"platform":…,"paths":{…},"detail":{…},"ms":…}`, and
exits 0; or `{"ok":false,"command":…,"message":…,"error":{"_tag":…},"ms":…}`
and exits 1 (`journey` prints one line per step, then its summary). The
tags: `WarmCheckout`, `NoSession`, `SimulatorDown`, `ReadinessTimedOut`,
`TargetMissing` (with what the driver said), `TargetShown` (a `hides`
expect still showed), `ScrollStuck` (a scroll's pan moved nothing while
its view hides more), `ScrollGone` (a journey's scroll lost the view it
panned, a sheet the pan closed, and a `shows` expect then did not show),
`BadJourney` (a journey file that does not decode),
`ToolMissing`, `ToolFailed`, `NotOnPlatform`, `HostFailed`, `Escaped` (the
contained host refused a path that leads out of its roots), `Unhealthy`,
`BootRefused` (`boot` started nothing: the state holds a live, legacy or
undecodable session, or the browser's socket path would not fit),
`MuteRefused` (the simulator cannot be muted; the message says why and what
fixes it, and nothing was started), `StateBusy` (another `boot` or `down` holds the state; it names that
command's pid), `BadArguments` (an unknown command or flag; the help goes
to stderr). agent-device and agent-browser run with `HOME` the drive's own
folder, `<state>/home` (mode 0700; `paths.home` in `boot`'s line), and
agent-browser's sockets in `/tmp/sim-<hash of that HOME>`, so they never
read or write the caller's `~/.agent-device` or `~/.agent-browser`; every
other tool keeps the caller's environment. A link in that HOME that leads
out of the state, or a socket folder that is a link or holds one at the
session's files, fails the step with error `Escaped` before the driver
runs. `boot`'s line records the server's identity (`detail.serverPid` and
`detail.serverStarted`), as the session file does. The
commands: `boot`, `install`, `doctor`, `journey`, `open`, `tap`, `back`,
`fill`, `scroll`, `gesture`, `hold`, `relaunch`, `shot`, `snapshot`,
`read`, `record`, `log`, `down`, and `serve` (the dev server's own process, which
`boot` starts). Its tests: the driver's in `packages/sim/src` (a stand-in
Drive or host, no device; `sim.slow.test.ts` and
`app.property.slow.test.ts` run by its `test:slow`), and the hymnal's
journey files' in `apps/hymnal/scripts/sim/features.test.ts` and
`apps/hymnal/scripts/sim/targets.test.ts` (every target drawable, no
sideways `scroll screen`).

`apps/hymnal/scripts/sticky.ts` checks the home list's pinned topic row in
every frame of a recording: from `apps/hymnal`, on a booted `verify-hymnal`
and a Release build, `bun scripts/sticky.ts --udid <udid> --app <Hymnal.app>
--pass all --runs 3 --out "$EVIDENCE/sticky"`. It prints one JSON line per
pass and run, `{pass, run, frames, judged, missing, off, worst}`, and exits
0 only when no frame is off by more than 1 pt. It does not boot the
simulator, and a load above 12 drops frames: read such a run as no timing
claim and run it again. It trashes its `push` video once read, since that
video shows a hymn page. Its classifier's tests: `apps/hymnal/scripts/sticky.test.ts`.

## Hosts

- **The laptop** (macOS): iOS and web. The owner's previews hold 8191 and
  8095; this skill uses 8270-8279 only. The shell unit's simulator and
  ports 8260-8269 belong to another unit.
- **The Workbox** (Linux): no iOS simulator, so the web only. Unproven
  there: no run of this skill has been made on the Workbox.
