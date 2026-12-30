### wait-ran-out-unread

- **Date:** 2026-12-23
- **Kind:** review
- **Said:** "the reach-held case waited 3 s on every run for a record the app no longer writes there, and nothing read the answer"
- **Source:** hymnapp/hs-reach-held/cause-report.md F1
- **Wrong:** Heartseed's reach-held case waited 3 s on every run for a recital's record that the app no longer writes there, and passed: nothing read the wait's answer.
- **Cause:** b21145163 moved a recital's record from its end to its `Next`, so a reader who leaves before `Next` records nothing. The case leaves before `Next`, and its wait for the record went on without an assert. Now a deadline wait (`waitUntil` or `deadline`, `apps/heartseed/src/test/elapsed.ts`) past 50 ms that runs out, read or not, or a `waitUntil` left without await, fails its case (`checkWaits`, `apps/heartseed/src/test/setup.ts`). Only deadline waits are seen, and only in the parts run with that preload: pauses of 50 ms or less in a loop, a fixed `setTimeout` and a loop that counts its turns are not.
- **Guard:** code: `apps/heartseed/src/clock.test.ts` `fails a case whose wait past a pause ran out, once, whether or not its answer was read, and never one for a pause or a wait still in time; one whose case would read the waits itself, one left without await and one in afterAll fail where they were made; the case after a wait that ran or was left beside another act or wait still draws, and the known misses pass`
