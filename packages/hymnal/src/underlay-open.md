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

## Losses of the cut at sounded vowel pairs

A word counted in more syllables than its plain vowel groups (be-yond,
roy-al, joy-ous, Is-ra-el, sci-ence, Mes-si-ah, re-ly-ing, un-dy-ing) is now
cut at the vowel pair the page prints apart (`splitGroups` in
`src/syllables.ts`). Before, it printed whole or in one piece fewer than it
was counted, so the line had a syllable too few and a neighbour held its note.
The cut moves 91 lines in 58 hymns (59 hymn files). Its implementor read 47
against the page: 44 drawn from the moved lines (seed 20261225, one per
hymn, with 229:1:5 drawn but unreadable because its MIDI is not the printed tune) and 3
beside them. Of those 47:

- 28 are now laid as printed that were not; 16 of them are pinned in `HELD`.
- 7 are on the same notes as before, with the page's hyphen now printed.
- 9 are wrong both ways (below).
- 3 are lost (`LOST`); 1 of them was in the draw.

Those 47 lines are all that were read; the other moved lines are unread. No
stanza falls a level. 115 stanzas 1 and 4, 189 stanza 3 and 194 stanza 3 rise
from chords per line to chords on syllables.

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
- Wrong both ways, as each was read:
  - 102:2:4: head sings Is-ra-el in three, where the page has Is-rael on
    C-Bb-A and F.
  - 149:1:1: Da F-E-F where the page has Da F-E and vid's F-G.
  - 168:2:7: un-hur-ry-ing in four; the page sings un-hur-rying in three.
  - 194:3:8: Peo A-G, ple F-G; base holds Peo over A-G-F.
  - 211:2:6: listed below.
  - 231:1:5: roy-al splen-dor with al C, splen B; the page has al C-B,
    splen C.
  - 273:4:3: yond G-F, the E; the page has yond G, the F-E.
  - 451:2:3: joy A, ous F-D-C; the page has joy A-F, ous D-C.
  - 612:1:5: the held over E-A; the page has the E, roy A, al E.
- Words sung both ways, left as they were: every, heaven, power, glorious,
  heavenly, given, blessed (429:2:8), our and hour. Grouped by word, the
  lines that count one syllable more or fewer than stanza 1's same line are
  mostly every (41), heaven (37), power (28), glorious and heavenly (16
  each). For these words, a rule that took the line count from the other
  stanzas whose words are certain lost HELD 76:2:3 and 446:1:4. Under it,
  flick-er-ing is sung in two where the other stanzas hold a melisma on
  that note. So the line count of the other stanzas does not tell the two
  ways apart, and the page's hyphens are not in the source text.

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
