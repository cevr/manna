# Local books

A local book is a text kept outside the EGW library (a scanned pioneer book, a
tract) and added to the paragraph corpus in the shape the library's books have,
so lookup, search, the Bible links and commentary read it like any other book.

```
manna egw add <folder> [--db <path>] [--dry-run] [--json]
manna egw remove <code> [--db <path>] [--json]
```

`--db` names the paragraph database (default `EGW_PARAGRAPH_DB`, else
`~/.bible/egw-paragraphs.db`); point it at a copy to try a book first. A
plain copy of the file alone, with no `-wal` or `-shm` beside it, will do.
`--dry-run` only reads the database, opened read-only (immutable when no
`-wal` or `-shm` stands beside it): the file stays byte-equal, no `-wal`
or `-shm` is left beside it, and none is created where none is. `add`
checks the book by the same reads before it writes, and `remove` finds the
book by them, so a refusal leaves the database as a dry run does; only a
real add or remove writes, and may leave a `-wal` and `-shm`. `remove`
refuses a database that does not exist, and both refuse a file that is not a
paragraph database. Every failure (a missing folder or book file, a bad
`book.json` or line, a database that cannot be read, a refusal) prints one
line and exits 1. The report lists each unread citation with its
paragraph: a form the reader does not know, a chapter or verse the KJV lacks,
or anything else that looks like one (a capitalised word, then chapter:verse).

## The folder

`book.json`, the metadata (`LocalBookMeta` in `format.ts`):

| field                          | what                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `code`                         | the code ref codes print, e.g. `BRHC89`; letters, digits, `-`; never a library book's code |
| `title`, `author`, `publisher` | as the title page has them                                                                 |
| `year`                         | the printing's year                                                                        |
| `shelf`                        | the corpus section it stands on: `pioneer-library`, `bible`, …                             |
| `source`                       | `url` of the scan or file, its `sha256`, an optional `note`                                |

`paragraphs.jsonl`, one paragraph per line in reading order (`LocalParagraph`):

```json
{"page":12,"kind":"question","text":"5. Why did Moses give up the riches of Egypt?"}
{"page":12,"kind":"answer","text":"\"Esteeming the reproach of Christ greater riches than the treasures in Egypt.\" Heb. 11:26."}
{"page":14,"kind":"heading","level":2,"text":"The Sure Word of Prophecy"}
```

`kind` is one of `heading` (with `level` 1 for the title, 2 for a part, 3
below), `paragraph`, `question`, `answer`, `table` (its rows are its lines and
a row's cells are split by tabs; a cell's relative citation, such as a ditto
"” 3:5" or "do 5:9", reads from the chapter its column cited last in the rows
above, columns counted from the row's end, else from the table's citation
before it; nothing carries into or out of a table) and `note`. `page` is the
printed page the paragraph starts on; pages never go back.

Scripture stays in the text as printed, with one exception below: "Heb. 11:26",
"1 Cor. 10:2-4", "I Peter 1:9, 10", "1 Jno. 3:2", "Song of Sol. 2:4", "Philem. 10",
"Apoc. 14:6" (the canon's names and abbreviations, and the old forms in
`citations.ts`), "Jude 14" (a book of one chapter, read as chapter 1), "Ps. 23"
and "Daniel 2, 7 and 8" (chapters whole, each its own link titled with its first
verse, "Psalms 23:1", as the platform titles one), "Verse 31", "ver. 9", "vs. 3-5",
"v.9" (the chapter cited last), "chap. 5:3", "Ch 15:7", "chapter 7" (the book cited
last), "25:34, 35" (a chapter and verse with no book: the book cited last). A
number after a book's name that a unit or count word follows ("John 7 years",
"Mark 3 times") is no citation. "Vol. 4:310", "Church 5:120" and "p. 3:4" are
pages of other works: neither linked nor reported. A range into another chapter
("Dan. 11:40-12:3") links its first verse alone, as relink writes it.

A chapter in Roman numerals after a book's name ("Dan. viii. 14", "Rev. xiv.
6-12", "Dan. viii. 13, 14; ix. 24") is read, and its link is written in Arabic
with the book's full name, as the platform prints the same citations in the
Present Truth volumes it linked ("Daniel 8:14", "Revelation 14:6-12", "Daniel
8:13, 14; 9:24"; "Psalm 23:1" for one psalm); the report counts these
conversions. Roman numerals anywhere else stay as printed; a Roman chapter with
no book ("chap. xii. 5") goes to the unread report.

The chapter cited last carries over from one paragraph to the next, and a
relative citation reads from it, with four exceptions: a heading that is a
book's name alone ("Galatians") is the book the paragraphs under it read a
bare chapter and verse from; a book named in words just before a citation with
no book ("Luke informs us (3:1-3)", "In 1Samuel … Chap 1:7") is that citation's
book, and a relative verse after a book so named that is not the place's
("Isaiah speaks of both (ver. 20)") is reported, not guessed; a relative chapter
printed as a look back ("as in chapter 1:8", "(see chap. 8:1)") is linked but
leaves the chapter as it was; and a relative verse whose text before it quotes
(eight words in a row) the same verse of exactly one other chapter of the book,
and not the chapter cited last's, reads from that chapter ("“And Enos lived
ninety years, and begat Cainan.” v. 9" after Gen. 1 is Gen. 5:9), the verses
read from the database's KJV book. A `note` is an aside, so the chapter its own
citations name carries on only through the notes that follow it, and the
paragraph after them reads from the chapter cited before the note. Two optional
fields say otherwise where the book means another chapter:

- `place`, a chapter ("Exodus 16"), is where the paragraph's relative
  citations start reading: a "Verse 27" that goes back past an aside's
  citation.
- `placed`, a list of `{"printed": "verse 35", "place": "Daniel 11"}`, reads
  one relative citation inside the paragraph, the first printed so and not
  yet taken, from that chapter: a "verse 35" after a citation of another
  chapter in the same paragraph.

The format holds no database detail. `tests`: `install.test.ts` adds a tract
(`fixtures/tract`) and generated books.

## What `add` writes

The rows a book the sync installs has (BRHC99 is the model):

- `books`: the code, title, author, paragraph count, `book_type` `book` and
  `section` = `shelf`. The id is `localBookId(code)`, in a range from
  900,000,000 the library's ids (under 20,000) never reach, the same in every
  database.
- `paragraphs`: `ref_code` = `para_id` = `<id>.<n>` in reading order;
  `refcode_short` = `<CODE> <page>.<k>`, k counting the page's body
  paragraphs, `<CODE> <page>` for a heading; `element_type` `h1`-`h3`, `p`
  (`standard-indented`) or `table`; each citation a `ScriptureRef` node titled
  with its first verse in full ("Hebrews 11:26", "Jude 1:14") around the printed text, its
  `dataLink` that verse's paragraph in the database's KJV book ("1965.4132")
  as the platform's nodes have it, for every book of the Bible (the KJV book
  prints "1Samuel", "SongofSolomon", "Psalm"), empty when the database has no KJV book.
- `paragraph_bible_refs`: written by the same `relinkBibleRefs` that
  `manna egw relink` runs, so the two agree.
- `paragraphs_fts`: kept by the table's triggers.
- `local_books`: one row per local book (code, digest, year, publisher,
  source). It is the mark that a book was added here: `remove` takes out only
  a book with a row, every row of it, and refuses a library book. Removing the
  last local book drops the table, so the database is as it was before any.

Adding the same folder again changes nothing (its digest matches); a changed
folder replaces that book's rows only. A code or id another book holds is
refused.

## What reads it

- Lookup (`manna egw "BRHC89 12.1"`), the FTS search and the Bible links read
  it at once. `manna egw search` scopes by author: a non-White book is in
  `--scope pioneer` and `all`, not the default `egw`. A running search daemon
  answers from the database it started on; run with `BIBLE_SEARCH_DAEMON=off`
  (or restart the daemon) after adding to a database it is not serving.
- The vector index (`~/.bible/vectors.bvi`, `packages/scripts`
  `build:vectors`) holds the paragraphs it was built from; a local book joins
  semantic search when the index is built again.
- The weekly sync installs only the ids the library lists, so it never
  touches a local book; its report counts one as local-only.
- A paragraph-schema version bump drops and rebuilds `paragraphs`; a local
  book is then added again from its folder.
