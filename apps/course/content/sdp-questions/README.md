# Haskell's 1908 "Questions for Study" and "Outline Study"

## Files

- `questions.md`: the 642 numbered items by chapter, each with the SDP refcode it asks about.
- `questions.jsonl`: one object per item: chapter, n, text, refcode (null where our copy has no such text), page (printed page of 1908), doubtful (a doubtful reading of the print), and where needed `also` (a second refcode) and `note`.
- `outline-study.md`: pp. 303-311, the p. 307 diagram described, and a map to SDP.
- `p307.png`: the diagram page at 200 dpi.

## Source

Stephen N. Haskell, *The Story of Daniel the Prophet* (South Lancaster, Mass.: Bible Training School, 1908), scan https://documents.adventistarchives.org/books/dp1908.pdf, 375 PDF pages. In the back matter the PDF page is the printed page plus 16. The page images of this scan are the authority.

A second copy, the Library of Congress one at https://archive.org/details/storyofdanielpro00hask, served as a check. It is a different, uncorrected state of the 1908 printing: at XVI.28 it prints "conncil" and at XVI.29 "Emperor" (seen on its image of p. 343); its OCR shows a few more such slips. Where they differ this text follows dp1908.

## Method

1. Three readings were compared word by word: the text layer of dp1908.pdf, a fresh OCR of each column at 300 dpi, and the Library of Congress OCR.
2. Every page, 303-350, was then read against its image at 200 dpi (doubtful places larger).
3. Mapping: the note on p. 312 says the questions follow the paragraphs of the book. In each chapter the items were laid against the paragraphs of our SDP copy in order, and each place where the count slips was settled by content.

Normalized: words divided at a line end are joined; spaced-out letters are closed up; small capitals (B. C., A. D.) are capitals; quotation marks are straight; *...* is italic. A hyphen that falls at a line end was kept in "to-day" (II.31), "text-book" (IX.20), "office-holders" (VII.5) and "full-fledged" (XVIII.29), because the book spells them so elsewhere. I.35 prints "today" within the line.

## Counts

| Chapter | Items | Last printed number | Without a refcode |
|---|---|---|---|
| I | 37 | 37 | 0 |
| II | 31 | 31 | 0 |
| III | 34 | 34 | 6 |
| IV | 21 | 21 | 0 |
| V | 20 | 20 | 0 |
| VI | 25 | 25 | 0 |
| VII | 28 | 28 | 0 |
| VIII | 38 | 38 | 0 |
| IX | 32 | 32 | 0 |
| X | 38 | 38 | 0 |
| XI | 59 | 59 | 0 |
| XII | 17 | 17 | 0 |
| XIII | 48 | 48 | 0 |
| XIV | 46 | 46 | 0 |
| XV | 47 | 47 | 0 |
| XVI | 40 | 40 | 0 |
| XVII | 37 | 37 | 1 |
| XVIII | 44 | 44 | 1 |
| Total | 642 | 642 | 8 |

Research 10 counted 643. The difference is chapter V, which ends at item 20 (p. 320), not 21.

## Doubtful readings

No word had to be marked illegible. Four items have `doubtful: true`: I.3 (worn number), IV.5 (the number lacks its period), V.4 (worn hyphen in "object-lesson"; the other copy has it), V.16 (worn J in "Jews").

Printed oddities, kept in the text:

- XVI.21 "825" for 325 (both copies print it; our 227.1 has 325).
- II.30 "God Has given"; XIV.46 and XV.47 "shown" where the sense wants "shone"; XVI.32 "pretence"; VI.16 "bestowed upon them. For what purpose?"; XVII.9 "physicians." with a period; XIV.1 "verses 3–13?" with an en dash.
- Italics: "*always*" (I.27) and "*Daniel?*" (VI.10).

Printed oddities of numbering, set right without comment in the files: "19-" (I.19), "37," (I.37), "18-" (IV.18), "21-" (VIII.21); XIV.1 numbered with the letter I. In IX.1 "What was Elam formerly?" begins a new line without a number.

## Items without a refcode

These 8 ask about paragraphs 1908 has and our copy lacks:

- III.23 to III.28: the passage on Zedekiah and Jeremiah, 1908 pp. 52-53; its place is between SDP 46.2 and 46.3.
- XVII.32: "God's plans are never defeated", 1908 p. 281; between SDP 246.1 and 247.1.
- XVIII.17: "As each sun is encircled by the worlds of its system", 1908 p. 292; between SDP 255.2 and 256.1.

Three more items have a refcode, but one of their questions asks about sentences only 1908 has: IV.2, VIII.15 and IX.30 (see below and their notes).

## Mappings inferred

- Our copy joins two printed paragraphs in one row in 36 places, most of them where margin notes and a page break fall between. The second item then shares the refcode of the item before it: II.29 (37.2), III.15 (43.2), VI.6 (69.3), VII.6 (79.1), VIII.7 (90.1), VIII.21 (95.3), VIII.28 (98.2), VIII.31 (99.2), VIII.35 (101.1), VIII.38 (102.2), IX.8 (107.2), IX.13 (108.4), IX.17 (110.1), IX.18 (110.1), X.6 (119.2), X.11 (121.3), X.34 (131.2), XI.8 (135.4), XI.22 (140.1), XI.42 (146.1), XII.8 (156.3), XIII.22 (168.3), XIII.44 (176.3), XIV.8 (181.2), XIV.25 (188.2), XIV.30 (190.2), XIV.36 (193.1), XV.46 (216.2), XVI.25 (228.2), XVI.31 (230.2), XVI.40 (234.1), XVII.22 (243.1), XVII.30 (245.3), XVIII.7 (252.2), XVIII.13 (254.2), XVIII.16 (255.2). Three items share 110.1 (IX.16, 17, 18).
- III.7 asks about SDP 40.5 and 40.6 together. X.31 asks about 130.1 and also 130.2. X.30 asks about the end of 129.1.
- VIII.29, "Give the words of the Psalmist": mapped by its place to SDP 99.1, though that quotation is from Job 37. Least sure of all.
- SDP 133.3 ("Let us watch and be ready") has no item.
- Research 10 suggested SDP 136.1 for XI.8; the words it asks about are at the end of 135.4.
- The other items follow paragraph order. The order was confirmed by content at the start, the end and around each slip of every chapter, and a word-overlap check was run on all the rest; they were not each argued one by one.
- All links from the Outline Study to SDP are inferred: by subject, or by a shared Bible text.

## Other differences of the 1908 printing from our copy

Body text 1908 adds. Found by a word match of the scan's text layer against our copy; the quotations are not proofread, and a short addition could have been missed:

- pp. 52-53: Zedekiah and Jeremiah (above).
- p. 58: Nebuchadnezzar given Egypt as wages for the war on Tyre, in the paragraph of SDP 50.2.
- p. 108: the ten kingdoms named (Huns, Ostrogoths, Visigoths, Franks, Vandals, Heruli, Burgundians, Suevi, Anglo-Saxons, Lombards), in the paragraph of SDP 93.2.
- pp. 132-133: Gabriel "only an angel", not to be thought "a part of the great Trinity of heaven", in the paragraph of SDP 115.3; and a poem, "Why should we tremble to convey The Christian to the tomb?"
- p. 147: a diagram of the 2300 days with a paragraph of explanation.
- p. 281 and p. 292 (above).

Back matter:

| | 1908 | Our copy |
|---|---|---|
| Outline Study | pp. 303-311 | none |
| Questions for Study | pp. 312-350 | none |
| Index of Marginal References | pp. 351-359, last page of the scan | tables on SDP 267-275, with other page numbers |
| General index by subject | none, and none in its contents | tables on SDP 277-295 |

No chapter is added: both have an author's preface, an introduction and 18 chapters. The title of chapter I differs: ours "Daniel and His Followers Tested", 1908 "Daniel and His Fellows Tested". The 1908 contents list 18 full-page illustrations, among them The Two Tables (p. 26), The Image (39), The Two Laws (112), Diagram of the 2,300 Days (147), The Three Temples (156), The Fourth Commandment (170), Modern Inventions (298) and Sanctuary Diagram (307). Our copy carries text only.

TM 526.2 says the book was "published in 1901" and is "a volume of 340 pages". Neither copy seen here has that count: ours ends at p. 295 and the 1908 scan at p. 359. What the 340 counts is not settled.
