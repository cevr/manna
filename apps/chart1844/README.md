# chart1844

The facts behind the chart of the 1843 and 1844 reckonings. It covers every prophetic period William Miller and Samuel Snow counted to 1843 and to the autumn of 1844: the 6000 years, the 2300 days, the seventy and sixty-nine weeks, the seven times (2520), the jubilee, the 1260, 1290 and 1335, the 666, Hosea's two days, and Litch's fifth and sixth trumpets. It also holds the later revisions of those periods, how Snow moved 1843 to the seventh month of 1844, the charts, and what the pioneers wrote after 1844 about setting time again. The workspace holds the data, its law, and the page that draws it (`src/page/`).

## The data

- `src/schema.ts` defines the types as Effect Schema:
  - a `Period` gives its length and unit, its start and end, the reckoning its author used, the arithmetic as he did it, who reckoned it, where it was first printed, its quotations, the periods it leans on, what became of it (`standing`), and a depth ladder (one line, one paragraph, the full argument);
  - a `Witness` is a turn, a chart or a testimony;
  - a `Work` is a source;
  - a `StoryChapter` is one chapter of the story the page tells, oldest first: its title, the year or span it stands at (none before the earth), the records it lights on the chart, and its lines, each a plain sentence or two of our own (`what` happened, or `why` God gave it) with the quotations and Scriptures it rests on.
- `src/data/story/` holds the story: the war in heaven and why God gave time, then creation, the fall and each time from where it begins, to 1844 and the hand-off to the events to come.
- `src/data/` holds the records; `src/data/index.ts` lists them.
- `src/reckon.ts` counts a start and a length to an end. It counts four ways, as the authors did:
  - `subtract`: Miller's, length − years B.C.;
  - `full-years`: Snow's whole years, with no year zero, so a start in the autumn of a year B.C. ends in the autumn;
  - `add`: a start A.D. plus the length;
  - `calendar`: a day plus years and days, as in Litch's trumpets.

## The law

`bun run test:law` (`src/law.test.ts`, in the gate) holds every record to its sources, read only from the files committed under `sources/`:

- start + length = end, by the period's own reckoning;
- the length is what its unit comes to (a time is 360 years, a month 30, a jubilee 50, an hour, a day, a month and a year 391 years 15 days);
- each quotation is found word for word in the paragraph its refcode names, as one clause of at most 30 words, never spliced;
- each Scripture is word for word in the KJV;
- the work where a period was first printed carries that year;
- who wrote it and when, where only the live corpus shows it (`src/basis.ts`): the jubilee reckoning of October 2, 1844 is signed "C. S." (HST October 2, 1844, page 69.19), the 2520 years of January 10, 1856 are headed "BY H. EDSON", and Miller's _Evidences from Scripture and History_ was printed in 1833 (MWM 106.2). `scripts/pull.ts` writes each basis paragraph to `sources/` with the rest.
- the search for the order of the sealing and the close of probation (`src/data/to-come/search.ts`): each word of the searched works that begins with one of its stems, listed in `corpus-forms.json` by `scripts/to-come-forms.ts <copy of egw-paragraphs.db>`, is searched for or left out by name with its reason

The story is held to the same law, and more:

- each chapter quotes a source, and each `why` line is tied to a quotation or Scripture (a why no source gives is left out and listed in `sources/UNFOUND.md`);
- each record a chapter lights exists, and every period and every chart-element group is lit by some chapter;
- the chapters before the earth come first with no year, then the rest by start year, the last at 1844; no chapter carries a year after 1844, by its `at` or in its words;
- every work it quotes carries a year no later than 1890;
- each chapter's own words (quotations excluded) are 40 to 90 words and read at or below the US eighth grade, by the Flesch-Kincaid formula in the test.

`bun run test:slow` also runs `manna check` over every quotation, against the live corpus.

## The unit tests

The unit tests (`*.test.*`, not `*.slow.test.*`) run as parts, each a package script and a task of `turbo.json` that the commandless `test` task depends on, so the gate runs each as its own task and `bun run test:budget @manna/chart1844` times each alone (under 1 s):

- `test:law`: `src/law.test.ts`, the events, the landmarks, and `scripts/parts.test.ts`, which holds that every unit-test file is in exactly one part, that no part names a path with no test, and that `test:slow` runs them all;
- `test:sky`: `src/data/sky`; its two laws over the pulled paragraphs hold the count they read to the manifest's;
- `test:lives`: the lives from Adam and their readings;
- `test:history`: `src/data/history`, the outside history the pioneers name, its contexts and their grounds;
- `test:line`: `src/data/lives/line`, the line from Joshua to Christ;
- `test:page`: `src/page`, but the two files below;
- `test:records`: `src/records`, the records whole and cut into what is drawn and what is fetched, the procession and the reader's comparison of reckoners;
- `test:sheet`: `src/page/sheet.test.ts`, a grid of taps over the chart sheets;
- `test:url`: `src/page/url.test.ts`, every record at every depth in every view.

Every part at once: `bun run test --filter=@manna/chart1844` at the root, or `bun run --cwd ../.. test --filter=@manna/chart1844` from this folder. The package has no `test` script: turbo would run it beside the parts, and every test twice. A test file in a new folder under `src/data` is in no part until `package.json` names it, and `test:law` is red until then.

## Sources

`sources/manifest.json` gives each file's work, URL and retrieval date. `sources/corpus/<work>.txt` holds each quoted paragraph of a work from the manna EGW corpus (which carries the pioneer periodicals and books as well as Ellen White), and `sources/kjv.txt` each cited verse. To write them again, copy `~/.bible/egw-paragraphs.db` and run `bun run pull <copy>`; the script reads the copy read-only.

Corpus texts keep their OCR errors (Miller's "take 457 form 2300" is in the source). Only clean clauses are quoted.

The opening script carries only what the page draws before anything is opened: each record's name, kind, place and links, the story's sentences, the journey's steps and the order of the events to come. The build cuts it from the data (`src/records/drawn.ts`, which `vite.config.ts` replaces by the value it comes to), so no module under `src/data` reaches the page. The rest is files of words, fetched on demand: one for each event to come and one for each other kind of record (`wordsFileOf`), the story's proofs, the journey's words and the 1850 chart's printed items (`src/records/bodies.ts`, shapes in `src/records/body.ts`), and each `sources/corpus/<work>.txt`.

One loader fetches both (`src/page/loader.ts`): a file is fetched when something in it is first shown, and kept; a fetch may last as long as bytes keep coming and fails after 30 s of silence. Its two uses are the records (`src/page/bodies-browser.ts`) and the sources (`src/page/sources-browser.ts`). A record opens at once under its name; until its words arrive the reader says they are being fetched, and words that do not arrive say so and offer Try again (`src/page/arriving.tsx`). Until a source arrives the record's own quotation stands in the paragraph's place, and one press of Try again asks for every work the record is missing (`src/page/source.tsx`). One live region in the reader says that the record or its paragraphs are coming, have loaded or did not load, and the reader's place in the panel is held as paragraphs above it arrive (`src/page/held-place.ts`).

`src/page/opening.test.ts` walks the page's imports and holds the data out of them. `test/built.slow.test.ts` holds the entry script under 245,000 bytes gzipped (it weighed 173,172 on 22 December 2026; `Bun.gzipSync`, level 6), free of every source text and of every string of 40 letters or more a record holds beside its name, and each file of words under a ceiling: one bound for every event's file, the heaviest event and 5%, and for each other file its own weight on that day and 5%. A file that would pass its ceiling is cut finer.

`sources/UNFOUND.md` lists what was looked for and not found. Nothing in it is stated as fact in the data.

## The page

`bun run dev` serves the page; `bun run build` writes `dist/`, and `bun scripts/serve.ts` serves it. It draws every period on one time axis from creation (4157 B.C.) to the tenth day of the seventh month, October 22, 1844, with no year zero and the years before 800 B.C. squeezed. Nothing is drawn past 1844 but Revelation 10:6.

A host serves two kinds of file. Everything in `dist/assets/` carries a hash of its content in its name, so it is answered with `Cache-Control: public, max-age=31536000, immutable`; without that a returning reader's browser asks again for the script and every source. `index.html` and `fonts/` keep their names, so they are answered with `Cache-Control: public, max-age=0, must-revalidate`. The host compresses `.txt` and `.json` as it does `.js`: a source is about a third of its size gzipped, a file of records' words about a fifth. The app has no deploy config yet, so its deploy sets these.

- It opens on the story (`src/page/story.ts`, drawn by `src/page/story-view.tsx` from `src/data/story`): a title screen, then one chapter a screen as the reader scrolls down, oldest first, from the war in heaven and why God gave time, through creation and each period from where it begins, to 1844, time no longer, and the events to come. The chapters before the earth carry no year and stand off the axis (the chart faded). From creation on the chart stands with the chapter: the lines and bands it lights inked, the rest quiet, and the year it stands at marked under the chart. From 1024 wide the words stand beside the chart in a column of 62 letters; below it they lead and the chart is a strip above them, the middle of a chart laid out for the whole screen, that "Open the chart" makes taller. Each sentence is a line of the data, a why marked Why, its quotations and Scripture a tap away under The proof; the page writes no word of the story's own. The reader sets the pace: the wheel, a finger or the keys (arrows, Page Up and Down, Space, Home, End) move one chapter, nothing plays by itself. One gesture, wherever the pointer stands (a notch, a trackpad's glide with its momentum, a flick however fast), turns one chapter, or inside a chapter taller than the window reads on through its text first (`sweepOf` and `dragOf` in `src/page/story.ts`); the words never rest between two chapters, and under reduced motion nothing animates. `?chapter=<id>` is a chapter (`to-come` the events to come; an unknown id the title), each pushed so Back walks back. Contents in the masthead lists the chapters with their years, those before the earth marked. "Explore the chart" opens the chart below with the chapter's lines lit; its title in the masthead ("‹ How long?") returns to the same chapter.
- The chart (any `?view`, `?at` or `?step`) arrives on the whole span, exploring freely: nothing moves until the reader asks (`src/page/machine.ts` lands every arrival without a step in `Exploring`); the reader pans, zooms and presses, and Travel the years starts the journey. Every period and every chart band the periods do not already draw (an element the data ties to a period line, `twinOf`, is read from that line's box under "What the charts print for it"; the 1843 chart itself is no row) is drawn at once on the first screen, in rows read top to bottom from the oldest start to the youngest, the 6000 years first (`src/page/layout.ts`); a row a later band or line shares with an earlier one never begins before the row above it. Each period is one line, its name and the years of the count it is drawn by (Snow's, else the first) written from its start ("2300 days · 457 B.C. to 1844"); Miller's, Snow's and a later reckoner's counts of it are compared in its box (`reckoningsOf` in `src/records/whole.ts`), and where their starts or ends differ the line carries a tick at each. Each line and band is a button that opens its record in the reader without leaving the view. The rows are set as closely across the axis as the screen needs (`densityFor`, chosen once per size by `openingOf` in `src/page/camera.ts`), the letters never under 13 px on a desk or 12 px on a phone, so all of them stand on the first screen at every size.
- The stage is the ground of an old engraved chart (`src/page/ground.ts`, painted under every line and word at the stage's size on processor-backed canvases, so its strokes cost the graphics processor one picture): paper grain and foxing, a ruled and hatched neatline graduated along its edges, and inside it a title cartouche over an engraved scale, "a day for a year", nearest the lower left, and a compass rose with its rhumb lines nearest the lower right. The ground yields: when the camera rests, each ornament is placed only where no line, band or name of the drawing stands, and left out where no room is; a rhumb line runs out to the first thing in its way (`src/page/ground.test.ts`, and browser.slow's "the ground at" and "the ground on the tour"). Every label stands on the paper's own colour, and every text colour reads at 4.5:1 or better on it, light and dark (`src/page/styles.test.ts`).
- Travelling the years, scroll is time (`src/page/journey.ts`): the wheel, a finger or the keys (arrows, Page Up and Down, Space, Home, End) travel forward through the six thousand years, the camera tightening from the whole toward 1844. A readout names the year (never a year zero) and the empire or beast of the charts it lies in. The journey stops at stations: each start of a period or chart element is announced as it passes (its name, whose reckoning, its scripture, a crop of the 1843 chart where it is printed), and each step of the reckoning stands at its year with its sum performed (Miller's 2300 then Snow's autumn decree at 457 B.C., no year zero at A.D. 1, the tenth day in 1844), with a hush before the convergence at October 22, 1844. Under reduced motion the camera steps from station to station. `?step=<n>` is a station (0 is the whole span); Skip to lists the steps.
- Two views, joined by a turn about the diagonal: the years across (`?view=scroll`, "Across", the default at every width) and the years down (`?view=plumb`, "Down", the same journey falling down the screen). No word is ever turned on its side: in Down each name stands upright just above its column's start, climbing over the names before it, and the camera pans to reach the ones past the screen's edge. The chart (`?view=chart`) shows the 1843 scan and the 1850 chart redrawn, each box a button; it is a view, never the opening. Explore freely lets go of the journey to pan and pinch.
- Past the rule the time axis ends: no scale, no years, no ticks after 1844. After the epilogue on time no longer, the events the pioneers taught were still to come stand as a procession (`src/records/procession.ts`, from `src/data/to-come`): an order, not a timeline, in five phases, with no lengths or years, and side by side where a source states no order: the earlier event in one lane, beside the events that follow it in the data's order up to its partner, so the reading order is the data's own. Each opens in the reader with who taught it and its place in the order; from the plagues and from the advent, "What did they say about…" opens the owner's questions with each source's verdict and words.
- Every period, chart element, event to come and question opens in the reader (`?at=<id>`) at four depths, its tabs In short, More, The whole case and The sources (`&depth=line|paragraph|argument|source`).
- A period's line is inked in the hand of its first reckoner: Miller's in black, one only the seventh-month reckoning of 1844 counted in blue. A chart element only on the 1850 chart is grey and its name italic. Red is the 1844 rule alone.
- Drawing falls from WebGPU to WebGL2 to the 2D canvas (`&draw=webgpu|webgl2|2d` forces one); every word is DOM.

`src/page/*.test.ts` (in the gate) hold the pure parts: the time axis, the journey (its stations, pace, frames and readout), the layout at a phone's and a desk's width (its rows oldest first, one line per period, no label on another: `src/page/read.test.ts`), the scene, the loader and what the opening script may import, the theme's colours and label sizes, the view machine and the URL. `test/browser.slow.test.ts` (`bun run test:slow`, after a build) drives the built page in Chromium at 390 and 1440 wide, in each drawing mode, both views, light and dark, reduced motion on and off, and travels the journey by wheel, keys and buttons to the events to come. `test/overlap.slow.test.ts` holds that no text or control lies on another at every station of the journey and half way between each two, as the procession rises and down its length, and in free exploration, at 1440, 1280, 1024 and 390 wide.
