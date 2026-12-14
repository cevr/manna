### one3-press-drifts-in-scroll

- **Date:** 2026-12-14
- **Kind:** owner
- **Said:** "it's not that the taps are broken, I think that the hit area is just far too small" ... "its only the title that has the problem"
- **Source:** hymnapp/one3-hy-device/owner-look-1.md (q205); hymnapp/one3-hy-row-press/round-1-request.md
- **Wrong:** On the owner's iPhone a hymn's row in the One 3 home list mostly did not open: a press of 2 points' drift over 250 ms opened row 3 0/3 times on the simulator, though a still press opened it 3/3; the number and the title failed alike, and controls outside the scroll view opened at every drift. Every simulator check pressed still, at a node's middle, so all of them passed.
- **Cause:** One's tap for an `onClick` fails once the finger moves past the scroll's touch slop, a point or two, and inside a scroll view no scroll starts either, so the touch is lost. A tap with a move limit (`Gestures.tap` `maxDist`) on the control's own node loses to that tap, and so does one on a node with a click listener of its own; a long press that wins on touch-down stops the scroll. The fix lays a press area (`app-one3/ui/Press.ios.tsx`) over each control in a scroll view, a tap allowing UIKit's 10 points that clicks the control, with One's own touch click dropped at the control.
- **Guard:** code: `apps/hymnal/tools/ios-steps/one3-hy-row-press.ts` `rowPressChecks`
