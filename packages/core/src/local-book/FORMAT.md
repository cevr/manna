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
below), `paragraph`, `question`, `answer`, `table` (its rows are its lines; each row's absolute citations are linked, none
relative)
and `note`. `page` is the printed page the paragraph starts on; pages never go
back. Scripture stays in the text as printed: "Heb. 11:26", "1 Cor. 10:2-4",
"I Peter 1:9, 10", "1 Jno. 3:2", "Song of Sol. 2:4", "Philem. 10", "Apoc. 14:6"
(the canon's names and abbreviations, and the old forms in `citations.ts`), "Jude 14" (a book of one chapter, read as chapter 1), "Ps. 23" (a chapter
whole, titled "Psalms 23:1" as the platform titles one), "Verse 31" (the chapter cited last), "chap. 5:3" (the book
cited last). A range into another chapter ("Dan. 11:40-12:3") links its
first verse alone, as relink writes it. A chapter in Roman numerals ("Dan.
viii. 14", "Acts iii. 19") is not read yet, and is not in the unread report
either. The chapter cited last carries over from one paragraph to the
next, and a relative citation always reads from it, even where the text means another chapter; a `note` is an aside, so the chapter its own citations name carries on
only through the notes that follow it, and the paragraph after them reads
from the chapter cited before the note. Two optional fields say otherwise where the book means another chapter:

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
  a book with a row, every row of it, and refuses a library book.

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
