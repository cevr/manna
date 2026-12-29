### margin-word-explained-again

- **Date:** 2026-12-29
- **Kind:** owner
- **Said:** "If we're already kind of having like a sort of a gloss here, we shouldn't need to re-explain these things. That as a general rule should be looked at and verified across all the lessons."
- **Source:** prophecy-course/owner-words.md (29 Dec 12:33, the third capture)
- **Wrong:** Lesson 33 explained seventeen words in its margin and then said the same again in sentences under the verse.
- **Cause:** The course's own pattern asked for each hard word "in the same sentence or the next", written before the page had a margin, and nothing compared the two. Now `content/course.md` asks for the note alone, and the compiler refuses a lesson that says a note's meaning again.
- **Guard:** code: `apps/course/src/compile/garden.test.ts` `is explained in no sentence of a written lesson`
