### embedded-list-drifts-under-green-gate

- **Date:** 2026-12-30
- **Kind:** retraction
- **Said:** "`bun run gate` does not run `ergo-pioneers.ts --check`: it stayed green while `line.tsv` no longer matched the list."
- **Source:** jones-searchable/round-1-request.md, Follow-ups
- **Wrong:** A commit changed the pioneer list (`books.json`) and left `ergo/pioneers/line.tsv`, the copy the Ergo port embeds, as it was, and the gate passed. An index one binary builds from such a list reads as stale in the other.
- **Cause:** The script that writes the copy had a `--check`, and nothing called it: the script and the table lie in no workspace, so no cached test task reads them. The gate now runs it every run.
- **Guard:** code: `packages/scripts/src/gate.test.ts` `is gate.sh: the lint, the lessons ledger, the env pass-through and the embedded pioneer list's check in the background beside the unit tests, under no lock`
