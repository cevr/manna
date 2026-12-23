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

Scripture stays in the text as printed, with one exception below. A citation is
**explicit** when it prints its book, or continues a list or range that does:
"Heb. 11:26", "1 Cor. 10:2-4", "I Peter 1:9, 10", "1 Jno. 3:2", "Song of Sol. 2:4",
"Philem. 10", "Apoc. 14:6" (the canon's names and abbreviations, and the old forms
in `citations.ts`), "Jude 14" (a book of one chapter, read as chapter 1), "Ps. 23",
"Daniel 7th chapter", "Daniel 2, 7 and 8" and "Matthew 23. and 24." (chapters
whole, each its own link titled with its first verse, "Psalms 23:1", as the
platform titles one), "Leviticus 16: “And the Lord …" (a chapter before its
quotation), "Acts 3:22 and 7:27" (a bare chapter and verse joined to an explicit
citation by a list's separators). An explicit citation is always linked. A
number after a book's name that a unit or count word follows ("John 7 years",
"Mark 3 times") is no citation. "Vol. 4:310", "Church 5:120" and "p. 3:4" are
pages of other works: neither linked nor reported. A range into another chapter
("Dan. 11:40-12:3") links its first verse alone, as relink writes it.

An "and" joins a verse to the list before it, after a book or a chapter and in a
relative citation alike: "Dan. 11:36 and 37", "Rom. 5:3, 4, and 7", "Jude 14 and
15" and "verses 36 and 37" are each one link that names every verse. It joins
nothing when the number starts another citation ("and 2 Peter 1:4", "and
7:27"), is no verse of the chapter ("Jude 14 and 40"), or is followed by
anything but what may follow a verse: the end, a mark, or a word that opens no
name of things ("and", "is", "we", "in", "the"). So "and 17 centuries", "and 30
pieces of silver", "and 27 A.D.", "and 22 October" and "and 17 of them" join
nothing, whatever the noun. An "or" or a "to" may follow a verse ("37 or the whole
passage"), but not before a number, "more", "less", "fewer" or "so": "and 70 or 80
years", "and 40 to 45 people" and "and 20 or more texts" are counts. After "verses" and one number ("verses 36 and 37
describe") the plural says a second verse comes, and only a count ("and 20
years") or a page ("and 20 pp.") is refused. Lists of words decide both ways, in
`citations.ts`: `AFTER_VERSE` holds the words that may follow a verse, so a word it
lacks leaves a real verse out ("and 37 foretell") and one it holds can let a count in;
after "verses" and one number, `COUNT_WORDS` and the nouns in `PAIRED_VERSE` hold what
is counted, so a noun they lack is let in ("verses 3 and 20 sermons"). It joins nothing either, except after "verses", when it is no later than the verse before it
("Numbers 5:31 and 6", more often a chapter). "Verses 3 and 4 of chapter 5" is
of somewhere else, and stays unlinked. A range or list after a one-chapter book
names its verses: "Jude 11-13", "Obadiah 3, 4".

A chapter in Roman numerals after a book's name ("Dan. viii. 14", "Rev. xiv.
6-12", "Dan. viii. 13, 14; ix. 24") is read, and its link is written in Arabic
with the book's full name, as the platform prints the same citations in the
Present Truth volumes it linked ("Daniel 8:14", "Revelation 14:6-12", "Daniel
8:13, 14; 9:24"; "Psalm 23:1" for one psalm); the report counts these
conversions. A Roman chapter with no verse after the book ("Ps. xxiii.", "Isa.
liii., liv.", "Acts ix., we") is the whole chapter, read as "Ps. 23" is and
written "Psalm 23", "Isaiah 53, 54", "Acts 9, we"; its full stop stays when it
ends the sentence ("Deut. xxx. There" is "Deuteronomy 30. There"). Only a
well-formed numeral in lower case is a chapter: upper case after a word is the
pronoun or a king's number ("Mark I said", "Job I am", "Charles I."), and
"civil" is a word. A Roman chapter the book does not have ("Ps. cli.", "Mark
xx.") and a range of Roman chapters ("Isa. xl.-xlvi.") go to the unread
report. Roman numerals anywhere else stay as printed; a Roman chapter with no
book ("chap. xii. 5", "chap. lxii") goes to the unread report.

A citation is **relative** when it prints no book: "Verse 31", "ver. 9", "vs.
3-5", "v.9", "Key-verse, 6" (a verse), "chap. 5:3", "Ch 15:7", "chapter 7" (a
chapter), "25:34, 35" (a bare chapter and verse). A relative citation is linked
only when something in its own paragraph anchors it; nothing carries over from
one paragraph to the next. It is anchored, in this order, by:

1. an entry of `placed` printed as it is (below);
2. the words it quotes: a quotation printed just before or just after it whose
   words (eight in a row, or the whole of a shorter verse) are those of exactly
   one chapter's verse among the verses it names, read from the database's KJV
   book ("“And Enos lived ninety years, and begat Cainan.” v. 9" is Gen. 5:9).
   Such a citation decides alone and anchors nothing after it;
3. a book named in words just before a relative citation that prints its
   chapter ("Luke informs us (3:1-3)", "In 1Samuel … Chap 1:7"), but:
   - Romans and Hebrews name the people, not the book, after "the" (or
     "the" and up to two words that describe the people) in a sentence
     that does not speak of Paul or his letter ("the empire of the
     Romans", "the unwarlike Romans", "blessings upon the Hebrews"), and
     when joined to another people ("the Jews and Romans", "the
     Phoenicians and Romans"); "in Romans", "the book of Hebrews", "the
     epistle to the Romans" and "Paul tells the Romans" name the book.
   - Galatians, Ephesians, Philippians and Colossians always name the book:
     in the corpus they are only ever Paul's readers ("the Galatians were
     bewitched … chap. 3", "the Ephesians and Colossians alike …; see
     chap. 2" is Colossians 2).
   - "to the <people>" after a writer who is no Bible writer is that
     writer's epistle ("The Epistle of Polycarp to the Philippians, chap.
     2", "Ignatius’s epistle to the Ephesians"); "Paul’s Epistle to the
     Ephesians, chap. 4" and "Clement … quotes Ephesians, chap. 4" are
     Paul's.
   - a book named as the source of a quotation of eight words or more is
     checked against the database's KJV book in two printed forms (with no
     KJV book, no quotation is in the Bible). A quotation, a dash, then
     the name and only its reference ("…the Lord himself.”—Epistle to the
     Ephesians, chap. 4") anchors only when the quotation is in that book.
     A quotation the citation introduces with a colon and a dash ("In the
     epistle to the Ephesians, chapter 1, we find the following:— “On
     hearing …”") anchors only when the quotation is anywhere in the
     Bible: one from another Bible book still links the named chapter. In
     any other form the quotation is not checked and the name anchors: a
     colon with no dash ("In the epistle to the Ephesians, chapter 4, we
     read: “…”"), or the name after the quotation with no dash ("“…,” says
     the epistle to the Ephesians, chap. 4"). A citation
     that prints such a name with its chapter and verse ("…”—Epistle to
     the Ephesians, chap. 1:9") is left as text and goes to the unread
     report;
4. the paragraph's `place`, with nothing foreign between: no book named in
   words but that one ("Isaiah speaks of both (ver. 20)" is not of the
   chapter), and no quotation of eight words or more that is not of that
   chapter. The place carries on through the relative citations it (or an
   entry of `placed`) linked; any other citation ends it, and a relative
   chapter printed as a look back ("as in chapter 1:8", "(see chap. 8:1)") is
   linked but leaves it as it was.

An explicit citation earlier in the paragraph never anchors one: "Dan. 8:13.
Then verse 14" leaves "verse 14" unlinked, since a guess from the citation
before is wrong too often (about one in twenty-five on the measured books) and a
wrong link misleads where a reported one does not. The report names the verse
that citation suggests as a candidate ("verse 14, perhaps Daniel 8:14"); to
accept it, declare the place with `placed`
(`{"printed": "verse 14", "place": "Daniel 8"}`) and add the book again.

A relative citation that says it is of somewhere else ("verse 6 of Revelation
12", "verses 2-17 of that chapter") is not anchored. Nor is a chapter of another work
than the Bible, by 3 or 4: one printed after that work's author, title or part
with only the rest of its reference between and no Bible book named there
("Gibbon’s Decline and Fall of the Roman Empire, chap. 3", "Josephus, Ant.,
B. 12, chap. 10", "“Ancient History,” book xix, chap 1", "Id., chap. 13", "A History of
Messianic Speculation …, Volume II, chapter 8"), or
followed by a part only such a work has ("chap. 3, par. 37"). "Dr. Clarke on 2
Thessalonians, chap 2" names the book after the work, so it reads from 2
Thessalonians. Every relative citation
not anchored stays text and goes to the add and dry-run reports as an
**unlinked relative citation** with its paragraph and its candidate when it
has one, a class apart from the unread report, so none is missed silently; the
report counts the unlinked ones and how many of them have a candidate. So do the relative forms the
reader does not link: an ordinal ("13th and 14th verses", "15th v.", "the
8th verse of chapter 3", "eighth chapter of 1 Kings"), a chapter after its
number ("21 chap.", "14 Rev."), a range of chapters in words ("chapters 53 to
59", "Chaps. 36 - 39"), numbered chapters ("13. 14. 15. and 16. chapters"),
chapters listed in prose after "Chapter 53." ("; 54. the New Jerusalem") and a
chapter's number alone before a quotation ("flow. 22, “And he shewed").

Two optional fields declare where a paragraph's relative citations are:

- `place`, a chapter ("Exodus 16"), anchors the paragraph's relative
  citations before its first explicit one: a "Verse 27" in an answer whose
  question cited the chapter.
- `placed`, a list of `{"printed": "verse 35", "place": "Daniel 11"}`, reads
  one relative citation inside the paragraph, the first printed so and not
  yet taken, from that chapter: a "verse 35" after a citation of another
  chapter in the same paragraph, or one the report gives a candidate for.
  The relative citations after it with nothing foreign between read from
  that chapter too.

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
