# chart1844

The facts behind the chart of the 1843 and 1844 reckonings. It covers every prophetic period William Miller and Samuel Snow counted to 1843 and to the autumn of 1844: the 6000 years, the 2300 days, the seventy and sixty-nine weeks, the seven times (2520), the jubilee, the 1260, 1290 and 1335, the 666, Hosea's two days, and Litch's fifth and sixth trumpets. It also holds the later revisions of those periods, how Snow moved 1843 to the seventh month of 1844, the charts, and what the pioneers wrote after 1844 about setting time again. This workspace holds only the data and its law; the page is built on top of it.

## The data

- `src/schema.ts` defines the types as Effect Schema:
  - a `Period` gives its length and unit, its start and end, the reckoning its author used, the arithmetic as he did it, who reckoned it, where it was first printed, its quotations, the periods it leans on, what became of it (`standing`), and a depth ladder (one line, one paragraph, the full argument);
  - a `Witness` is a turn, a chart or a testimony;
  - a `Work` is a source.
- `src/data/` holds the records; `src/data/index.ts` lists them.
- `src/reckon.ts` counts a start and a length to an end. It counts four ways, as the authors did:
  - `subtract`: Miller's, length − years B.C.;
  - `full-years`: Snow's whole years, with no year zero, so a start in the autumn of a year B.C. ends in the autumn;
  - `add`: a start A.D. plus the length;
  - `calendar`: a day plus years and days, as in Litch's trumpets.

## The law

`bun run test` (`src/law.test.ts`, in the gate) holds every record to its sources, read only from the files committed under `sources/`:

- start + length = end, by the period's own reckoning;
- the length is what its unit comes to (a time is 360 years, a month 30, a jubilee 50, an hour, a day, a month and a year 391 years 15 days);
- each quotation is found word for word in the paragraph its refcode names, as one clause of at most 30 words, never spliced;
- each Scripture is word for word in the KJV;
- the work where a period was first printed carries that year.

`bun run test:slow` also runs `manna check` over every quotation, against the live corpus.

## Sources

`sources/manifest.json` gives each file's work, URL and retrieval date. `sources/corpus/<work>.txt` holds each quoted paragraph of a work from the manna EGW corpus (which carries the pioneer periodicals and books as well as Ellen White), and `sources/kjv.txt` each cited verse. To write them again, copy `~/.bible/egw-paragraphs.db` and run `bun run pull <copy>`; the script reads the copy read-only.

Corpus texts keep their OCR errors (Miller's "take 457 form 2300" is in the source). Only clean clauses are quoted.

`sources/UNFOUND.md` lists what was looked for and not found. Nothing in it is stated as fact in the data.
