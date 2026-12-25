# One 3 hymnal: what is left

The 88 rows of `one3-ledger.md` that are not verified, each in one unit, riskiest first. No two units write the same product, step or test file, so any of the first nine may run at once. Three things they all touch: their own rows and the Totals line of the ledger, their own entry here, and for a new steps file its import and call in `tools/ios-pilot.ts` or `tools/web-parity.ts`; the later to land takes the earlier's lines. Heavy simulator runs queue on `/tmp/manna-ios-build.lock`.

A unit is done when its Done line holds, each of its rows is `verified` with its check named, its check was seen red, and `app-one3/ledger.test.ts` is green. Its entry here then goes.

## 1. `one3-chord-words`

The one fault left among the words: on a playing hymn a chord held past the word-seek's hold opens no sheet as it lifts. And since abb6d2b36 a word with no chord carries a zero-width space on the web, so a line copied or searched is not v2's.

- Rows: K8, F1, F6
- Writes: `app-one3/reader/seek.tsx`, `SeekArea.ios.tsx`, `seekRules.ts`, `ChordName.tsx`, `chordTouch.ts`; `tools/ios-steps/one3-hy-pager.ts`
- Simulator: yes
- Done: the pager step holds a chord 1.8 s and 5 s over a playing hymn and reads the sheet opened on the lift, with no seek taken, five times of five; the step is red at the base; `bun tools/web-parity.ts v2 pilot --steps 'stored chords on'` is all green, with F18's simulator step still green.

## 2. `one3-one-upgrade`

One 3.2.1's layout reads a node it has freed, so any element leaving the page can end the app; 3.3.0 mends it. The app moves to the latest One, 3.23.0. The Terms' step is written and waits for it.

- Rows: L9
- Writes: `app-one3/player/givesWay.ts`, `app-one3/find/FindBar.tsx`, `app-one3/reader/SeekArea.tsx`, `app-one3/tsconfig.json`; `README.md` (each line that names 3.2.1); the installed One of each host, which other workspaces share
- Simulator: yes
- Known from a scratch install of 3.23.0 with Xcode 27.2 (`tmp/orchestrate/hymnapp/one3-gemma-terms/logs/`): the simulator build, its Swift included, both typechecks and the 148 `app-one3` tests are green after two edits and one regeneration. `useRouteValues` and `useKeyboardValues` are imported from `one`, no longer from `one/values`; `bun app-one3/config/tsconfig.ts` writes the new paths. `one check` tells one error, `aria-keyshortcuts` on a shared `<div>` in `SeekArea.tsx`. Not tried: the web build, a phone build, the other steps, Android's audio.
- Done: the hymnal builds for the web, the simulator and a phone on 3.23.0; every committed simulator step and `bun tools/web-parity.ts v2 pilot` are run again on it, with no row turned from verified; the row-press step shows and hides the Terms ten times at the smallest and the largest text size, reads their last words each time, in one process.

## 3. `one3-tuner-rest`

The tuner is held only on a fed string: its permission, its refusals and its times are read by nobody.

- Rows: A2c, O4, O5, O6, O7, O10, O12
- Writes: `app-one3/tuner/*`; `tools/ios-steps/one3-hy-native.ts`, new `tools/parity-steps/one3-tuner.ts`
- Simulator: yes, and the phone for O5
- Done: steps read the denied screen (`Microphone is off for Hymnal`, `Open Settings` opening Settings), the ended screen (`Tap to listen again`), a sounding hymn paused as the tuner opens, no frames read while the app is away, the latch after 8 frames, the reading said at most once a second, and a film of the needle and the peg against v2's times; web-parity compares the web tuner's `‹ Hymns` link; O5's own microphone is heard on the phone and an interruption ends it.

## 4. `one3-cue-log`

Each cue's rule is tested and none is seen told: a list could stop calling its rule and every check would stay green.

- Rows: C4, C12, C14, D19, D31, I9, K3, N1b, P4, P5, P6
- Writes: `app-one3/feel/*`; new `tools/ios-steps/one3-cues.ts`, new `tools/parity-steps/one3-cues.ts`
- Simulator: yes
- Done: the feel writes each cue it tells where a simulator step can read it, through a seam only a test build has (as `app-one3/offline/origin.ios.ts`), and steps read the cues of a tab, a pinned topic, a scroll, a drum, the dial's wall and reset, a seek's grab, tick and release, and Downloads; none on a plain row tap; none after the switch goes off while the app runs, nor a drum's detent with Sound off, VoiceOver's step up and down on a drum included; the web plays no sound. Each is red with its call removed. P4's Android half stays with `one3-android`.

## 5. `one3-page-rest`

The reader's page at other text sizes, fonts and ways in.

- Rows: A5b, A15, A16b, A28, A30, C38, E3b, E8b, E11, E22, E26b, E27, F3
- Writes: `app-one3/reader/HymnPage.tsx`, `HymnScreen.tsx`, `Reading.tsx`, `AboutLine*.tsx`, `Pages*.tsx`, `app-one3/ui/BackHeader.tsx`, `app-one3/routes/hymns/*`; new `tools/ios-steps/one3-page.ts`, new `tools/parity-steps/one3-page.ts`
- Simulator: yes
- Done: steps read `No hymn 9999.` by link, no web back link on the phone, the last line over the home indicator, the title on the push's first frame from the list, a search, a link and About, the header's colours light and dark, Georgia and its size after the dial turns, the line height and hanging indent at the largest text size, the page as tall as the pager and scrolled to its end, the list after scheme and text size change while it is open, and a hymn's chord names in Simple and Advanced; web-parity compares a boxed reading's labels; a unit test counts the head line's draws.

## 6. `one3-dials-rest`

The key and tempo dials: the fling, the tap tempo, moves kept apart, and what VoiceOver is told.

- Rows: F5, G8, G11, G18, G26, I2, I5, I6, I8, I12, I15, I17
- Writes: `app-one3/dials/*`, `app-one3/player/KeyButton.tsx`, `app-one3/player/GuitarHead.tsx`; `tools/ios-steps/one3-hy-dials.ts`, `tools/parity-steps/one3-hy-dials.ts`
- Simulator: yes
- Done: steps fling the dial and read each detent and the landing, follow a value from outside under a resting finger, press the panel's padding (open) and the page (closed), tap a tempo of four beats, keep two hymns' moves apart over a reopen, close the drums on a new screen, and read the mark's strokes, the name column, the drums' digits at 1.3 and `Turns chords on`; G8, G26, I6 and I12's named lacks are answered in Swift behind the seams the player uses, or ruled on by the owner.

## 7. `one3-lists-find-rest`

The list's speed has no bound, and the find field rides the keyboard unwatched.

- Rows: C6, C34, D8, D9, D26, D29c, D35, E21, Q4
- Writes: `app-one3/lists/*`, `app-one3/find/*`, `app-one3/home/*`, `app-one3/ui/SearchField.tsx`; `tools/ios-steps/one3-hy-lists.ts`, `one3-hy-find.ts`, `tools/parity-steps/one3-hy-lists.ts`, `one3-hy-find.ts`
- Simulator: yes, and the phone for C6 and E21
- Done: a scroll of the full list and a tap to push each have a bound that fails, on a Release build; steps read the group hint, the find bar as All at once opens and closes, Recent's place after Back, `faith` typed with no capital and no correction, and films of the bar riding the keyboard and of the zoom against v2's times; web-parity compares the focus after Back.

## 8. `one3-player-rest`

The sheet's last four parts, and one motion: on the web a held seek ended jumps back to the sung line where v2 scrolls; its step was green at the pager's landing.

- Rows: H27, H33, H40, J9, Q13
- Writes: `app-one3/player/StanzaChips.tsx`, `AccentButton*.tsx`, `Spinner*.tsx`, `Sheet.tsx`, `player.css`, `app-one3/follow/*`; `tools/ios-steps/one3-hy-player.ts`, `one3-hy-follow.ts`, `tools/parity-steps/one3-hy-player.ts`, `one3-hy-follow.ts`
- Simulator: yes
- Done: steps read both chips' hints, the sheet button's text no larger than 1.3 at the largest size, and the follow skipping the stanzas left out with Sound on and off; web-parity compares the spinner, and `bun tools/web-parity.ts v2 pilot --steps '^follow '` is all green three times of three.

## 9. `one3-store-rest`

The settings store with nothing to write to, and the words with no network.

- Rows: A17b, L12, N5
- Writes: `app-one3/state/*`; `tools/ios-steps/one3-hy-offline.ts`; one new test under `app-one3/state`
- Simulator: yes
- Done: a test counts one open of the store and holds the server's memory store; the app opens on its defaults with storage denied and logs it; with the network gone a hymn's words and chords are read on its page.

## 10. `one3-on-the-phone`

What no simulator tells: a cue felt and heard, VoiceOver's focus, the silent switch, auto-lock.

- Rows: A23, C12b, C14b, C18b, C19, C20b, D36, E12, I4, K6, O8, P1
- Writes: none but the ledger; a fault it finds goes to the unit that owns the file
- Simulator: no: the phone, with the owner
- Done: the owner's one sitting on the phone (`bun run build:app-one3:device`) with a written list, a line each: tab, section, zoom, rail and dial cues felt and heard; a hymn heard with the silent switch on, a click over it, the session given back after the tuner; the phone awake past auto-lock with the switch on and asleep with it off; with VoiceOver on, focus into the search field and back, All at once from the title, a stepped place said, and escape out of the tuner. A line that fails is a fault with its row open.

## 11. `one3-android`

Waits on the owner's call: does the One 3 hymnal ship on Android? (P4's Android haptics go with it.)

- Rows: A22, H18
- Writes: `app-one3/player/*.android.tsx`, `app-one3/config/*`
- Simulator: no: an Android device or emulator
- Done: ruled out, the rows are dropped with the ruling's words; ruled in, One 3's Android host has audio or a player of ours, and Back and the position bar are read on an emulator.

## 12. `one3-hy-cutover`

Last: the One 3 app takes v2's name, id and icons. It starts when every other row is verified or dropped.

- Rows: A12, A18, A19, A20, A21, A26, A32, A33, A35, R2
- Writes: `app-one3/one.config.ts`, `app-one3/config/options.ts`, `app-one3/ui/Shell.tsx`, `app-one3/routes/_layout*.tsx`, `app-one3/public/*`, `scripts/sim*.ts`, `infra/*`, `package.json`
- Simulator: yes
- Done: the built app's Info.plist reads `Hymnal`, `im.cvr.hymnal` and scheme `hymnal`; the icons and a cold launch match v2's in light, dark and tinted; the web build's icons, manifest and each route's title equal v2's; v2's stored settings and recordings are still there after the app is installed over it; the verify-hymnal journeys pass on it; `/probe/scrub` is dropped by a ruling, or converted.

## Lacks with no One 3 answer yet

| lack                                  | rows                         | what happens                                                                                                                      | who takes it                               |
| ------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| VoiceOver actions at the app's root   | I12, G8                      | actions given through `iOS.ViewSlot` take effect inside a Stack screen and not at the root, where the bar and its key button live | one3-dials-rest                            |
| A button's spoken value               | G8                           | `aria-valuetext` reaches range roles only                                                                                         | one3-dials-rest                            |
| Collapsed told                        | G26                          | `aria-expanded` false reads nothing on iOS                                                                                        | one3-dials-rest                            |
| VoiceOver's touch over the open dials | I6 (seen in I1, I11 and I16) | a touch on the panel reads the page under it                                                                                      | one3-dials-rest                            |
| VoiceOver's escape                    | O8                           | no handler for the two-finger scrub                                                                                               | one3-on-the-phone, then the tuner in Swift |
| Android audio                         | H18                          | the default Android host has no `One.Audio`                                                                                       | one3-android                               |
| Auto-lock on the simulator            | E12                          | the simulator never locks: a lack of the check, not of the app                                                                    | one3-on-the-phone                          |

Every other lack in the ledger's table is worked round, and its rows say how.
