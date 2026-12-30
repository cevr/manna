# Underlay lines still off the page

The lines the compile is known to lay off the printed SDA Hymnal (1985), each
read against its page: the losses of the latest change to `src/align.ts`,
and the lines read wrong before and after it. The pinned open cases are in
`src/underlay-fixture.ts` (`LAW`, `LOST`, `MISREAD`, `MISPINNED`); this file keeps
the rest, with the page's reading and the cause, so the next fix starts from
it. Pages are the SDAHImages engravings at commit 24de4e75 unless named.

A reading names each syllable's note as the page prints it: `F-G` two notes
beamed or slurred under one syllable, `F~G` a printed slur, `F.` a dotted
note.

## The page's counts (`data/fixes/page-counts.json`)

Some words are sung both ways: heaven, every, power, our, Israel, glorious,
offering, blessed and the like. Nothing in the text or the other stanzas
tells which way a given line sings them. The page's hyphens do, so a record
in `data/fixes/page-counts.json` gives the count the engraving prints for one
word at one place. The compile lays that word in exactly that count. A record
whose place is not in the text, or whose count the word cannot be cut into,
fails the compile (`src/page-count.ts`).

The file holds 386 records in 196 hymns. Every candidate (a line one
syllable off stanza 1's same line or the tune's notes, holding a word sung
both ways: `scripts/cands.ts`) was read off its engraving, except three
places with no engraving: 120:3:2, 327 and 355:5:3. 282 has no engraving
either; it was read off the repo's photo (`data/photos/sdah-1985/282-1.jpg`),
and its records name that photo as their page. A record's page is an
engraving or photo `data/pages.json` lists for its hymn (`src/page-count.test.ts`).
Five hymns' engravings run to a second file (82, 214, 255, 446, 619); each of
their records was checked against the first file by eye. The places in 82,
214, 446 and 619 print there. 255.png ends at "But this I", so 255:2:6 (our,
twice, each on one note) is read off the photo of the book's second page,
`data/photos/sdah-1985/255-p2.jpg`, and names it.

| Who read (range) | Read | Kept | Held out | Hymns kept |
| ---------------- | ---- | ---- | -------- | ---------- |
| hc-page (pilot)  | 89   | 77   | 12       | 19         |
| pc-a (1-175)     | 91   | 85   | 6        | 52         |
| pc-b (176-350)   | 69   | 66   | 3        | 41         |
| pc-c (351-520)   | 95   | 91   | 4        | 45         |
| pc-d (521-695)   | 69   | 67   | 2        | 39         |
| All              | 413  | 386  | 27       | 196        |

hc-page-all drew 40 of the four readers' kept records (seed 20261221, ten a
range) and read each on its engraving again: all 40 are true.

The pilot's 77 records moved 55 lines in 18 hymns: 25 wrong to right, 29
wrong both ways, 1 right to wrong (376:3:3, since laid by its slurs). The readers' 309 move 307 more
lines in 151 hymns, every one read against its page, and compiled together
they move exactly the lines each range moved alone:

|                 | Pilot | Readers |
| --------------- | ----- | ------- |
| Wrong to right  | 25    | 184     |
| Wrong both ways | 29    | 121     |
| Right to wrong  | 1     | 2       |

No stanza or refrain falls a level. Of the readers' 184 lines now laid as
printed, 161 are pinned in `HELD`, with 122:3:1, which leaves `LAW`: its
words now start where the page's do, though Peace is still laid without its
A-G slur. Every pin was read note by note against its page: which syllable
takes which printed notes, slurs and beamed pairs included (the verifier 19,
hc-page-all the other 145). Three laid a syllable on a note the page gives
its neighbour, so they are wrong both ways and left unpinned:

- 66:4:3: page Smite D, death's C#, threat B, ening A, wave G, be A-B
  (slurred), fore A, you G. Head lays be on A, fore on B and you on A.
- 83:2:2: page can D-C, o B, py A. Head lays py on two notes.
- 535:3:3: page Ev Eb-F (slurred), ery Eb, day C, and C, hour C-Db
  (slurred), sup C, ply C-Bb (slurred), ing F. Head lays ply on C, Bb and F,
  and ing on the tied G that line 4's All holds.

The other 23 are read right and left unpinned:

- 13 differ from main only in a word's pieces, with every word starting on
  the same note: 89:3:2, 227:2:1, 244:3:3, 397:4:3, 442:3:4, 445:1:6,
  473:3:2, 483:2:3, 502:4:4, 537:1:2, 564:2:5, 592:3:5, 621:1:2.
- 10 sing the right notes, but the splitter cuts the word away from the
  page's hyphen, and a pin would hold the wrong cut: 217:2:3 (suf-fering for
  suffer-ing), 252:4:1 (fi-lial for fil-ial), 257:2:4 (glo-rious for
  glor-ious), 359:3:4 (Of-fering for Offer-ing), 409:1:3 (me-mory for
  mem-ory), 415:2:2 (ga-thering), 423:3:1 and 423:3:3 (hov-ering,
  cov-ering), 494:2:2 (Whe-reon for Where-on), 629:4:1 (je-wels for
  jew-els).

- Read, true, and held out of the data, because each would break the bar:
  - A tie or slur the aligner does not see, so the note the record frees or
    takes lands on a neighbour: 17:5:5 heavenly in two (light takes three
    notes); 76:2:2 flickering in two (Thee's D-C tie; HELD 76:2:3 would go
    red); 607:1:2 power in one (peo's C-Bb slur: 607:1:1 goes wrong and the key
    fixture falls 75 to 74); 653:2:5 power in one (Thee's slur and me's tie
    in stanza 1: 653:2:6 goes wrong). The page's slurs, below, now give the
    count of 149:4:4, 182:2:4, 342:3:3 and 422:4:2 with the notes beside it.
  - A missing or misplaced note in the tune file: 57:3:2 every in two
    (stanza 3 line 1 is laid without its fermata note: 57:3:3 goes wrong);
    449:2:2 flowers in one (the tune's eighths fall a place late: 449:2:1
    goes wrong); 189 stanzas 2 and 3 and the refrain (pilot: higher, heaven,
    every, blessed; the tune gives those parts fewer notes than the page
    sings); 102 stanza 2 (pilot: our, slumbereth, Israel; 102:2:1 goes
    wrong).
  - A level fall: 91:2:2 glorious in two (stanza 2 falls from syllables to
    lines); 391:4:3 hallowed in two (stanza 4 falls likewise).
  - 51 (pilot): Heaven in one (1:2, refrain 2-3) and deepening in two
    (3:1). The refrain's records move stanzas 2-4 right to wrong.
- Words the splitter cannot cut as the page prints, so the compile refuses
  the true record: hour in two at 219:3:7 (the page prints ho-ur) and rhythm
  in two at 353:3:3 (rhy-thm).
- 183 stanza 2 sings an echo, "(earth or heaven)", that the text lacks, so
  183:2:2 is wrong both ways at any count.
- 441:1:5 sings "man-y'a", many and a on one note; a record counts one word
  and cannot join two.
- A guitar clash a right laying exposes: 182:3:1, laid as printed once
  every is sung in two, puts ery on the half-beat F where the guitar's C
  sounds against the full G7/D. The kept clashes in guitar-fit read 164, 278, 229 and 106 across its four
  ranges (main 164, 277, 235, 108), so 176-350 rises by this one (ceiling
  280). It is the chord
  placement's to answer, not the underlay's.
- Wrong both ways after the records, most often for the loss's reason: a
  record frees or takes a note, and the aligner lays the difference as a
  melisma where the page has a slur elsewhere or none. The readers'
  `readings.md` name each line's cause (run hymnchords, pc-a to pc-d).

## The page's slurs (`data/fixes/page-slurs.json`)

The MIDI files mark no slurs, so where one line runs into the next with no
rest, nothing says whether the note between is the held end of the first
line or the start of the second. The page says so: a slur, a beam or a run of
hyphens holds a syllable over its notes. A record gives one syllable's
printed notes at one place, and the compile lays it on exactly those, with no
further hold and no share. It is refused when its place is not in the text,
when the tune does not play its notes in a row, or when no laying keeps every
record (`src/page-slur.ts`). With no records the compile's output is byte for
byte what it was.

The file holds 2,166 records in 98 hymns: 2,156 in 97, in three sets, and ten
that the page's tune, below, made possible. The first is 229
records in 26 hymns: each stanza that had a line in `LAW` or `LOST`. The
second is 364 more in 20 of those hymns, for the lines no pin had listed. The
third is 1,563 in 71 hymns that had a line in the readers' list of lines wrong
both ways. Every line of the 97 hymns was read against its page, 2,408 singings
of a stanza or refrain line. A stanza with a line off its page has every held
syllable of the stanza recorded. Some records are of one note, where the page
sings a word in fewer or more syllables than the aligner chose, or where a note
of the tune that the page lacks would push the next word off its own. The
moved lines, a refrain line counted once in each set:

|                 | First | Second | Third |
| --------------- | ----- | ------ | ----- |
| Wrong to right  | 134   | 155    | 685   |
| Wrong both ways | 2     | 11     | 6     |
| Right to wrong  | 0     | 0      | 0     |

No stanza or refrain changes level. `HELD` pins each line now right, but for 51
whose words already started on the right notes and only gained the held one (6,
5 and 40), and 150's refrain line 5, which was wrong only in its later
singings, where a pin does not read. The splitter cuts some of their words away from the page's hyphen
(re-verence for rev-erence in 480, pro-mised for prom-ised in 620, cau-ses for
caus-es in 158); the pins hold ticks, not cuts. Five also hold how
many syllables the page sings a word in, where the compile without the records
started every word right but cut one too often: 281:1:6 and 281:1:8 given,
408:3:3 undiminished, 536:1:3 radiance, 536:2:1 undreamed.

What stays:

- 330:3:2 and 376:5:2 (`LAW`): laid as printed the stanza holds more notes to a
  syllable than the line level allows (330 stanza 3: 46 notes over 35, against
  1.3), and falls to chords by the line. Their records are held out.
- 150:4:2 (`LAW`): the page sings Geth-sem-a-ne on G, Bb, C, Bb. The splitter
  cuts the word in three, so a count of four is refused. Every word starts on
  its note; the second piece starts one late.
- 210 stanza 1 lines 5, 8 and 9 (`LAW`): the page sings wheels C-D and roll
  B-A in line 5, and you C-D in line 9. With both lines recorded, stanza 1's
  accents no longer confirm the file's bars (`Placement.confirms`), so the
  guitar takes its folded chords, and one comes a beat after the full harmony
  in line 5 of stanzas 1 and 3 and in line 2 of stanza 2. Those four records
  are held out until the guitar's rule is changed. Line 9 alone still moves: its
  C-D is one note later than on the page.
- 172: the tune's stanzas start about a line late, and stanza 4 and the opening
  Alleluia are text only.
- 41 and 116 (`HELD`, every line): the file plays the printed tune note for
  note. 41's True and Our (stanzas 1 and 3, line 4) and each held syllable of 116
  are recorded, and both hymns lie on the page's notes
  (`data/fixes/page-notes.json`).

## The page's tune (`data/fixes/tunes.json`)

At nine places in six hymns the notes the reader takes for the tune are not the
melody the page prints, and three hymns end on an Amen the words do not sing. A
place's record names the stanzas it corrects (every one when
none is named), the notes the reader gives there, the notes the page prints
there, and the page. The compile lays the words on the page's notes, after the
file's own notes have split the verses. It refuses a record when the reader's
notes are not the ones named, the page is not the hymn's, or two records meet
(`src/tune.ts`). The harmony stays as the file plays it but where a record
names its voices (below), and the recordings, which are rendered from the file,
stay so throughout. An Amen's record names the last
notes the reader gives after the last stanza, and the stanza ends where they
start, so its last word keeps its own note and chord. It is refused when those
are not the reader's last notes, or for its page or a meeting record as above.
It is refused too when the words sing the Amen, and when it does not start
where the tune ends: up to there the last stanza has the keys of every stanza
before it, and a one-stanza hymn's Amen is the one the reader finds.

- 191 stanza 4: the page ends on praise, a half note, and prints no Amen. The
  file plays one, Db then Ab, which praise held as two more chords.
- 694 and 695: their page (hymnary.org's scan, p672.jpg) ends on Ghost and
  prints no Amen. The file plays one after each, which Ghost held as two more
  chords. 694's engraving (694.png), a later print, adds an "A - men.".
- 255 line 2 of each stanza: love is one G held for three quarters. The file
  cuts it short, so the lower voice's E was taken for the tune.
- 255 line 6 of each stanza: on-ly is G-E. The file holds the G over the E.
  With both notes there, line 7's slur (la-bored G-E) is recorded in each
  stanza.
- 189 refrain line 2: "(to me;)" is sung on D-Eb under me's held F, so the
  record gives the sung line, F-D-Eb.
- 311 line 4 of each stanza: the last -sus is one D. The file strikes it again
  for the lower voices' echo. Stanza 4 line 1 sings heav-en on two notes, which
  one page slur records.
- 174 line 4 of each stanza: its first word (How, And, Now, And) is one quarter
  C#. The file plays B-C# in eighths.
- 424 line 5 of each stanza: men-tion is a dotted D and an eighth D. The file
  plays one D. The C-B-C of glo-ry is recorded in each stanza.
- 73 line 1 of each stanza: Lord is one B. Line 2 of stanzas 1 to 3: morn is one
  D. Stanza 4 sings "praise Thy" over it, a quarter each, as the file plays.
  Line 3 of each stanza: ho-ly is A-A, not A-A-A.

Read and right: 351 line 8, Lord. The page holds one A, a whole note tied to a
dotted half. The F#-E under its fourth beat has stems of its own and fills that
beat again, so it is the lower voice.

### The page's voices under the tune

At eight places in four hymns the file's voices are not the page's, in every
stanza, and the chord they made was not the page's. Each record names the notes
the file plays (`plays`) and the notes the page prints for them; the chord is
named from the page's by the same rules as any other
(`src/page-notes.test.ts`).

- 174 line 4 (174.png, bars 12 to 15), four beats: How is A (C#-E over one A;
  the file has B then C# over E-G#-E), come E7/D (B-E over D-G#; the file has
  F#-B over D-F#-G#), the second note of to E/B, and -ful E (the page's alto is
  E in both; the file's is D).
- 191 lines 4 and 8, beat 2 (191.png, bars 7 and 15, the same music): B flat
  minor (Db-F over Bb-Bb). The file repeats beat 1's Db and Ab in the bass and
  tenor.
- 116 line 1, the last word (p113.jpg): E flat (Eb over G-Eb). The file plays
  Ab-F under it, F minor 7. The guitar carries it into line 2, which opens on E
  flat too.
- 72, the Amen's last beat, stanza 3 alone (p069.jpg): G minor. The page's alto
  holds its B flat to the end, tied. The file lets it go as the bass falls to G,
  which left a bare fifth, named G.

## Losses of the cut at sounded vowel pairs

A word counted in more syllables than its plain vowel groups (be-yond,
roy-al, joy-ous, Is-ra-el, sci-ence, Mes-si-ah, re-ly-ing, un-dy-ing) is now
cut at the vowel pair the page prints apart (`splitGroups` in
`src/syllables.ts`). Before, it printed whole or in one piece fewer than it
was counted, so the line had a syllable too few and a neighbour held its note.
A -cy the dictionary lacks now takes its -ce's counts plus one: radiancy is
[4, 3] from radiance, where the syllable package gave 4 alone, and both pages
that print it sing it in three (233 stanza 3 prints Ra-dian-cy, 429 stanza 1
ra-di-ancy). The two change 97 lines in 59 hymns, counting a line moved when
any syllable's beat moves (92 counting text and notes alone). Its implementor read 68 of them, or lines in
their stanzas, against the page:

- 45 were drawn from the moved lines, one per hymn (seed 20261225).
- 3 were read beside the draw in round 1.
- 20 were found in round 2: every word cut into fewer pieces than on main,
  and every moved line with no changed word. 229 is readable: its MIDI is
  the printed tune, so 229:1:5 from the draw is read too.

|                                       | Drawn (45) | All read (68) |
| ------------------------------------- | ---------- | ------------- |
| Wrong to right                        | 27         | 37            |
| Same notes, page's hyphen now printed | 7          | 7             |
| Wrong both ways                       | 10         | 18            |
| Right to wrong                        | 1          | 6             |

Two of the wrong-both-ways lines (102:2:4, 168:2:7) are cut losses: main
printed the word as the page does and head does not. 21 lines are pinned in
`HELD`: 18 now laid as printed, and 429:1:4-6 laid again as on main. The
other moved lines were not read.

No part falls a level. Five parts rise from chords per line to chords on
syllables: 115 stanza 1 and its refrain (115 has three stanzas), 189 stanza
3, 194 stanza 3 and 233 stanza 3.

- 189 stanza 3 lines 1-2 (`LOST` then, `HELD` since the page's tune): page Ev F., ery F, need G, His F, hand
  D, sup F, ply G, ing Bb; Ev A., ery G, good F, in G, Him A, I C, see Bb.
  With re-ly-ing in line 3 now cut in three, the compile sings Every in one,
  twice, and lays both lines a note early. The notes it gives stanza 3 end on
  to's C, without me's Bb (line 4), so the right count leaves the stanza a
  note short. Cause: the refrain's echo, hidden under me's held F.
- 70 stanza 3 lines 1-2 (line 2 in `LOST`; line 1's words fall on the page's
  ticks, so only Israel's extra piece differs, which a pin cannot hold): page Is Ab, rael G; Sent C, of C, the C,
  Fa C.-Bb, ther Bb, as main. Head sings Is-ra-el in three, el on line 2's
  first C, so line 2 falls a note late. Cause: a word counted long of the
  page. Israel is [3, 2] and sung both ways (in three on 67, 170 and 682), and
  nothing in the text tells which.
- Cut losses: main printed these as the page does, head does not.
  - 102:2:4: head sings Is-ra-el in three, where the page has Is-rael on
    C-Bb-A and F. The cause is Israel sung both ways, as at 70:3:1.
  - 168:2:7: head sings un-hur-ry-ing in four; the page sings un-hur-rying in
    three. unhurrying has no dictionary entry, and the syllable package counts
    it 4. The count is wrong there; main's cut matched the page only because
    it could not open "yi".
- 429 stanza 1: the verifier found lines 4-7 wrong at the first head
  (0ae29c8e0), with op-pressed printed whole on one quarter. radiancy in line
  7 was counted 4 where the page sings 3, so the stanza had one syllable more
  than its notes. Main paid for it by printing beyond whole in line 8. Once
  be-yond took two notes, the cheapest share was "press" in oppressed. A word
  with a held -ed may share any piece after its first, because its count
  without syncope (2) is short of its pieces (3). With radiancy counted [4, 3],
  lines 4-6 are laid as on main and lines 7-8 as printed; all four of lines
  4-7 are pinned in `HELD`. Still open: a held -ed word lets its stem share,
  so one word's cut can still pay for another's.
- Wrong both ways, as each was read:
  - 189:2:3 (`HELD` since the page's tune): page Mer F., cy F, high G, er F, than D, the F, heav G, en Bb;
    the line's notes start late on both, and head sings higher and heaven in
    one.
  - 211:2:6: listed below.
  - 229 stanza 1 lines 1-5: the page sings pow'r on one A ("All
    hail the power of Jesus' name"; the other stanzas' line 1 has 8
    syllables). Both lay power in two, and every line after starts a note off.
    At head this keeps one guitar clash that main did not: guitar-fit's
    176-350 range has 279 where main has 278. The clash is 229 S1 L5 "the" on
    F at tick 6960, half a beat. In that bar the voices are soprano G-F
    eighths over alto E-D, tenor C and bass C, so the guitar's C is right and
    the F is a passing eighth: on the page it is the second note of di's G-F.
    The clash comes from that line's wrong laying. Main hid the F inside
    royal's four-note melisma.
  - 231:1:5: roy-al splen-dor with al C, splen B; the page has al C-B,
    splen C.
  - 273:4:3: yond G-F, the E; the page has yond G, the F-E.
  - 451:2:3: joy A, ous F-D-C; the page has joy A-F, ous D-C.
  - 606:1:6: head sings Of-fer-ing in three (Of F, fer F-G-Ab, ing Bb); the
    page prints Of-fering in two (Of F, fering F-G-Ab, each Bb, the Bb, bloom
    Ab, or Bb-Ab-Bb, blight C). Main was off too, Of on G.
  - 612:1:5: the held over E-A; the page has the E, roy A, al E.
- Words sung both ways, left as they were: every, heaven, power (229:1:1
  sings pow'r in one), glorious, heavenly, given, offering, Israel, blessed
  (429:2:8), our and hour. Grouped by word, the lines that count one syllable
  more or fewer than stanza 1's same line are mostly every (41), heaven (37),
  power (28), glorious and heavenly (16 each). A rule that took the line
  count for these words from the other stanzas whose words are certain lost
  HELD 76:2:3 and 446:1:4: under it, flick-er-ing is sung in two where the
  other stanzas hold a melisma on that note. So the other stanzas' line count
  does not tell the two ways apart, and the page's hyphens are not in the
  source text.

## Losses of the held "-ed" price

Pricing an unmarked "-ed" sung on its own note as the hold of that note,
without the repeat price (`sustain` in `src/align.ts`), moves 234 lines in
103 hymns. Its implementor read 71 against the page: 60 drawn from the moved
lines (seed 20261222, one per hymn) and 11 beside them or laid differently by
the two versions of the price. Of those, 38 are now laid as printed that were
not (15 of them pinned in `HELD`), 30 are wrong both ways (below), 1 is right
both ways and 2 are lost. The verifier drew and read 17 other moved lines: 9
now laid as printed, 7 wrong both ways and 1 lost (440:2:6). Those 88 lines
are all that were read; the other moved lines are unread.

- 194 stanza 3 drops from chords on syllables to chords per line: one
  syllable now shares its note inside its word, so the stanza's notes per
  syllable pass the line level's bound (78 over 59, against 1.3). Its line 7
  is laid as the page prints it. (The cut at sounded vowel pairs raises the
  stanza again and loses line 7: below.)

208 stanza 3 rises the other way, from words alone to chords per line: one
fewer syllable shares a note across words.

## Pins the page contradicts

- 541 stanza 3 line 4 (`MISREAD`, was `HELD`): the engraving sings wres E,
  tlers F#, with G, the B-A, trou G (hc-exact, `541` bar 7); the compile lays
  with B, the A, and the case had pinned that.
- 446 stanza 1 line 4 (`MISPINNED`, was `HELD`): the engraving (bars 6-8) sings And
  G, the A, old A, roll D-E beamed, ing F#, skies G. The case had And on A, the
  A, old D, roll E.
- 174 line 4 of each stanza (`MISPINNED`, was `LAW`): the engraving (bar 12)
  prints one quarter C# over the first word, on the bar's third beat. The case
  had the word on the file's C#, an eighth later. `HELD` has it on the beat, on
  one note.
- 537 stanza 4 line 2 (`MISPINNED`, was `HELD`): the hymnary scan (page 526, bars
  2-4) sings When A, by G., Thy E, grace E, the D-C beamed, vic E, tory's E, won
  D. The case had When G, by E, Thy E, grace D, the C. `HELD` has the page's
  laying of both.

## Wrong before and after

Causes: (a) a word counted short of the page; (b) a slur tail or a line's last note given to the next or the line before; (c) a MIDI note missing; (d) a melisma laid on another syllable of the line (two holds priced alike).

- 32 stanza 2 line 4 (b): L3 moved D, us G, to A., a C, more B, pro A, found B(half tied); L4 Al on C-B-C-B eighths, le A, lu B~C, ia D. Main: found C-B, Al A (whole line one note late); head: Al C-B, le A, lu B-C, ia D (L4 closer, Al short two eighths), L3 still off
- 98 stanza 2 line 6 (d): giv Ab-G, en G, To Bb, all G, crea G-F, tures F, un C, der Ab; both lay L5 a name hath giv-en a note late (a on F, name C) and so L6 off
- 129 stanza 2 line 3 (d): All D, a E, mazed C#, they D, stood B, and A, gazed A, And F#; both hold All over D-E-C# (main mazed B-A, they A-F#; head mazed B-A-A-F#, the -ed on the re-struck A)
- 144 stanza 3 line 7 (a): heaven sung as one note (G), a G, dored A, Is G-A eighths, might B, y B, now A-G; both split heaven over G G and so lay the rest a note late (main dored G-A, head dored G, Is A: L8 from might right at head)
- 153 stanza 2 line 1 (d): with A, Thy F#, blood F#~E slur, O E, pened F#, wide G, the B, gate A, to G, God G~F#; main held with A-F#, Thy F#, blood E; head blood F# and O on blood's E, pened E-F#, from wide right
- 198 stanza 3 line 1 (d): Long G, my G., im A, pris B., oned D, spir C~E, it F#~A, lay G; main right to pris, then oned D-C-E, spir F#, it A; head my G-A, im B, pris D, oned C-E
- 198 stanza 3 line 2 (d): Fast D, bound C~A~F#~D slur, in G, sin G~A slur...; main bound C, in A-F#-D; head bound C-A-F#, in D (line 1 already off: page pris B., oned D, spir C~E, it F#~A)
- 211 stanza 2 line 6 (d): Shall A, the F#, true B, Mes A-G eighths, si F#, ah E, see D (Mes-si-ah in three); both hold the over F#-B (head, Messiah now cut in three: true A, Mes G, si F#, ah E; main true A-G, Mes F#, siah E); L5 Deeply wailing: head right, main a note late
- 255 stanza 4 line 2 (c): bid G-F-E slur, ding A, ev G, ery E, storm C, is E, stilled D whole, Or B; both lay bid G, ding E (the MIDI melody lacks the F); main is E-D-stilled one off, head stilled E and Or on the whole D, so L3 runs a note late (L3 also wrong on main: la D~C, tion A)
- 259 stanza 2 line 2 (d): In D, the D, name G., of G, Christ C~B, to A~G, sup A; main a note late (In on name's G); head of G-C-B, Christ A, to G (L1 breth-ren used to gath-er: head right, main held used G-E)
- 276 stanza 3 line 3 (d): Here A, we A, drink of A-G eighths, joy F, un G, mea A held over Bb, sured G; main sured on Bb (Life G), head un G-A, mea Bb; L4 Life A., re G, deemed F-G, from A: head right, main a note early
- 304 stanza 2 line 3 (d): How B, sweet A, would G, be G~F# slur, their G, chil A~E, dren's F#, fate G; main How B-A, head be G, their F#-G
- 416 refrain line 4 (b): Or F (after the fermata F of ing), with Eb, our D, sins Eb~F slur, all Gb, washed F half, a Eb, way Db; both lay Or on the fermata F and with F-Eb; main sins Eb, all F, washed Gb-F; head from sins on as the page
- 429 stanza 2 line 8 (a): (bars 14-16) bless C half, ed D, Are E, decked E, in E, glo D., rious C, sheen C; the text counts blessed as one syllable (word counted short of the page); main Are D, decked E-E, rest right; head Are D, decked E, in E, glo E, ri D, ous C (glorious opened to three)
- 447 stanza 1 line 2 (d): Have C, the C-Bb eighths, scat A, tered A, flock G-F eighths, been G-A eighths, torn F; main Have F (y's note), the C, scat C, tered Bb-A; head Have C, the C, scat Bb, tered A-A, flock G-F-G, been A
- 447 stanza 4 line 3 (d): The A, re A-G eighths, deemed F, in F, an G, thems G, blend A-G eighths, ing F; main re A, deemed G-F, rest right; head re A-G, deemed F-F, in G, an G, thems A, blend G
- 583 stanza 3 line 1 (d): Him C~B slur, who A, called A, you G half, (line 2) Out A half, of E, dark F.~G slur, ness A, in G~F, to E, light D; main called A-G, you A (Out's note); head Him C, who B, called A-A, you G, then dark F, ness G-A
- 617 stanza 3 line 4 (b): (bars 6-9) bless C, ed A, Je B, sus G, Once D., his D, dead D-B, ly C-A, weap G, ons F#, hurled G half, Com G; both spread line 3 over Once and his (bless C-A-B, Je D., sus D); main weap G, ons F#, hurled G-G (takes Com's G); head weap G-F#, ons G, hurled G (Com's)
- 621 stanza 2 line 8 (d): (bars 15-16) ban B-D eighths, ner C#-B eighths, is A, un G#, furled A half; main ner C#, is B, un A, furled G#-A; head ban B-D-C#, ner B, then is, un, furled as the page
- 628 refrain line 2 (b): (bars 12-14) And A, has G, raised F, up F-F..., main And Bb (tree's tail), has A-G; head And A-G, has F (a note early after the slurred pair)
