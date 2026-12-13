### guard-before-the-move

- **Date:** 2026-12-13
- **Kind:** review
- **Said:** "the guard checks Harmony.chords before the compiler moves each guitar change to the strong beat or folds a short one"
- **Source:** hymnchords/findings-batch-cand-d7c1902.md F1
- **Wrong:** The guitar's clash guard passed while the compiled hymnal showed 45 places where a renamed chord sounded a semitone against a held sung note (279 "There's": D7 under a sung G).
- **Cause:** The guard checked the chords as the file plays them; the compiler then folds a change shorter than a quarter note and moves each change to the strong beat, so a named chord rang on over a later note than the one it was checked against, and the test held the guard's input, not what the hymnal shows.
- **Guard:** code: `packages/hymnal/src/guitar-fit.slow.test.ts` `no guitar name clashes where it is placed with a held note that no full chord clashes with`, `packages/hymnal/src/compile.test.ts` `names D7, the next line's G kept on its sung G rather than struck later with D7 left over it, as in Only Trust Him`
