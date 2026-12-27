# The prophecy course's page

A static page where the owner follows the course and the work on it: the ladder from 0 to 100, the
191 lessons, the nine study guides, his decisions, the research and the visuals. Solid 2 and Vite;
`@manna/url-state` holds every view's address, `@manna/ui` the teacher's switch, and an
effect-machine the life of each file the page fetches.

```bash
bun run dev        # the page on port 5294, read again whenever a file of content/ changes
bun run build      # dist/, the page and one JSON file per lesson part, chapter and document
bunx vite preview --host 0.0.0.0 --port 8268 --strictPort   # serves dist/ to the other devices
bun run test:slow  # typecheck, every unit test, the build, and the browser check at 390 and 1280 px
```

The unit tests are cut into `test:law`, `test:guides`, `test:site` and `test:page`.

## The content

`content/` holds the course's own files as they are written; `src/compile/` reads them into the
types of `src/content/schema.ts` when the page is built. Replace a file and build again. A file that
no longer reads fails the build and the tests with its name and line:
`content/course.md:412: lesson 23 needs lesson 40, which is not before it`.

| File                            | What it is                                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------------------- |
| `course.md`                     | the plan: ladder, 11 parts, 191 lessons, 163 visuals, the guides' sizes                       |
| `decisions-questions.md`        | the 21 decisions as they were put to him: options, recommendations, evidence                  |
| `decisions/NN.md`               | each question in full, as he answered it on the lab                                           |
| `owner-decisions.md`            | the planner's record of the answers: what each one changed                                    |
| `decisions-answers.json`        | the owner's answers                                                                           |
| `progress.json`                 | where the work stands                                                                         |
| `research/NN-topic.md`          | the fifteen research files                                                                    |
| `lessons/NNN/`                  | a written lesson, in a folder of its number                                                   |
| `sdp-questions/`                | Haskell's 642 questions on Daniel, the chapters' titles, the Outline Study and its diagram    |
| `ssp-questions/questions.jsonl` | Haskell's 797 questions on Revelation, taken from the local corpus by `bun run ssp-questions` |
| `cis-questions/`                | the 824 questions and 215 exercises written for The Cross and Its Shadow, with their key      |

**An answer** is one entry of `decisions-answers.json`:

```json
[{ "decision": 10, "choice": "a", "words": "find DAR's sources", "on": "2026-12-27" }]
```

It is the one source of what he chose and said, his words verbatim or empty. `owner-decisions.md`
repeats both; the page takes only its "What changed" lines from there, and a record that gives
another choice or other words than the answer is refused.

**A written lesson** is `chapter.md`, `guide.md`, `key.md`, `outline-study.md`, `deck.md` and
`sources.md`, each headed with its lesson and form, and the pictures they name. The compile refuses
one with a file missing, a file that is none of these, a picture named and not there or there and
not named, or a number the course has no lesson for. The slides are supplementary, so it also
refuses a chapter, guide, key or outline study that refers to them. A `slide-*.png` is a painted
verse slide; a diagram is an SVG. The deck may name the bare painting (`slide-1.jpg`), which is not
kept here.

**The work so far** is `progress.json`. Each deliverable has a `state` (`not started`, `under way`,
`in review`, `waiting for the owner` or `done`) and a `note`, which may be empty; `visuals.drawn`
and `visuals.painted` count the plan's list of 163 that are made. Every other figure is counted from
the content, the lessons written and the verse slides painted among them, so none is typed twice, and
a count its state denies is refused.

The tests hold the totals (191 lessons, 11 parts, 163 visuals, 21 decisions, 15 research files, the
questions of each chapter against the counts their sources give). When the course itself changes
size, change the number there with it.

## Where a backend would attach

There is none: every file is built once and the same for every reader. Two things would need one.
The owner's answers, given on the page, would be written where `decisions-answers.json` is read
now. A learner's progress, his lessons done and his answers on a sheet, would be a service beside
`src/page/files.ts`, which is the one place the page fetches from, keyed by the lesson and by the
book, chapter and item numbers the addresses already carry.
