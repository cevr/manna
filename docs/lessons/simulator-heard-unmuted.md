### simulator-heard-unmuted

- **Date:** 2026-12-29
- **Kind:** owner
- **Said:** "okay, we're still, i'm still hearing the hymn, no verification through the mac main audio."
- **Source:** hymnapp/sim-quiet/spec.md
- **Wrong:** Simulator runs of the hymnal played hymns through the Mac's speakers, twice in one day, though a tool that mutes the Simulator (`sim-mute`) was in the repository.
- **Cause:** The mute was a wrapper a person had to remember, and four briefs forgot it; nothing that starts a simulator held it or knew it was missing.
- **Guard:** code: `packages/scripts/src/sim-quiet/scan.test.ts` `is found in %s: %s`; code: `packages/sim/src/mute.test.ts` `is held before any simctl call of a boot, and an interrupted boot shuts down and lets go`; code: `apps/hymnal/infra/ios-mute.test.ts` `the spawner itself starts nothing on a simulator before the mute is held`
