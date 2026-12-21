# Underlay lines still off the page

The lines the compile is known to lay off the printed SDA Hymnal (1985), each
read against its page: the losses of the latest change to `src/align.ts`,
and the lines read wrong before and after it. The pinned open cases are in
`src/underlay-fixture.ts` (`LAW`, `LOST`, `MISREAD`); this file keeps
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
wrong both ways, 1 right to wrong (376:3:3). The readers' 309 move 307 more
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

- Lost, and kept by the orchestrator's ruling because each record gains two
  lines against one loss (`LOST`):
  - 122:3:2. Hail takes Peace's slurred G, the last note of line 1, once
    heaven-born is laid in two, and Sun's dotted C goes to "of". Cause: a
    slur the aligner does not see. Hymn 122's records gain 122:2:1 and LAW
    122:3:1.
  - 497:4:5. The record 497:4:3 power in one (the page's pow'r on a C-Db
    pair) frees a note, and the aligner gives it to "seek", which takes
    three notes and shifts from, a and far. Cause: a freed note laid as a
    melisma where the page has none. The record gains 497:4:3 and 497:4:4.
  - 376:3:3 (pilot). With blessed sung in one in line 4, the stanza's freed
    note goes to For in line 2 as a three-note melisma, and lines 2-3 fall
    a note early.
- Read, true, and held out of the data, because each would break the bar:
  - A tie or slur the aligner does not see, so the note the record frees or
    takes lands on a neighbour: 17:5:5 heavenly in two (light takes three
    notes); 76:2:2 flickering in two (Thee's D-C tie; HELD 76:2:3 would go
    red); 149:4:4 heaven and our in one (heaven's A-G pair; 149:4:3 goes
    wrong); 182:2:4 every in two (182:2:1 goes wrong: the page sings ev and
    ery under slurs); 342:3:3 difference in two (dif's slur's second note
    slides into 342:3:4); 422:4:2 every in two (songs takes the freed note);
    607:1:2 power in one (peo's C-Bb slur: 607:1:1 goes wrong and the key
    fixture falls 75 to 74); 653:2:5 power in one (Thee's slur and me's tie
    in stanza 1: 653:2:6 goes wrong).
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

- 189 stanza 3 lines 1-2 (`LOST`): page Ev F., ery F, need G, His F, hand
  D, sup F, ply G, ing Bb; Ev A., ery G, good F, in G, Him A, I C, see Bb.
  With re-ly-ing in line 3 now cut in three, the compile sings Every in one,
  twice, and lays both lines a note early. The notes it gives stanza 3 end on
  to's C, without me's Bb (line 4), so the right count leaves the stanza a
  note short. Cause: a MIDI note missing.
- 194 stanza 3 line 7 (`LOST`): page By C, His A-Bb, time C, less D, pres
  Bb, ence G-A, prov Bb, ing C. Line 5's be-yond is now cut in two, so line 5
  is laid as printed. But line 6 holds Hu over the five-note run A-G-F-G-A
  (the page has Hu A-G, man F-G, life A), and lines 7 and 8 fall a note late.
  Cause: a melisma laid on another syllable.
- 70 stanza 3 lines 1-2 (line 2 in `LOST`; line 1's words fall on the page's
  ticks, so only Israel's extra piece differs, which a pin cannot hold): page Is Ab, rael G; Sent C, of C, the C,
  Fa C.-Bb, ther Bb, as main. Head sings Is-ra-el in three, el on line 2's
  first C, so line 2 falls a note late. Cause: a word counted long of the
  page. Israel is [3, 2] and sung both ways (in three on 67, 170 and 682), and
  nothing in the text tells which.
- 137 stanza 3 line 3 (`LOST`): page rais D-C, ing B, as main. Head sings
  rais D, ing C-B. With De-i-ty in line 2 now cut in three, as the page
  prints it, the stanza has one free note fewer. Its notes run on into the
  refrain's first F#, so line 4 (page Wor A, ship B, Him A, God G, on F#, high
  E) is wrong both ways. Cause: a line's last note given to the next.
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
  - 149:1:1: Da F-E-F where the page has Da F-E and vid's F-G.
  - 189:2:3: page Mer F., cy F, high G, er F, than D, the F, heav G, en Bb;
    the line's notes start late on both, and head sings higher and heaven in
    one.
  - 194:3:6 and 194:3:8: Hu over A-G-F-G-A (6), Peo A-G, ple F-G (8); the
    page has Hu A-G, man F-G and Peo A-G, ple F-G.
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

- 412 stanza 4 line 2 (`LOST`): page Jus F, ti F, fied E, by F., His Db.,
  life Eb, pure Eb, and D, clean Eb. With line 1's "reconciled" now laid as
  printed, the slur tail F of line 1's "sin" goes to line 2, and every
  syllable of it starts a note late. Cause: a slur tail given to the next
  line.
- 392 stanza 4 line 2 (`LOST`): page And C, sin G~E, and C, death E half,
  de D, stroyed C half. The compile now lays sin G, and E-C: holding sin's
  slur and holding "and" cost alike, and the tie breaks the other way once
  line 1 ("renewed") is laid as printed. Cause: a melisma laid on another
  syllable.
- 440 stanza 2 line 6 (`LOST`, found by the verifier, read by the
  implementor): page And F# (bar 15, beat 4, where stanza 1's "This" sits),
  nev D, er A, part G-F#, a E, gain D. The compile now lays And A-F#: with
  "loved" in line 5 holding A-B, not A-B-A, the A that ends line 5 goes to
  line 6. Cause: a line's last note given to the next line.
- 194 stanza 3 drops from chords on syllables to chords per line: one
  syllable now shares its note inside its word, so the stanza's notes per
  syllable pass the line level's bound (78 over 59, against 1.3). Its line 7
  is laid as the page prints it. (The cut at sounded vowel pairs raises the
  stanza again and loses line 7: below.)

208 stanza 3 rises the other way, from words alone to chords per line: one
fewer syllable shares a note across words.

## Held from the compile's output

- 541 stanza 3 line 4 (`MISREAD`, was `HELD`): the engraving sings wres E,
  tlers F#, with G, the B-A, trou G (hc-exact, `541` bar 7); the compile lays
  with B, the A, and the case had pinned that.

## Wrong before and after

Causes: (a) a word counted short of the page; (b) a slur tail or a line's last note given to the next or the line before; (c) a MIDI note missing; (d) a melisma laid on another syllable of the line (two holds priced alike).

- 32 stanza 2 line 4 (b): L3 moved D, us G, to A., a C, more B, pro A, found B(half tied); L4 Al on C-B-C-B eighths, le A, lu B~C, ia D. Main: found C-B, Al A (whole line one note late); head: Al C-B, le A, lu B-C, ia D (L4 closer, Al short two eighths), L3 still off
- 98 stanza 2 line 6 (d): giv Ab-G, en G, To Bb, all G, crea G-F, tures F, un C, der Ab; both lay L5 a name hath giv-en a note late (a on F, name C) and so L6 off
- 129 stanza 2 line 3 (d): All D, a E, mazed C#, they D, stood B, and A, gazed A, And F#; both hold All over D-E-C# (main mazed B-A, they A-F#; head mazed B-A-A-F#, the -ed on the re-struck A)
- 130 stanza 2 line 2 (d): peace F-G eighths, ful Ab, wings Ab-Bb, un C, furled Bb; main ful G, un Ab-Bb, furled C-Bb; head ful G-Ab, then wings, un, furled as printed
- 144 stanza 3 line 7 (a): heaven sung as one note (G), a G, dored A, Is G-A eighths, might B, y B, now A-G; both split heaven over G G and so lay the rest a note late (main dored G-A, head dored G, Is A: L8 from might right at head)
- 149 stanza 2 line 6 (d): Lived D, on D, earth C dotted, our A, Sav A-G, ior F-E, ho-ly F~F; main Lived D-C and the rest late; head right to our, then Sav A-G-F, ior E (L5 low-ly A A: head right, main wrong)
- 153 stanza 2 line 1 (d): with A, Thy F#, blood F#~E slur, O E, pened F#, wide G, the B, gate A, to G, God G~F#; main held with A-F#, Thy F#, blood E; head blood F# and O on blood's E, pened E-F#, from wide right
- 161 stanza 1 line 4 (b): None D, its D-C, lines Bb, of D, woe C, can Bb, trace Bb~A slur, then L5 None on D; head right but for trace's A, which both lay as L5's None (L3 an C, guished Bb, face A: head right, main wrong)
- 171 stanza 1 line 5 (d): An G-F eighths, gels G-Ab eighths, in G, bright G, rai F, ment Eb, Rolled Ab; main a note early from gels (Rolled Eb-Ab); head An G-F-G, gels Ab, then right from in (L6 right at head)
- 174 stanza 2 line 2 (d): hold C#~B slur, the A, Lord G#~A, of B, glo A~G#, ry F#, crowned E half; both lay hold C#, the B-A; from Lord the head is right, main ry G#, crowned F#-E
- 182 stanza 4 line 3 (d): Till D, in G, the A, end B, His D, love D~C, a B~A, dored G dotted half, Shall G; main right to His, then love D-C-B-A, a G, dored G-G; head two notes late from Till (L2 He on rules's G); L2 also wrong both (page world F~E, His D~C; main world F-E-D)
- 198 stanza 3 line 1 (d): Long G, my G., im A, pris B., oned D, spir C~E, it F#~A, lay G; main right to pris, then oned D-C-E, spir F#, it A; head my G-A, im B, pris D, oned C-E
- 198 stanza 3 line 2 (d): Fast D, bound C~A~F#~D slur, in G, sin G~A slur...; main bound C, in A-F#-D; head bound C-A-F#, in D (line 1 already off: page pris B., oned D, spir C~E, it F#~A)
- 211 stanza 2 line 6 (d): Shall A, the F#, true B, Mes A-G eighths, si F#, ah E, see D (Mes-si-ah in three); both hold the over F#-B (head, Messiah now cut in three: true A, Mes G, si F#, ah E; main true A-G, Mes F#, siah E); L5 Deeply wailing: head right, main a note late
- 255 stanza 4 line 2 (c): bid G-F-E slur, ding A, ev G, ery E, storm C, is E, stilled D whole, Or B; both lay bid G, ding E (the MIDI melody lacks the F); main is E-D-stilled one off, head stilled E and Or on the whole D, so L3 runs a note late (L3 also wrong on main: la D~C, tion A)
- 259 stanza 2 line 2 (d): In D, the D, name G., of G, Christ C~B, to A~G, sup A; main a note late (In on name's G); head of G-C-B, Christ A, to G (L1 breth-ren used to gath-er: head right, main held used G-E)
- 276 stanza 3 line 3 (d): Here A, we A, drink of A-G eighths, joy F, un G, mea A held over Bb, sured G; main sured on Bb (Life G), head un G-A, mea Bb; L4 Life A., re G, deemed F-G, from A: head right, main a note early
- 296 stanza 1 line 1 (d): wan C., dered C, far Ab., a Ab, way F~Ab slur, from F, God Eb; main held dered C-Ab; head way F, from Ab-F
- 304 stanza 2 line 3 (d): How B, sweet A, would G, be G~F# slur, their G, chil A~E, dren's F#, fate G; main How B-A, head be G, their F#-G
- 416 refrain line 4 (b): Or F (after the fermata F of ing), with Eb, our D, sins Eb~F slur, all Gb, washed F half, a Eb, way Db; both lay Or on the fermata F and with F-Eb; main sins Eb, all F, washed Gb-F; head from sins on as the page
- 429 stanza 2 line 8 (a): (bars 14-16) bless C half, ed D, Are E, decked E, in E, glo D., rious C, sheen C; the text counts blessed as one syllable (word counted short of the page); main Are D, decked E-E, rest right; head Are D, decked E, in E, glo E, ri D, ous C (glorious opened to three)
- 439 stanza 3 line 1 (d): I Db, asked Db, a Db, gain Db., earth C, sea Bb-Db eighths, and Db, sun F.; main sea Bb, and Db, sun Db; head asked Db-Db, a Db., gain C, earth Bb, sea Db, and Db, sun F
- 446 stanza 1 line 3 (d): The D, earth D, and G, seas G-F# eighths, are G, passed B, a G, way G-F#-G; main seas G, are F#, passed G-B; head seas G-F#-G, are B, passed G-G, a F#, way G (the line-end melisma on way laid earlier in the line)
- 447 stanza 1 line 2 (d): Have C, the C-Bb eighths, scat A, tered A, flock G-F eighths, been G-A eighths, torn F; main Have F (y's note), the C, scat C, tered Bb-A; head Have C, the C, scat Bb, tered A-A, flock G-F-G, been A
- 447 stanza 4 line 3 (d): The A, re A-G eighths, deemed F, in F, an G, thems G, blend A-G eighths, ing F; main re A, deemed G-F, rest right; head re A-G, deemed F-F, in G, an G, thems A, blend G
- 583 stanza 3 line 1 (d): Him C~B slur, who A, called A, you G half, (line 2) Out A half, of E, dark F.~G slur, ness A, in G~F, to E, light D; main called A-G, you A (Out's note); head Him C, who B, called A-A, you G, then dark F, ness G-A
- 617 stanza 3 line 4 (b): (bars 6-9) bless C, ed A, Je B, sus G, Once D., his D, dead D-B, ly C-A, weap G, ons F#, hurled G half, Com G; both spread line 3 over Once and his (bless C-A-B, Je D., sus D); main weap G, ons F#, hurled G-G (takes Com's G); head weap G-F#, ons G, hurled G (Com's)
- 621 stanza 2 line 8 (d): (bars 15-16) ban B-D eighths, ner C#-B eighths, is A, un G#, furled A half; main ner C#, is B, un A, furled G#-A; head ban B-D-C#, ner B, then is, un, furled as the page
- 628 refrain line 2 (b): (bars 12-14) And A, has G, raised F, up F-F..., main And Bb (tree's tail), has A-G; head And A-G, has F (a note early after the slurred pair)
