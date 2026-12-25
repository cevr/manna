### one-3-by-the-machine-s-binary

- **Date:** 2026-12-24
- **Kind:** review
- **Said:** "The typecheck depends on `$HOME/.local/bin/one`"
- **Source:** hymnapp/one3-web-small/round-1-findings.md F1
- **Wrong:** The hymnal's scripts, a tool and its README ran the `one` in the machine's `~/.local/bin`, so installing another One for one workspace changed the compiler, the runtime and every check of all the others.
- **Cause:** One 3 is a binary and no package, so no lock file held its version and nothing in the repository said which one a check ran on. Now `apps/hymnal/scripts/one3-version` pins it and `one3-bin.sh` runs it from its own install.
- **Guard:** code: `apps/hymnal/app-one3/config/one3-bin.test.ts` `no script, tool or doc of the hymnal reaches it another way`
