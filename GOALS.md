# Goals

> "i'll say that the goal for mana is that we want to create a sort of repository or ministry related work. we want to build the whole local corpus so that we can kind of create tools, websites, and anything necessary for ministry. obviously, the foundation is pioneer-based historicist, 7th day adventism, basically"
>
> The owner, 30 December 2026

Hold a new ask against this page: which outcome does it move, and which guard could it break? `NORTH_STAR.md` rules how the film lab is built; this page says what success is for the whole.

**Reading the tables.** "Today" was measured on 30 December 2026 at `6696a0fd1`, unless it says _recorded_ (an earlier run's number, with its date) or _to measure_ (no number yet). Every "Today" not marked so is printed by the command cited beside it; a share or a remainder is worked from the numbers it prints. `[C1]` is a command at the foot. **Good** is the owner's: _his to give_ is a threshold he has not set, and "inferred" is a reading of his words that he has not confirmed. **Guard** must not get worse.

## The project

| Outcome                                                                        | Measure                                                                                            | Today                                                                                 | Good                                           | Guard                        |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------- |
| **1. The local corpus is whole**                                               | [C1] what is held; [C2] the pioneer line; [C7] and [C10] what search reaches; [C3] a paper's years | 1,487 books, 3,018,806 paragraphs; the line keeps 878 books, 70 are doubtful, 539 out | _His to give_; the order of work is his, below | [C1] does not fall; 878 kept |
| **2. Whatever ministry needs can be built from it**                            | [C4] public sites that answer; the parts below                                                     | 3 of 3: EGW Search, First the Blade, the film screening site                          | _His to give_                                  | 3 of 3                       |
| **3. The foundation holds: pioneer-based, historicist, Seventh-day Adventist** | [C5] paragraphs in the pioneer index from outside the line; [C6] failed quotations in teachings    | 0 of 182,273 paragraphs; 48 of 818 quotations, all in 2 of 13 files                   | His three conditions, below                    | 0 from outside the line      |

### Outcome 1: the order of work

"Make what we hold searchable first, then fill gaps" (the owner, 30 December 2026).

1. **Every kept book findable by verse and by meaning.** By verse: 50 kept books (1,463 paragraphs) have no verse citation, linked, printed or quoted, so `manna find` and `manna ties` never show them; the largest are _Small Fruits_ (184) and _Sunday Legislation_ (117) [C7]. By meaning: 961,253 of the corpus's 3,018,806 paragraphs (32%) have a vector [C10].
2. **Then the missing sources.** The _Review_ volumes hold nothing dated for 1867-78, and little but articles from 1879 on; the British _Present Truth_ has nothing for 1889 [C3]. 52 of the 70 doubtful books wait only on proof of a first publication in the author's lifetime [C2]. 18 books failed to download, none a pioneer work [C8].

### Outcome 3: before something goes out

"Three conditions" (the owner, 30 December 2026). All three hold, or it does not go out.

| Condition                                                        | Checked today by                                                                      | Still to build                                                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| No failed quotation                                              | `manna check <file>` reports 0 problems                                               | It passes a file in which it finds no quotation to check; it must say so  |
| No source from outside the pioneer line, unless labelled as such | Nothing: a reader looks each source up in `packages/core/src/pioneer-line/books.json` | `manna check` naming each cited source outside the line that has no label |
| His approval of our own wording                                  | The 1844 tour only: 35 of 47 texts approved [C9]                                      | The same record of approval for teachings, lessons and films              |

No command judges doctrine: the frame rules of `skills/bible/SKILL.md` need a reader.

## The parts

"Corpus first, I'll order the rest" (the owner, 30 December 2026). The corpus and the CLI come first. **The parts after it are not ranked: their order is his to give.**

### First: the `manna` CLI, its corpora and pioneer search

| Outcome                                             | Measure                                                      | Today                                                                                            | Good                                                                               | Guard                                                                                       |
| --------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| A half-remembered verse is found                    | `bun run ties:eval --leg find`, right verse in the first ten | _Recorded 16 Dec_, held-out set: garbled wording 100%, his own gloss 57%, his short headline 22% | _His to give_                                                                      | The same three numbers                                                                      |
| A verse leads to the pioneers' own cross-references | `bun run ties:eval --leg ties`, right verse in the first ten | _Recorded 23 Dec_ at `be31913d2`: 49 of 151 (dev), 29 of 75 (held-out)                           | _His to give_                                                                      | dev 49 of 151                                                                               |
| Search by meaning covers the whole corpus           | [C10] over [C1]                                              | 961,253 of 3,018,806 (32%)                                                                       | All of it; inferred from "our vectors should also support all our corpus" (15 Dec) | `manna find` answers in about 1.2 s (_recorded 16 Dec_); `bun run test:perf` (_to measure_) |

### The hymnal app and its chords

| Outcome                                     | Measure                                     | Today                                                          | Good                                                                                                  | Guard                                               |
| ------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| The One 3 version does all the old one does | `grep '^Totals' apps/hymnal/one3-ledger.md` | 385 parts: 327 verified, 41 converted, 16 open, 1 dropped      | None converted or open; inferred from "it should be feature complete" (25 Dec)                        | 0 findings: `bun apps/hymnal/tools/ledger-check.ts` |
| The words fall on the notes the page prints | [C11] pinned lines                          | 1,291 right, 6 known wrong                                     | _His to give_                                                                                         | 0 lost [C11]                                        |
| The chords are what a guitarist would play  | `bun run --cwd packages/hymnal brad-check`  | 79.8% agreement with one guitarist's charts; 8 hymns under 50% | No number as a bar; inferred from "we don't have to take Brad's charts as a source of truth" (14 Dec) | 1 hymn opens without a chord (161, by design)       |

### Heartseed

"A vocal first memorization app that uses all the modern methods to really memorize the whole Bible" (his words).

| Outcome                                     | Measure | Today                                                                    | Good          | Guard      |
| ------------------------------------------- | ------- | ------------------------------------------------------------------------ | ------------- | ---------- |
| The One 3 version does all the old one does | [C12]   | 232 parts: 9 verified, 10 shared by both versions, 2 converted, 211 open | _His to give_ | 9 verified |

### The study site, Prophecy and History, with the 1844 chart

| Outcome                                                        | Measure                               | Today                                                       | Good                                                                                              | Guard                                                                                                         |
| -------------------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Someone with no understanding of prophecy can go the whole way | [C13] lessons begun, of 191 planned   | 1 (lesson 33)                                               | 191; inferred from "from zero understanding of prophecy to kind of a full understanding" (27 Dec) | 1                                                                                                             |
| Each source book can be studied by questions                   | `bun run --cwd apps/course questions` | 354 of 354 chapters of the six new guides, 14,175 questions | About 13,078 questions: the rate he chose on 27 Dec                                               | "the questions keep their laws", same command                                                                 |
| The 1844 reckoning is told in words he stands behind           | [C9]                                  | 35 of 47 texts approved                                     | _His to give_                                                                                     | 35; the chart's first script under 190,193 bytes (181,408 _recorded 24 Dec_, `packages/reckonings/README.md`) |

### EGW Search

| Outcome                        | Measure                               | Today                        | Good          | Guard                                                                                            |
| ------------------------------ | ------------------------------------- | ---------------------------- | ------------- | ------------------------------------------------------------------------------------------------ |
| It is there when someone looks | `curl -fsS https://egw.cvr.im/health` | Answers, vector search ready | _His to give_ | The live verse links match ours: `bun run --cwd apps/egw-search commentary:check` (_to measure_) |

### The films, their engine, and First the Blade

| Outcome                               | Measure                               | Today                                                                               | Good          | Guard                                                          |
| ------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------- | ------------- | -------------------------------------------------------------- |
| Films are finished and there to watch | [C14] films listed on First the Blade | 0, across 4 series; _In Its Order_ waits on his voice recording (_recorded 28 Dec_) | _His to give_ | The site answers [C4]; `bun run test:e2e:check` (_to measure_) |

### Teachings, through the bible skill

| Outcome                          | Measure         | Today                                                                                                                                                     | Good                                              | Guard               |
| -------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------- |
| Every quotation is word for word | [C6], by folder | Failed: teachings 48 of 818, Sabbath School 0 of 363, older studies 1,150 of 5,154, older messages 46 of 77 (95 of 96 files have none the check can read) | 0 in anything that goes out (his first condition) | Sabbath School at 0 |

**Dormant:** Selah (`apps/selah`), last changed 26 October, retires when Heartseed on the Mac replaces it.

## Missing measures

| Not yet countable                            | What must be built                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------------------ |
| How complete the corpus is, as a share       | A list of what the pioneers published, by paper and year, to hold [C1] against       |
| Whether a verse is remembered                | A Heartseed export of recalls, and a count still known after 30 and 90 days          |
| Whether a learner understands                | A trial: one newcomer, one lesson, its Look back questions, marks written down       |
| Whether EGW Search finds the right passage   | A fixed set of questions with known passages, scored as `ties:eval` is               |
| Whether anyone uses what is public           | One command printing a private count of visits, film views and confirmed subscribers |
| Whether a teaching served those who heard it | The owner's rating in the teaching's front matter                                    |

## Commands

Run from the repository root. The corpus is only read. When a number here is measured again, change it with its date and commit.

```bash
# C1 the corpus, by collection and whole
sqlite3 -readonly ~/.bible/egw-paragraphs.db "select section, count(*), sum(paragraph_count) from books group by 1 union all select 'whole', count(*), sum(paragraph_count) from books"
# C2 the pioneer line: its totals, then its reasons
sqlite3 -readonly ~/.bible/find-pioneer.db "select verdict, count(*) from books group by 1; select verdict, reason, count(*) from books group by 1, 2 order by 1, 3 desc"
# C3 paragraphs by year: ARSH the Review, PTUK the British Present Truth
for p in ARSH PTUK; do echo $p; sqlite3 -readonly ~/.bible/egw-paragraphs.db "select refcode_short from paragraphs join books using (book_id) where book_code='$p'" | perl -ne '$n{$1}++ if /,\s+(1[789]\d\d)\b/; END { print "$_ $n{$_}\n" for sort keys %n }'; done
# C4 the public sites
for u in egw.cvr.im/health firsttheblade.com films.cvr.im; do curl -s -o /dev/null -w "%{http_code} $u\n" "https://$u"; done
# C5 indexed paragraphs from outside the line, then all indexed paragraphs
sqlite3 -readonly ~/.bible/find-pioneer.db "select sum(b.verdict<>'kept'), count(*) from paras p join books b on b.id=p.book"
# C6 by folder: quotations checked, failed; files, with a failure, with none the check can read
(cd packages/cli/outputs; for d in teachings sabbath-school studies messages; do echo $d; git ls-files -z $d | grep -z '\.md$' | xargs -0 manna check --json | jq -sc '[.[].files[]] | [(map(.checked) | add), (map(.problems | length) | add), length, (map(select(.problems != [])) | length), (map(select(.checked == 0)) | length)]'; done)
# C7 kept books with no verse citation, linked, printed or quoted, their paragraphs, and the two largest
sqlite3 -readonly ~/.bible/egw-paragraphs.db "attach '$HOME/.bible/find-pioneer.db' as find; create temp view unlinked as select e.book_title title, e.paragraph_count n from find.books f join main.books e on e.book_id=f.id where f.verdict='kept' and f.refs=0; select count(*), sum(n) from unlinked; select * from unlinked order by n desc limit 2"
# C8 books that failed to sync
sqlite3 -readonly ~/.bible/egw-paragraphs.db "select count(*), group_concat(book_code, ' ') from sync_status where status='failed'"
# C9 the tour's texts, and those not approved
bun -e 'import { documentOf } from "./packages/reckonings/src/data/stops/approval.ts"; console.log(documentOf().split("\n")[2])'
# C10 paragraphs with a vector
od -An -tu4 -j8 -N4 ~/.bible/vectors.bvi
# C11 hymn lines pinned right, known wrong, lost
bun -e 'import { HELD, LAW, LOST } from "./packages/hymnal/src/underlay-fixture.ts"; console.log(HELD.length, LAW.length, LOST.length)'
# C12 Heartseed's parts by state
perl -ne 'next unless /^\|\s*[A-Z]\d+[a-z]*\s*\|/; @c = split /(?<!\\)\|/; next unless @c >= 7; $n{$1}++ if $c[6] =~ /^\s*(\w+)/; END { print "$_ $n{$_}\n" for sort keys %n }' apps/heartseed/one3-ledger.md
# C13 lessons begun, by number, and lessons planned
ls apps/course/content/lessons; grep -oE 'course of [0-9]+ lessons' apps/course/content/course.md
# C14 films listed on First the Blade, and its series
bun -e 'import { SERIES } from "./apps/firsttheblade/src/content.ts"; console.log(SERIES.flatMap((s) => s.episodes).length, SERIES.length)'
```
