# The pioneer line

`books.json` lists every book of the paragraph corpus (`egw-paragraphs.db`, 1486 books) and rules each one in or out of the owner's pioneer line. The line, in the owner's words: "Ellen White, U. Smith, Haskell, J. N. Andrews, James White, J. H. Waggoner, Loughborough, Bates, A. T. Jones, E. J. Waggoner, Prescott, William Miller, Samuel Snow and the other Millerite writers; every lifetime edition". Out: later compilations, and anything made after the author's death. His later answers add Cottrell, Cornell, Bourdeau, Butler, Stephenson, Annie R. Smith, Rebekah Smith and Magan as line authors; the Advent Review, the Review and Herald volumes, the General Conference Bulletins and Fundamental Principles 1872 as papers of the line (q227); Fundamental Principles 1889, Historical Sketches of the Foreign Missions (1886) and the 1901 Conference record EGWARGC as pioneer-era items (q228). Twentieth-century writers about the pioneers stay out ("Froom and anything later").

It lives in `@manna/core` (`@manna/core/pioneer-line`) because both the ties eval (`packages/scripts/src/ties-eval`) and the `manna` find and ties commands read it. The eval refuses to build its index when a corpus book has no row, or a row names a book the corpus lacks (`listCoverage`): that run is the check against the real corpus. The gate's test checks the same function on a fixture.

Counts: 795 kept, 530 out, 161 doubtful-out.

## A row

- `id`: the corpus `book_id`, the key (book codes repeat: the corpus has many `ARSH` volumes).
- `code`, `title`, `author`, `kind`: as the corpus's books table gives them.
- `year`: the work's year: its first publication, or the author's own revision (The Great Controversy 1911). `printing`: the printing's year, where the corpus's edition is a later printing and its year is known.
- `yearFrom`: where the year was read: the quoted front-matter line and its ref code, the corpus's own record (Nichol's bibliography in Ellen G. White and Her Critics, EGWC 691–703), each item's dateline for a periodical, or "none in the book".
- `ruling`: `kept`, `out` or `doubtful-out` (left out because the front matter does not settle it).
- `rule`: the rule that decided it, one of the names below. Each is its own name so a class can be flipped as data.
- `evidence`: the front-matter quote, with its ref code, that the ruling rests on; every kept row has one.
- `attribution`: an author the front matter does not give, with its source (Fundamental Principles 1872, Uriah Smith's).
- `until`: for a book of dated items (periodicals, letters and manuscripts, papers), the last day an item may carry: the author's death, 16 July 1915 for Ellen White. `paragraphKept` drops a paragraph whose ref code is dated later; a ref that names only a year is compared by its year, and one that names no date stays.
- `overlap`: pages another kept book holds. Historical Sketches of the Foreign Missions (HSFM) prints Ellen White's sections on pages 119–249 and 280–294; the corpus also holds them as her book HS, so `paragraphKept` counts those pages under HS only.

`lineAuthorsDied` gives each line author's death date and its source.

## The rules

A work first published in its author's lifetime under the author's name is kept, in a later printing too, unless its front matter states a later hand (a compilation, a re-arrangement, an abridgement, added or removed text, completion or editing by others, an adaptation). The lifetime first publication is shown from the front matter, else from the corpus, else marked external with its source; a work whose lifetime first publication is not shown is doubtful-out.

| ruling       | rule                                                                          | books |
| ------------ | ----------------------------------------------------------------------------- | ----- |
| doubtful-out | a committee's statement: the author's part not shown                          | 2     |
| doubtful-out | a debate or hearing report: others' words are in its text                     | 9     |
| doubtful-out | a later hand: the edition adds others' words                                  | 2     |
| doubtful-out | a revised edition: the reviser and its year not shown                         | 1     |
| doubtful-out | authorship not shown in the front matter                                      | 1     |
| doubtful-out | its front matter judges it printed after the author's death                   | 1     |
| doubtful-out | lifetime first publication not shown                                          | 145   |
| kept         | a Millerite paper, its issues dated                                           | 12    |
| kept         | a year its own text states, in the author's lifetime; printing year not shown | 17    |
| kept         | first publication stated in its text, in the author's lifetime                | 5     |
| kept         | her letters and manuscripts, each dated                                       | 25    |
| kept         | her periodical articles, each dated                                           | 78    |
| kept         | later printing of a lifetime work, no later change stated                     | 22    |
| kept         | later printing, later foreword silent on the text                             | 15    |
| kept         | later printing, text attested unchanged                                       | 6     |
| kept         | lifetime edition                                                              | 196   |
| kept         | paper of the pioneer line (owner, q227)                                       | 42    |
| kept         | pioneer-era item (owner, q228)                                                | 3     |
| kept         | text dated in the author's lifetime; printing year not shown                  | 127   |
| kept         | the author's articles in a periodical, each dated                             | 242   |
| kept         | the author's own preface shows the author published it                        | 5     |
| out          | a CD-ROM editor's summary, not a writing of the line                          | 1     |
| out          | a compilation in the author's lifetime (front matter states it)               | 20    |
| out          | a compilation made after the author's death                                   | 144   |
| out          | a compilation, undated (a string of credited quotations)                      | 11    |
| out          | a devotional re-arrangement made after her death                              | 15    |
| out          | a first printing after the author's death                                     | 5     |
| out          | a later hand: completed by others after her death                             | 1     |
| out          | a later hand: edited by others after the author's death                       | 3     |
| out          | a later hand: text added after her death                                      | 1     |
| out          | a later hand: text added after the author's death                             | 3     |
| out          | an adaptation by others                                                       | 1     |
| out          | an adaptation or condensation by others                                       | 21    |
| out          | an author off the line                                                        | 191   |
| out          | by the White Estate                                                           | 77    |
| out          | later writer, off the line (owner: Froom and anything later)                  | 33    |
| out          | not a writing                                                                 | 2     |
| out          | the only year shown is after the author's death                               | 1     |

- "lifetime edition": the front matter dates the edition in the author's lifetime.
- "later printing, text attested unchanged": a later foreword says the text is the author's (quoted). "later printing of a lifetime work, no later change stated": the front matter holds only the original matter. "later printing, later foreword silent on the text": a later foreword that says nothing of the text (quoted).
- "the author's own preface shows the author published it": an "Author's Preface", or a preface signed by the author, with no year in the book.
- "text dated in the author's lifetime; printing year not shown": no printing year in the book, but every full date its paragraphs carry (Month day, year) falls in the author's life; the row's year is the latest of them, quoted with its ref, marked as the text's date. Kept as her letters and manuscripts are kept, by the date of the text (orchestrator, Amendment 4).
- "a year its own text states, in the author's lifetime; printing year not shown" and "first publication stated in its text, in the author's lifetime": a dateline, signature or credit line the text gives (quoted), for a book with no printing year.
- "a compilation, undated (a string of credited quotations)": a fifth or more of its paragraphs end in a credit line ("—Testimonies for the Church 5:25").
- "lifetime first publication not shown": no year in the front matter, the corpus or the text; the EGW Writings API's book record, which carries a publication year, could not be read here (its client credentials were refused).
- "a compilation in the author's lifetime (front matter states it)": the front matter says the book was gathered from other writings (Christian Education, Counsels to Teachers, Gospel Workers, Selections from the Testimonies); out until the owner rules on lifetime compilations.
- Ellen White's periodicals and letters and manuscripts are dated per item: a periodical item by the dateline in its ref code (`RH July 16, 1915, par. 3`), a letter or manuscript by its year (`Lt 12, 1915, par. 1`). Items after 16 July 1915 are dropped (the Review's 1939 and 1956–59 reprints, the Bible Training School to 1917). Paragraphs with no date in their ref code are each volume's own header paragraphs and stay; none of them cites a verse.

## Changing it

The list is data: edit a row by hand, keeping its evidence a quote with its ref code. When the corpus gains or loses a book, the ties eval stops and names it; add or drop its row.
