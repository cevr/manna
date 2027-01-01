# Prophecy and History

A static site in two apps, compiled from the same records. Solid 2 and Vite; `@manna/url-state`
holds every view's address, and an effect-machine the life of each file a page fetches.

- **The reader's site** (`index.html`, `src/reader/`): the front page with the path of 191 lessons,
  the books and the index; a lesson, or its plan where it is not written; the nine old books, each
  with its contents and every chapter of it; the study of a chapter whose questions all have their
  passages in it, which covers a passage and asks (`src/compile/asks.ts`: The Cross and Its Shadow and
  Daniel); a note. Each page but a study and the chart lists everything that links to it.
- **The chart** (`/chart`, `src/chart/`): the 1843 and 1844 charts, drawn from `@manna/reckonings`, in the rest of the
  screen under the head, its code and records loaded on that page alone. The front page's view and the
  views of the pages that are read are files of the build apart too (`VIEWS` in `vite.config.ts`), so
  no page loads a view it does not draw, and what they all run on is one file, `shared`.
  The build writes which folder each script's packages were read from (`dist/.vite/packages.json`,
  `packagesHeld` in `vite.config.ts`), and the chart's check allows each shared package one. An old address of the chart,
  `/` with any of its keys, leads to `/chart` with the same keys (`movedTo` in `src/reader/url.ts`).
  Each of the two sheets is scoped to its own side of the element `.chart1844`. How the chart and
  the stops work, and what holds them, is in [their README](src/chart/README.md).
- **The tour** (`/stops`, `src/reader/tour.tsx`): its twenty stops in order (`src/compile/tour.ts`). A
  written one is a page of its own (`/stops/<id>`, `src/stops/`), whose view loads there alone; any
  other opens at its chapter of the story on the chart, and its own address says it is not written.
- **The workshop** (`workshop/index.html`, `src/workshop/`), under `/workshop`: where the owner
  follows the work, its ladder, lessons in all their forms, study guides, decisions, research and
  visuals. One link in the reader's foot leads there.

`src/parts/` is what both use: the file a page fetches, and a link that moves the page.

```bash
bun run dev        # the site on port 5294, read again whenever a file of content/ changes
bun run build      # dist/, the two pages and one JSON file per lesson, note, chapter and document
bunx vite preview --host 0.0.0.0 --port 8268 --strictPort   # serves dist/ to the other devices
bun run test:slow  # typecheck, every unit test, the build, and the browser check at 390 and 1280 px
```

A page that is read asks for its view and its file together (`Read` in `src/reader/app.tsx`), and a
link to one asks for the view as the reader's pointer or focus comes to it, never while he is idle.

The unit tests are cut into `test:law`, `test:scripts`, `test:guides`, `test:study`, `test:site`,
`test:written`, `test:page`, `test:garden`, `test:change`, `test:plan`, `test:notes`, `test:copy`,
`test:books`, `test:reader`, `test:chart`, `test:sheet`, `test:chart-url`, `test:stops` and `test:tour`. A law read off the compiled site is held on every written lesson, over
the one compile its file makes. A refusal is the compiler's and of no one lesson: it is proven on one,
with the others left out (`contentWith` in `fixtures.ts`), so a new lesson adds no compile. The
browser check keeps a picture of each reader's page, light and dark, in
`node_modules/.cache/reader-shots/`.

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
| `<book>-questions/`             | the questions of each new guide, a file a chapter, and `book.json`: see below                 |
| `garden/`                       | what the reader's site alone has: notes, verses, chapters to read, the index                  |

**An answer** is one entry of `decisions-answers.json`:

```json
[{ "decision": 10, "choice": "a", "words": "find DAR's sources", "on": "2026-12-27" }]
```

It is the one source of what he chose and said, his words verbatim or empty. `owner-decisions.md`
repeats both; the page takes only its "What changed" lines from there, and a record that gives
another choice or other words than the answer is refused.

**A written lesson** is `chapter.md`, `guide.md`, `key.md`, `outline-study.md`, `deck.md` and
`sources.md`, each headed with its lesson and form, and the pictures they name. Beside them
`look-back.md` answers the chapter's Look back questions, each with the place it comes from. It is
refused where a question has no answer, or where an answer explains a word the chapter's margin
explains. The compile refuses one with a file missing, a file that is none of these, a picture named
and not there or there and not named, or a number the course has no lesson for. The slides are
supplementary, so it also refuses a chapter, guide, key or outline study that refers to them. A
`slide-*.png` is a painted verse slide; a diagram is an SVG. The deck may name the bare painting
(`slide-1.jpg`), which is not kept here.

**To add a written lesson**, add files of its own number and change no other: the folder
`lessons/NNN/`, the record `garden/lessons/NNN.json` and the painting
`garden/pictures/NNN-painting.jpg`. In the folder, `expected.toml` holds what the tests hold the
lesson to, typed by whoever wrote it: words only one form has, how many pictures, wide drawings,
margin words and Look back questions it has, the notes it links to and where "Go deeper" leads.
`src/compile/written-fixtures.ts` reads it for the tests, and the site never does. The tests list no
lessons but the first two, 31 and 33; a lesson lost by accident is caught because its folder, its
record and its painting must name the same numbers, and a folder without `expected.toml` fails by
its name.

**The pattern of a chapter** is lesson 31's. The chapter is the learner's read-through, in prose; the
guide is the study, in the form of notes. `garden.test.ts` holds the first three rules on every
written chapter, and `test/rendered.slow.test.ts` the share of its page that is drawn.

- Each section has its verses under its heading, on a line of their own, small:
  `^[[verse:daniel-1-1-4|Daniel 1:1-4]]`.
- Each section opens with one bold sentence that says the section, so that the bold lines read alone
  tell the lesson. Nothing else in a section is bold. The line "After this lesson you can tell..."
  is the chapter's summary; it has no other, and no map.
- The last section, "What it means for us", ends with one sentence of appeal and its verse, quoted.
  The appeal is a paragraph of its own, all in italics (`*Choose today to honour Him.*`): that is its mark.
- Where a point has supporting verses, the guide gives them as a chain:
  `- Chain: Gen 3:6 (Adam gave way) → Dan 1:8 (Daniel would not eat)`.
- A quoted verse has its reference under it and its hard words in the margin. The chapter names a
  writer, his book and its page in the sentence; the marks `[SOP ...]` stand in `sources.md` alone.
- About half of the page is drawings and paintings, on a phone as on a laptop: at least 45% of its
  height from the lesson's top to "Say it back", each with its caption, at 390 and at 1280 px.
- No picture shows God the Father or the Son as a figure, in a painting, a slide or a drawing: no
  face, hair, beard, robe, hands or body. Show each as a form: a shape of light on the throne or in
  the clouds, or in a scene on the earth a dark shape far off with no features, or the place without
  Him. Angels, prophets and other people may be figures, and an angel has wings and no beard, so that
  no one takes him for Jesus. Look at every new picture for this. `garden.test.ts` reads only the
  words: a caption, an alt text or a deck's `Picture` line that gives Him a face or a robe is refused.
- A drawing over 480 units wide has a tall form beside it, named for it: `image-road-narrow.svg` for
  `image-road.svg`. The chapter names the wide one alone; the site gives a screen of 30rem or less the
  tall one, in the workshop too (`src/content/screen.ts`). No words in a drawing are smaller, where it is shown, than a caption (15 px), so a wide
  one of 640 units has none under 22 and a tall one of 350 none under 17.
- The edges of a kingdom on a map are ours and not exact, and the lesson says so. Coasts and rivers
  are Natural Earth's, which is in the public domain.

**The work so far** is `progress.json`. Each deliverable has a `state` (`not started`, `under way`,
`in review`, `waiting for the owner` or `done`) and a `note`, which may be empty; `visuals.drawn`
and `visuals.painted` count the plan's list of 163 that are made. Every other figure is counted from
the content, the lessons written and the verse slides painted among them, so none is typed twice, and
a count its state denies is refused.

The tests hold the totals (191 lessons, 11 parts, 163 visuals, 21 decisions, 15 research files, the
questions of each chapter against the counts their sources give). When the course itself changes
size, change the number there with it.

## The copy

Our own sentences follow "How we write" in section 2 of `course.md`. `src/compile/copy.ts` holds what
a script can: it reads every file of `garden/`, every written lesson but its `sources.md`, the lines of
the plan that stand on a page and every cell of its tables, the questions we wrote
and their answers in every `<book>-questions/` folder, and the words in `index.html`, in the reader's own pages and in `src/compile/garden.ts`. The build is
refused with the file, the line and the mark at a stock word, a signpost, a label that announces, a
thing made to do what a person does, "not only X, but Y", a dash in the middle of a sentence, or a
third paragraph running that opens with "So", "Yet" or "But". Words between quotation marks and verses
set apart are not read. `REACH` in `copy.ts` lists all that the law reads; the study guides in
`content/guides/` are not in it.

## The questions of a guide

A folder `content/<book>-questions/` with a `book.json` is a book that asks questions. The compile,
"Study this chapter", the workshop's guides and the laws all take their books from there, so a new
folder needs no change to the code. `src/content/questions.ts` is the shape of both files.

- **`book.json`** says whose the questions are: `printed` by the author with no answers, or `written`
  by us. A guide written chapter by chapter has a `scope`: its chapters under the classes of
  `course.md` (`core`, `supporting`, `background`) and those that are `written` whole, which alone are
  asked on the site.
- **`NNN.jsonl`** holds one chapter, an item a line:

```json
{
  "chapter": 3,
  "n": 1,
  "parts": [
    {
      "question": "Who foretold the great apostasy?",
      "reply": "The apostle Paul foretold it.",
      "refcode": "GC 49.1",
      "answer": [
        "The apostle Paul, in his second letter to the Thessalonians, foretold the great apostasy"
      ]
    }
  ]
}
```

`reply` is the answer in our words. `refcode` is the paragraph that answers, by its reference, with
`; ` between two. `answer` is the words that answer, just as they stand there. `verses` are places of
the Bible that the paragraph cites. An item has a second part only where that question cannot be read
without the first. `content/gc-questions/003.jsonl` is a chapter whole.

`bun run questions <book> [chapter]` holds a book to its laws in under a second and says where each
chapter stands. A chapter named is held as if it were marked. The **Written law**
(`src/compile/questions-law.ts`, in `test:guides` and in the build) refuses, with file and line:

- a chapter marked written whose questions are more than a quarter off the number its class asks for:
  one for every 75 words in core, 120 in supporting, 200 in background, and 100 in Smith. The rates
  are read from `course.md`. The quarter is the bound its rule for questions sets
  (`research/01-ssp-questions.md`, section 9);
- an answer whose words are not in each paragraph it cites, or a paragraph of another chapter;
- a question out of the chapter's order, asked twice, or with no `reply`;
- a chapter whose class is not the plan's.

A chapter declared and not marked is "to write", which is no fault. No law can tell that the words
answer the question: read each beside its paragraph.

A good question is short, is answered from its paragraph alone, and asks one fact. It keeps the
Bible's words where the book quotes them, and does not give its answer away. Never add what the book
does not say there, and never alter a quotation.

## Links, notes and chapters

A link is written in a record's own words, in `course.md`, in a lesson's `chapter.md` or in
`garden/`, and read by `src/compile/links.ts`:

| Written                              | What it is                                              |
| ------------------------------------ | ------------------------------------------------------- |
| `[[note:babylon\|Babylon]]`          | the words link to `garden/notes/babylon.md`             |
| `[[lesson:33\|the head of gold]]`    | to a lesson; with no words, its number stands           |
| `[[verse:daniel-2-38\|Daniel 2:38]]` | opens the verse of `garden/verses.json` beside its line |
| `^[[verse:john-1-9\|John 1:9]]`      | the same, set small as a footnote                       |
| `[[page:20]]`                        | where page 20 of the printed book begins                |
| `{CIS 15.1}` at a paragraph's end    | the paragraph's reference                               |
| `^ Brass: a hard yellow metal`       | under a paragraph: a word of it explained beside it     |
| `[[year:babylon-falls\|538 B.C.]]`   | in `course.md`: names a date, for the years drawn below |

A link that leads nowhere fails the build with its file and line. **What links to a page is worked
out and written nowhere**: a note lists the lessons, chapter titles (`garden/chapters.md`) and notes
that link to it, each with the words the link stands in. The workshop reads the same files with
these marks taken out.

- **A note** is `garden/notes/<id>.md`: its title, kind, form and verses between `---` lines, then
  its text. A `short` note is a few sentences. A `full` one (`babylon.md` is the pattern) has the
  sections "What it was", "What the name means", "What it stands for", "Type and antitype" and
  "Where it is taught", and marks where it wants a picture with `![map: what it shows](slot)`, which
  no page draws. It may link to any verse of `books/verses.jsonl`. Every quotation stands word for
  word in a verse its paragraph links to or the paragraph of an old book it ends with
  (`{Uriah Smith, DAR 607.2}`), or the build is refused.
- **Types** are `garden/types/<note id>.jsonl`, a row a line, drawn as a table in any note that has a
  section "Type and antitype": `type`, `antitype`, `typeVerses`, `antitypeVerses`, `sources` and
  `said`, which is `the Bible` or the writer who calls it a type. `quote` is his sentence, held to
  his page. The note's field `types: Babylon of old | Babylon of Revelation` heads the two columns.
- **A written lesson** is on the reader's site once `garden/lessons/NNN.json` names its painting, the
  drawings the page makes itself, and the quotes of "Go deeper".
- **A chapter to read** is a record of `books/`, below. The questions of The Cross and Its Shadow,
  chapter 1, come from `cis-questions/cis-key.jsonl` alone, each beside the paragraph its reference
  names; an answer whose words the paragraph does not hold is refused.
- **The letters of the margin** (`src/compile/letters.ts`) are not written: the compile sets a small
  `a`, `b`, `c` after each word a `^` line explains and before its note, and on each note an old book
  prints. They begin again at `a` under each heading. A `^` line whose word its paragraph does not
  hold, or that stands under no paragraph, is refused.
- **Go deeper** lists each source of a written lesson once: the quotes of its record, each ending in
  the way to its own paragraph of the chapter, then the sources the plan names and the record does
  not quote. A quote of no chapter, or of a chapter quoted already, is refused.
- **The years, drawn to scale** on the front page are the periods of `garden/years.md`, each named
  with the two dates it runs between and the lesson that teaches it. A date is written once, in the
  lesson of `course.md` that has it, with its era; `src/compile/years.ts` works out where a bar
  begins and how long it is (1 B.C. is followed by A.D. 1), so a date changed there moves the bar. A
  period with a date the course does not hold is refused.
- **A printed reference** (`SDP 37.2`, `DAR 32-60`), in a lesson's sources, in its quotes or at the
  end of a paragraph, leads to the chapter it stands in, and that chapter lists the page.

### The old books

`books/` is written by `bun run export-books` from the EGW corpus of the machine it runs on
(`~/.bible/egw-paragraphs.db`, opened to be read only), and committed; nothing else reads the corpus
but `scripts/export-books.slow.test.ts`, which holds the records to it. Never edit them by hand. The
same corpus gives the same bytes. `src/content/record.ts` is their schema:

| File               | What it is                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `index.jsonl`      | a line a book: its edition, and its chapters with their titles and first and last references |
| `<book>/NNN.jsonl` | a chapter: a line that names it, then a line for each heading, paragraph, poem and table     |
| `verses.jsonl`     | a line for each chapter of the Bible the books cite, with the verses they cite (King James)  |

- The words stand as the corpus has them, misprints with them. A heading set all in capitals, or all
  without, is set as the book's other titles are.
- Five headings are lost in the corpus. `scripts/book-chapters.ts` names each and what its text opens
  under; the four whose title comes from the book's own questions say so on their page.
- Prefaces, introductions, appendices and indexes are not chapters, and are not here.
- The build reads every record and refuses, by file and line, one that does not decode, a chapter
  missing or out of its place, a reference said twice or out of order, and a link to a verse that is
  not here. The unit tests read the index and the chapters `src/compile/fixtures.ts` names; `library.slow.test.ts` reads them all.

The reader marks his own answers in a chapter's study. The marks are his tally, kept in his browser,
one entry of `localStorage` a chapter (`src/reader/marks.ts`); a mark whose question is gone is
dropped as it is read.

Back, Forward and a reload bring the reader to where he stood, with the parts he opened open:
`src/reader/stand.ts` keeps that for each history entry in the tab's `sessionStorage`, and is the one
model of what is done on arriving at an entry, however he came to it. Nothing is done until the page
on the screen is the entry's own. What stands beside the text is seated by one rule,
`arranged` in `src/reader/margin.ts`, and `src/reader/beside.ts` carries it out on the page:

- An open sets the margin anew: the new box stands level with its line, and the rest make way.
- A close moves neither the page nor anything beside the text that shows in the window. The link has
  the focus again, though its line may be above the window. What is wholly out of the window goes back
  up towards its own line as far as there is room, so that no card further on stays away from its line.
  A box that stands in the text under its line, as all do on a narrow screen, draws the text up as
  it closes; there the page goes back to the line if it is out of the window.
- After either, each thing's seat, how far under its line it stands, is kept with the page. Back,
  Forward and a reload set the seats again, so the margin stands as it was left.
- Seats hold for the width they were taken at. At another width the margin stands as an open would
  set it, around what was opened last of all that is open.

The reader chooses the typeface of the running text in the head of every page but the chart, which has its own: Atkinson
Hyperlegible Next (the default), Literata or Open Sans. The headings are Literata whatever he chooses. The choice
is kept in `localStorage` (`src/reader/face.ts`), and the page is drawn once its letters are here, so
no line is set twice. The three are under the SIL Open Font License (`src/reader/fonts/OFL.txt`).

## Where a backend would attach

There is none: every file is built once and the same for every reader. Two things would need one.
The owner's answers, given on the page, would be written where `decisions-answers.json` is read
now. A learner's progress, his lessons done and his answers on a sheet or in a chapter, would be a
service beside `src/parts/files.ts`, which is the one place a page fetches from, keyed by the lesson
and by the book, chapter and item numbers the addresses already carry.
