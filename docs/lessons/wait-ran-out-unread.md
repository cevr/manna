### wait-ran-out-unread

- **Date:** 2026-12-23
- **Kind:** review
- **Said:** "the reach-held case waited 3 s on every run for a record the app no longer writes there, and nothing read the answer"
- **Source:** hymnapp/hs-reach-held/cause-report.md F1
- **Wrong:** Heartseed's reach-held case waited 3 s on every run for a recital's record that the app no longer writes there, and passed: nothing read the wait's answer.
- **Cause:** b21145163 moved a recital's record from its end to its `Next`, so a reader who leaves before `Next` records nothing. The case leaves before `Next`, and its wait for the record went on without an assert. Now a wait past 50 ms that runs out fails its case in every Heartseed test part, read or not (`checkWaits`, `apps/heartseed/src/test/setup.ts`).
- **Guard:** code: `apps/heartseed/src/clock.test.ts` `fails a case whose wait past a pause ran out, once, whether or not its answer was read, and never one for a pause or a wait still in time`
