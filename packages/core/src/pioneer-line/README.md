# The pioneer line

`books.json` lists every book of the paragraph corpus (`egw-paragraphs.db`, 1486 books, and one book added locally) and rules each one in or out of the owner's pioneer line. The line, in the owner's words: "Ellen White, U. Smith, Haskell, J. N. Andrews, James White, J. H. Waggoner, Loughborough, Bates, A. T. Jones, E. J. Waggoner, Prescott, William Miller, Samuel Snow and the other Millerite writers; every lifetime edition". Out: later compilations, and anything made after the author's death. His later answers add Cottrell, Cornell, Bourdeau, Butler, Stephenson, Annie R. Smith, Rebekah Smith and Magan as line authors; the Advent Review, the Review and Herald volumes, the General Conference Bulletins and Fundamental Principles 1872 as papers of the line (q227); Fundamental Principles 1889, Historical Sketches of the Foreign Missions (1886) and the 1901 Conference record EGWARGC as pioneer-era items (q228); the 1889 Bible Readings for the Home Circle (BRHC89) as a pioneer-era item, "In, by my ruling" (q267, 2026-12-23); and Lessons on Faith (LOF_ATJ), articles by A. T. Jones and E. J. Waggoner gathered after their deaths, "yeah those should be searchable" (2026-12-30). Twentieth-century writers about the pioneers stay out ("Froom and anything later").

It lives in `@manna/core` (`@manna/core/pioneer-line`) because both the ties eval (`packages/scripts/src/ties-eval`) and the `manna` find and ties commands read it. The eval refuses to build its index when a corpus book has no row, or a row names a book the corpus lacks, a `local` row aside (`listCoverage`): that run is the check against the real corpus. The gate's test checks the same function on a fixture.

Counts: 878 kept, 539 out, 70 doubtful-out.

## A row

- `id`: the corpus `book_id`, the key (book codes repeat: the corpus has many `ARSH` volumes).
- `code`, `title`, `author`, `kind`: as the corpus's books table gives them.
- `year`: the work's year: its first publication, or the author's own revision (The Great Controversy 1911). `printing`: the printing's year, where the corpus's edition is a later printing and its year is known.
- `yearFrom`: where the year was read: the quoted front-matter line and its ref code, the corpus's own record (Nichol's bibliography in Ellen G. White and Her Critics, EGWC 691–703), each item's dateline for a periodical, or "none in the book".
- `yearBasis`: where the year comes from. `imprint`: the book's own title page, copyright line or dateline. `text`: the text dates itself, by the rule `yearRule` names, its words quoted with their ref in `yearQuote`: `dateline` (a dateline or signature date, place and date or a date alone on its own line, among the first or last three paragraphs the line keeps), `present` ("at the present time", "this present year", "up to this date" and their kin naming the year), `credit` (a credit line of the work's first printing or first reading: "—Editorial, The Review and Herald, March 13, 1888" closing the only piece, "read at the session … January 25 to 29, 1907 … have had them printed") or `item` (a row read item by item, each item dated by its ref; no quote). A past event the text narrates, a paper it cites and a later hand's note are never its date. `text-bound`: none of these holds, so `year` is only the latest year the paragraphs `readBook` keeps carry as dates (`textYears`: a month with or without its day or days and a year, "Nov. 22nd, 1851", "September 6 to 8, 1905", "March, 1885", or a year after in, of, since, during, the year or A. D., 1700 to 1999; a counted number such as 1260 days, a verse or a page is none): a floor, the work being of that year or later, and never past the author's death. `series`: only a bound from the series it belongs to; `year` is then the number's own year where the corpus shows it (Special Testimonies Series B No. 1, 1903), else the row has `yearRange` [first, last] and no year. `external`: a named outside source (Nichol's bibliography, the Encyclopedia of Seventh-day Adventists, the corpus's title, a CD-ROM note). `none`: no year shown. `shownYear(book, ref)` is the year a consumer may show beside a tie, in words it can print: a dated item's own year, else the row's year for imprint, text and external, "1885 or later" for text-bound, the span for a series, and nothing for none.
- `ruling`: `kept`, `out` or `doubtful-out` (left out because the front matter does not settle it).
- `rule`: the rule that decided it, one of the names below. Each is its own name so a class can be flipped as data.
- `evidence`: the front-matter quote, with its ref code, that the ruling rests on; every kept row has one.
- `attribution`: an author the front matter does not give, with its source (Fundamental Principles 1872, Uriah Smith's).
- `writers`: the writers of a book more than one wrote, a range each: its first and last paragraph by the corpus `ref_code`, and who wrote them. The book's `author` wrote the rest. `writersOf` places the ranges, the index keeps the writer on each paragraph, and `find`, `ties` and `ties --author` name and count that writer, not the book's. `attribution` holds the evidence. Lessons on Faith (LOF_ATJ) has three: chapters 1, 3 and 5 to 8 are E. J. Waggoner's.
- `until`: for a book of dated items (periodicals, letters and manuscripts, papers), the last day an item may carry: the author's death, 16 July 1915 for Ellen White. `readBook` drops a paragraph dated later; a ref that names only a year is compared by its year.
- `overlap`: pages another kept book holds. Historical Sketches of the Foreign Missions (HSFM) prints Ellen White's sections on pages 119–249 and 280–294; the corpus also holds them as her book HS, so `readBook` counts those pages under HS only.
- `apparatus`: a later printing's added matter, set apart (a foreword, prologue, biographical sketch, appendix, notes set apart at the end, an index, a study-guide notice). Each range names its first and last paragraph by the corpus `ref_code` and what it is; `apparatusSpans` places it in corpus order (`puborder`), and the eval's index holds none of its paragraphs. The eval refuses to build when a range's ref code is not in the book. Any kept row may carry ranges: a later printing's publisher's preface whose words do not tie it to the lifetime edition, an editor's or CD-ROM editor's note standing as its own paragraph, a later imprint. A later note with no ref code can carry no citation and is never indexed.
- `local`: `true` for a book that is in a corpus only where someone added it (`manna egw add`), as BRHC89 is. A corpus without it still builds; every other book the corpus lacks stops the build.

## How the list is read

`readBook(book, paragraphs)` reads one corpus book as the line reads it, and every reader of the list reads through it. It keeps each paragraph of a kept book, with its text, and names why it leaves out each other one, the first of these that holds:

- `overlap`: another kept book holds its page.
- `after-death`: its date passes the row's `until`.
- `apparatus`: it lies in one of the row's ranges.
- `later-note`: it is wholly a bracketed later note: a note naming a later product (the CD-ROM, a compiled book, the White Estate or its document files, a collection's editors, a retyping after 1944), wherever it stands. A note that runs over several paragraphs (16 at most) is read over its whole bracket for that mark, so a note naming the Estate only in its last paragraph is later from its first (19LtMs, Ms 7, 1904, par. 2–13), and is left out to its closing bracket, or to the end of its item when the bracket never closes (the Estate's 1973 note in 3LtMs). A paragraph that holds the author's text and such a note is kept, with the note cut from the text the line reads (ARSH 1680.2257 keeps James White's 1864 "—Ed." note; FRGC 942.27 and HST's page notes keep their text).
- `undated`: a row read item by item (her periodical articles, her letters and manuscripts, an author's articles in a periodical, a paper of the line, a Millerite paper) cannot date it, by its ref or by the nearest dated heading or ref before it. A volume's title line, the White Estate's introductions to the Signs of the Times and Youth's Instructor volumes and a reprint's index before the first issue go this way. A row whose year is its imprint (Fundamental Principles 1872) is read whole.

`lineAuthorsDied` gives each line author's death date and its source.

## The rules

A work first published in its author's lifetime under the author's name is kept, in a later printing too, unless its front matter states a later hand (a compilation, a re-arrangement, an abridgement, added or removed text, completion or editing by others, an adaptation). The lifetime first publication is shown from the front matter, else from the corpus, else marked external with its source; a work whose lifetime first publication is not shown is doubtful-out.

Added matter is ruled by where it stands (Amendment 5). A lifetime work whose later printing adds only separable apparatus is kept under "later printing, later apparatus set apart", with the apparatus named in the row and left out wherever the list is read: Early Writings' Historical Prologue, the Testimonies' "The Times of Volume N", a White Estate foreword, the 1992 matter of The Great Second Advent Movement. Additions inside the author's text (an added paragraph, bracketed notes through the text, a completed or re-arranged text) stay a later hand. A book whose title or front matter says it is selections or extracts from the author's writings put together by another hand is out as a compilation, whatever date its text carries.

| ruling       | rule                                                                          | books |
| ------------ | ----------------------------------------------------------------------------- | ----- |
| doubtful-out | a committee's statement: the author's part not shown                          | 2     |
| doubtful-out | a debate or hearing report: others' words are in its text                     | 9     |
| doubtful-out | a later hand: the edition adds others' words                                  | 3     |
| doubtful-out | a revised edition: the reviser and its year not shown                         | 2     |
| doubtful-out | authorship not shown in the front matter                                      | 1     |
| doubtful-out | its front matter judges it printed after the author's death                   | 1     |
| doubtful-out | lifetime first publication not shown                                          | 52    |
| kept         | a Millerite paper, its issues dated                                           | 12    |
| kept         | a year an outside source states, in the author's lifetime                     | 96    |
| kept         | a year its own text states, in the author's lifetime; printing year not shown | 15    |
| kept         | articles of the line, gathered later (owner, 2026-12-30)                      | 1     |
| kept         | first publication stated in its text, in the author's lifetime                | 5     |
| kept         | her letters and manuscripts, each dated                                       | 25    |
| kept         | her periodical articles, each dated                                           | 78    |
| kept         | later printing of a lifetime work, no later change stated                     | 15    |
| kept         | later printing, later apparatus set apart                                     | 27    |
| kept         | later printing, text attested unchanged                                       | 1     |
| kept         | lifetime edition                                                              | 194   |
| kept         | paper of the pioneer line (owner, q227)                                       | 42    |
| kept         | pioneer-era item (owner, q228)                                                | 3     |
| kept         | pioneer-era item (owner, q267)                                                | 1     |
| kept         | text dated in the author's lifetime; printing year not shown                  | 117   |
| kept         | the author's articles in a periodical, each dated                             | 242   |
| kept         | the author's own preface; no year shown                                       | 4     |
| out          | a CD-ROM editor's summary, not a writing of the line                          | 1     |
| out          | a compilation in the author's lifetime (front matter states it)               | 30    |
| out          | a compilation made after the author's death                                   | 143   |
| out          | a compilation, undated (a string of credited quotations)                      | 11    |
| out          | a compilation: another hand frames her words in its text                      | 1     |
| out          | a devotional re-arrangement made after her death                              | 15    |
| out          | a first printing after the author's death                                     | 5     |
| out          | a later hand: completed by others after her death                             | 1     |
| out          | a later hand: edited by others after the author's death                       | 2     |
| out          | a later hand: text added after her death                                      | 1     |
| out          | a later hand: text added after the author's death                             | 2     |
| out          | a reprint of a book the list keeps                                            | 1     |
| out          | an adaptation by others                                                       | 1     |
| out          | an adaptation or condensation by others                                       | 21    |
| out          | an author off the line                                                        | 191   |
| out          | by the White Estate                                                           | 77    |
| out          | later writer, off the line (owner: Froom and anything later)                  | 33    |
| out          | not a writing                                                                 | 2     |
| out          | the only year shown is after the author's death                               | 1     |

- "lifetime edition": the front matter dates the edition in the author's lifetime.
- "later printing, text attested unchanged": a later foreword says the text is the author's (quoted). "later printing of a lifetime work, no later change stated": the front matter holds only the original matter. "later printing, later foreword silent on the text": a later foreword that says nothing of the text (quoted), where the foreword cannot be set apart by range. "later printing, later apparatus set apart": a later printing whose only additions are separable apparatus, each range named in `apparatus` and left out.
- "the author's own preface shows the author published it": an "Author's Preface", or a preface signed by the author, with no year in the book.
- "text dated in the author's lifetime; printing year not shown": no printing year in the book, but every full date its paragraphs carry (Month day, year) falls in the author's life; the row's year is the latest of them, quoted with its ref, marked as the text's date. Kept as her letters and manuscripts are kept, by the date of the text (orchestrator, Amendment 4).
- "a year its own text states, in the author's lifetime; printing year not shown" and "first publication stated in its text, in the author's lifetime": a dateline, signature or credit line the text gives (quoted), for a book with no printing year.
- "a compilation, undated (a string of credited quotations)": a fifth or more of its paragraphs end in a credit line ("—Testimonies for the Church 5:25").
- "a reprint of a book the list keeps": the book's body is another kept book's text (LELJB is AJB), so its citations count once.
- "lifetime first publication not shown": no year in the front matter, the corpus or the text, and the book's EGW Writings details page (read for each on 2026-12-30) does not settle it: it gives no year, or a year after the author's death (Andrews's JEO, 1890, and TFC, 1889: a later printing), or the year of his death with no day (J. H. Waggoner's PNR and OGSO, 1889; he died that April), or a lifetime year for a book another rule holds back: a compilation in the author's lifetime (MWV1, MIRP, and the leaflets that string together excerpts from several of Ellen White's writings under no signature of hers: PH022, PH037, whose signature closes only its last article, and PH029), another hand's words in or around the text (PH012, PH168, MWSV2), a committee's statement (PH129), or another author's text (LIWE, which prints Ellen White's chapter of that name in Patriarchs and Prophets).
- "pioneer-era item (owner, q228)" and "pioneer-era item (owner, q267)": kept by the owner's ruling on the named book alone, not by a rule of the line. q267 (2026-12-23) is the 1889 Bible Readings for the Home Circle, by many contributors, edited by J. O. Corliss and published by the Review and Herald; it lets in no other compilation or collection.
- "articles of the line, gathered later (owner, 2026-12-30)": kept by the owner's ruling on Lessons on Faith alone; it is a compilation made after the authors' deaths, and lets in no other. Its compiler's opening is set apart. Its articles also stand in the periodical volumes the list keeps, so a citation in one counts in both.
- "a year an outside source states, in the author's lifetime": no year in the front matter, and a named outside source gives one before the year the author died. The source is the book's EGW Writings details page (`m.egwwritings.org/en/book/<id>/info`), its "Pub-Year" quoted in `yearFrom` with the day it was read, and its "Publisher" quoted too, or the words "the page names no publisher". The page's year shows only that the work was in print in the author's life: every other rule decides first, so a compilation, an adaptation, another hand's work or a printing after the author's death is not kept by it. The Consecrated Way is 1905 by its page, and the corpus's Review prints its chapters II to VIII in 1900 and 1901.
- "a compilation in the author's lifetime (front matter states it)": the front matter says the book was gathered from other writings (Christian Education, Counsels to Teachers, Gospel Workers, Selections from the Testimonies); out until the owner rules on lifetime compilations.
- "a compilation: another hand frames her words in its text": the front matter does not say so, but the text does: her letters and talks quoted and joined, with another hand's bracketed note and narration in the third person (PH116 12.4 "[She again connected with the work in 1911.]", 30.1 "“As the work advances,” she said June 6, 1914"); out by Amendment 5.
- Ellen White's periodicals and letters and manuscripts are dated per item: a periodical item by the dateline in its ref code (`RH July 16, 1915, par. 3`), a letter or manuscript by its year (`Lt 12, 1915, par. 1`). Items after 16 July 1915 are dropped (the Review's 1939 and 1956–59 reprints, the Bible Training School to 1917). Paragraphs with no date in their ref code are each volume's own header paragraphs and stay; none of them cites a verse.

## One text, printed more than once

A paragraph the line prints more than once is one witness. `reprintGroups` (`../find/reprints.ts`) groups the kept paragraphs when `manna find --build` builds the pioneer index; each paragraph's row there names its group's first printing (`witness`) and its own place in the group (`place`), and `manna find` and `manna ties` read those.

**The rule.** Two paragraphs are one text when 60% or more of each one's own words stand in the other and they do not quote different texts. A paragraph's own words are the words that are not a number, not inside curly quotation marks, and not in five words in a row that the King James Bible holds; so two paragraphs that quote one long verse or one long passage are not joined by it. A word stands in the other when it lies in eight words in a row that both hold, four or more of them its own. Two paragraphs quote different texts when each has five or more pairs of words in a row that are not its own, and less than a quarter of either's pairs stand in the other; so extracts under one credit line, and paragraphs that open alike and turn to different Scripture, stay apart, while a quotation that one printing drops or cuts tells nothing. Nor does a quotation a printing only adds: when some printing, one of the two or a third alike to each, stands whole in both, every word and number of it, the two are one text however their quotations differ (ARSH September 9, 1862, page 117.8 stands whole in ARSH April 24, 1856, page 12.11, which adds Jeremiah 10:10-12, and in ARSH September 22, 1863, page 129.14, which adds Psalm 135:13). A paragraph with fewer than 12 own words (often Scripture alone) is told a reprint only directly beside one (or beside two that differ only in what they quote), in both books, when 80% of each one's pairs of words stand in the other. The same ref code with the same text in two corpus books is one page filed twice, and one text. A group is one paragraph and those tied to it directly, never a chain, holds two paragraphs of one book only when they are tied themselves, and never two that quote different texts.

**What a reader sees.** A group takes one of a verse's three places in `find`, and counts once in both commands' co-citations: paragraphs, authors and weight. It is shown as its earliest printing that cites the verse, the others named under it (`also printed`; `reprints` in `--json`). A printing's date is its own for a book of dated items, else the latest year its row gives, after that year's dated items; a book with no year comes last.

**Its error, by hand** (2026-12-30, 122,396 kept paragraphs: 11,958 groups of 27,784 paragraphs). Of 30 grouped pairs read, 15 drawn at random and 15 from the pairs held by the group and not by a direct measure, none is false; and of all 26,261 pairs a group holds, none shares under 60% of the distinct words of the one with fewer, its quotations counted, and none quotes different texts. Of 30 drawn from the 1,567 pairs just under the rule (45% to 60%), 22 are one text the rule misses, 2 are different paragraphs and 6 are price lists. The 22 are paragraphs revised, cut, or merged with a neighbor in one of the printings (GC88 547.1 and 4SP 366.2; PROLI 25.3, half of SITI January 13, 1888, page 26.5). A miss leaves two witnesses where there is one; the rule stands where it does because a false group would hide a witness.

## The verses a paragraph cites

`manna find` and `manna ties` read them from the corpus's links. The publisher links none in some books and prints their references as plain text (The Present Truth vol. 14, Lessons on Faith); a kept book with no linked verse is therefore read from its print, with the reader local books are read by (`readCitations`) and, for a verse named in words ("the third chapter of Genesis and fifteenth verse"), with `wordedVerses`. No row says which: the corpus does, so a book the publisher later links is read by its links. A chapter named with no verse is not indexed, linked or printed.

## Changing it

The list is data: edit a row by hand, keeping its evidence a quote with its ref code. When the corpus gains or loses a book, the ties eval stops and names it; add or drop its row. A book added locally needs a row too, with `local: true`.
