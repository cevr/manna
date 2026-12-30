# @manna/hymnal

Chords for the hymnal, read from each hymn's MIDI file: the harmony its four
voices sound, named and placed on the melody note where it changes.

- `Midi.parse` reads a Standard MIDI File into tracks of notes, with its
  meters and keys.
- `Score.fromMidi` finds the harmony tracks, the melody, the key, and where
  the intro ends and each verse begins: equal verses where the tune repeats
  note for note, else each verse near its equal share, on the note that
  follows the tune's ending and opens as verse 1 does, ties to the phrase end
  (a file may play each verse in its own rhythm). Verses equal but for the
  Amen after the last one start where they repeat (41, 72, 116). Else, an intro is none or
  at least two bars of the first meter, and it ends where a note follows the
  tune's ending, else at the longest pause. Where a later verse found so
  neither follows the tune's ending nor opens as verse 1 does, in full, the
  verses are split equally in
  ticks instead, from the first verse 1 that puts each later verse after the
  tune's ending and on verse 1's opening keys. When fewer verses repeat
  exactly than the text has stanzas, the missing ones are found beside them:
  before them when the intro has room (one verse in its own rhythm), else
  inside each when the text's count is a multiple (alternate verses in a
  second rhythm); otherwise the file plays fewer verses.
- `Harmony.onNotes` gives each melody note of a verse its chord changes, at
  two levels: `full` (every chord of half a beat or more, inversions kept)
  and `guitar` (what a guitarist strums). The guitar names each chord by its
  place (`Chord.strum`): a cadential six-four as the chord on its bass it goes
  on to (G/D to D7 is D7); over a held bass, a minor chord over its third or
  voices over a bass outside them as the chord on the bass (F#m/A is A, Cm/F
  is F7); a half-diminished set or a diminished seventh as the dominant
  seventh it leads with (Bm7b5 to C is G7); a suspended seventh or an
  augmented chord as the chord on its root it resolves to. It drops a
  neighbour chord, or a chord over a foreign held bass, only when it lasts
  less than a beat, counting voices that rock between the two as one
  neighbour (Blessed Assurance's Gb over Db). No name is taken that sounds a
  semitone against a melody note held half a beat or more where the plain
  chords fit it (a sung fourth keeps G7sus4), and a diminished seventh that
  leaves and returns to a chord on its root keeps its name. The compiler
  holds the same rule again where it places each guitar chord, after it folds
  a short change and moves each change to the strong beat, in every reading
  the hymnal shows and every singing of the refrain, at the times the hymn's
  timing gives it there (its notes', even shares of a line laid on other
  syllables, or the intro's), against the melody the file sounds then: there
  a chord runs on over a later note than the one it was named over, so it
  plays plain over the least time that undoes the clash (The First Noel keeps
  Dm). A change stays where the file plays it when the move to the strong
  beat would leave the chord before it sounding a semitone against such a
  held note (`Placement.leavesClash`): Only Trust Him strikes G on
  "There's", not D7 over its sung G; Glorious Things keeps Eb on "are", not
  Bb7 over its held G.
  `src/guitar-fit.slow.test.ts` reads the compiled hymns, every line they
  show, and holds it over every hymn: every clash the shown guitar keeps is
  one the plain guitar has, with the same chord.
- `Syllables` counts the syllables a word may be sung in (the CMU dictionary,
  with sung contractions, elisions and archaic endings) and cuts it as a
  hymnal prints it under the notes: `Al-might-y`, `reign-eth`, `cre-a-tion`,
  between a word's parts (`foot-steps`, `up-on`). An "-ed" is its own
  syllable only where a hymnal sings it so (`bless-ed`) or the text marks it
  (`lovèd`).
- `Syllables.stresses` marks which syllables a word stresses, from the
  dictionary or a stem and its ending.
- `Align.align` lays a verse's words on its melody: each syllable on the note
  it starts on and the notes it holds, the cheapest placement that keeps the
  words in order. Holds are cheapest on short even notes and on notes the
  other voices sustain, lines start after the tune pauses, unstressed
  syllables keep off strong beats, and a word sung shorter (glo-rious) puts
  two syllables on one note. A word whose unmarked "-ed" the tune gives a
  note of its own holds that note (`saved_2`, not `sav-ed`). The files carry
  no slurs, so a dotted note and its short neighbour can go either way,
  unless `data/fixes/page-slurs.json` records the notes the page prints for
  the syllable: it is laid on exactly those (`src/page-slur.ts`). Where the
  file's tune is not the page's, `data/fixes/tunes.json` gives the page's
  notes, and the words are laid on them (`src/tune.ts`). Where the voices under
  the tune are not the page's, a record there gives the page's notes and the
  chords are named from them (`src/page-notes.test.ts`); the recordings stay
  as the file plays them. The same table names an Amen the
  words do not sing, and the last stanza ends before it, chords and all.
  An Amen the page prints is words: `data/fixes/amens.json` surveys every
  hymn's page, and where it prints one after the last stanza, "Amen." is that
  stanza's own last line with the page's chords (`src/amens.test.ts`).
  41 and 116 are counted whole: `data/fixes/page-notes.json` has the notes the
  page prints each syllable on, and `src/page-notes.test.ts` holds the compile to it.
- `Chord` keeps a root and bass as degrees above the tonic, so a hymn
  transposes by changing its key alone, and spells them in any key as a
  score does: a bass that is one of the chord's notes on the letter its
  interval gives (G/B in E-flat, not G/Cb), and a diminished chord on a
  raised degree of a major key with a sharp (G#dim in G, not Abdim). A set of
  notes no chord names is named, when it can be, by the complete chord its
  notes above the bass make (`Db/Eb`), or by the one complete chord it makes
  with one note left out (a passing tone); `Harmony` drops a chord over a held
  bass that only neighbours the same chord on both sides. A key is one a
  signature writes, the 15 major and 15 minor keys from seven flats to seven
  sharps (`Key`; no E# major, no Db minor), so every degree spells with at
  most two accidentals. A member bass whose interval's letter would take three
  accidentals is spelled as its degree in the key instead. A root or bass
  then named with two accidentals, or as Fb, E#, B# or Cb, is named as a
  guitarist plays it, in every key and the key's own chords too: the natural
  on its pitch, else one sharp or flat, each part on its own and the other
  kept as written (E7/B, not Fb7/Cb; Fdim/G# in F#, not E#dim/G#). A hymn's
  key is
  its file's signature, minor where the signature says so; the files leave
  that flag unset, so a hymn read in a major key whose music closes on its vi
  minor chord is in the relative minor, its chords counted from that tonic,
  and sounds and transposes as before (`src/keys.slow.test.ts`). A minor key
  names every chord as its relative major does, on the same signature (Eb in
  E minor as in G major); on the pitch where two signatures tie it is Eb
  minor, spelled as G-flat major.

`bun run chart <file.mid> [verses] [full|guitar]` prints one verse's chords
note by note, to check a file by eye against the printed hymn. `bun run split
<line>…` (or lines on stdin) prints lines with their words cut. `bun run
align <file.mid> <verses> <verse> < lines.txt` prints a verse laid on its
notes, a melisma marked with the notes it holds (`is_2`).

## Against Brad Warden's charts

`bun run brad-check` holds our chords against Brad Warden's hymn chord
charts (bradwarden.com/music/hymnchords), a guitarist's chords for the same
hymnal, by hand: no gate or check runs it, and no test reaches the network.
His ChordPro zip is fetched once into the user cache
(`~/Library/Caches/manna/brad-check/cho` on macOS, `~/.cache/…` elsewhere)
and read from there after; his charts carry no licence and never enter the
repository. `--cho <dir>` reads a folder of his `.cho` files instead.

His words are matched to our stanza and refrain letter by letter, the
stanza whose words match his best (stanza 1 unless a later one matches
more, as where he charts stanza 2; its `charted on a later stanza` line
names them), each of his chords lands on our syllable there, and his chords are raised by the
semitones that fit ours best (`bun run brad-check` names the hymns in another
key on its `in another key` line). A chord
agrees when ours has its root and kind (C7 agrees with C, not Cm; a bass is
not compared; `agrees` in `scripts/brad-check/compare.ts`). It prints the
agreement of our guitar and full levels over the hymns in the same key whose
charted stanza is sung, the same by that stanza's level, the hymns under 50%, the
hymns whose stanza 1 opens with syllables that carry no guitar chord, and
our words still cut with "-ed" as a syllable of its own, each named
(`wretch-ed`). `--json
<file>` writes one row per hymn; `--hymn <n>` prints his chords beside
ours, `=` or `x` for the guitar and the full level.

## The compiled hymnal

`bun run compile` compiles every hymn of the SDA Hymnal (1985), 1 to 695,
from its independent text (`data/source-text.json`, read through
`scripts/source-text.ts`) and its MIDI file (`data/midi/NNN.mid`) into
`data/sdah-1985/NNN.json`, one hymn each, and `data/sdah-1985/index.json`
(each hymn's number, title and lowest level). It decodes every file it wrote
back through the schema and writes a report beside the folder,
`data/sdah-1985.report.md` (not tracked: it names the time taken): the counts
by level, the reasons, the inexact verse splits, the held hymns and the
alignment key's result. The same inputs give the same bytes. Flags, each
relative to the repository root: `--midi`, `--out`, `--key`.

The gate runs only this package's unit tests. A change to its code, its
data or its compiled hymns also runs `bun run test:slow` here, each
`*.slow.test.*` file one after another: `scripts/slow.ts` runs every
`test:slow:*` script of `package.json` in its order, each a plain `bun test`
of one file, so `bun run test:slow:layout` runs one alone. A new slow file
gets a script of its own there; until it has one, the repo's reach test
(`packages/scripts/src/test-budget/reach.slow.test.ts`) is red. The unit's
request names each file's result: the census, layout and playback laws
read every hymn and are the ones such a change breaks unseen. The app's
slow tests read the compiled hymns too, so the same change runs them and
its request names each result:
`apps/hymnal/src/follow/seek-targets.property.slow.test.ts` counts the
timed and line-only lines, `apps/hymnal/src/reader/reader.slow.test.tsx`
lists the hymns with no chords, and
`apps/hymnal/src/follow/staleness.slow.test.ts`,
`apps/hymnal/src/follow/wordlight.acceptance.slow.test.tsx`,
`apps/hymnal/src/player/placement.slow.test.tsx`,
`apps/hymnal/src/player/keyplay.slow.test.ts` and
`apps/hymnal/scripts/follow.slow.test.ts` play or light every hymn. Run
one alone from `apps/hymnal` with `bun test --preload ./src/test/setup.ts
<file>`: without the setup the hymns' `virtual:hymnal` import is not found.
`src/underlay-open.slow.test.ts` is the open underlay law: it passes while
every `LAW` line in `src/underlay-fixture.ts` is still laid off its printed
page, and every `ALONE` hymn's verse 1, read alone, still loses its
opening. A fix that lays one as the page does moves it to `HELD` in the same
commit, where `src/underlay.test.ts` keeps it; a verse that keeps its
opening moves to `OPENINGS` there the same way. `src/underlay-open.md` lists
the lines known off the page that no case pins yet, each with its page
reading and cause, and each line a change lost (`LOST`), which the open law
holds off the page beside `LAW` until a fix lays it as printed. A vowel drops (heav'n-ly,
`dropsFor` in `src/align.ts`) only where the verse, laid with every vowel
sung, shows a phrase too short for its words: a syllable sung on the note
before it where no dropped vowel allows it (across words, or inside a word
whose vowel the dictionary keeps, as be-low in 695), or a line one note off
the phrase break the other voices strike on. Where the rule opens a line the
dropped vowel costs nothing; no price weighs it. `src/align.test.ts` shows
232 stanza 2 dropping one to start line 7 on its break, 128 stanza 1 keeping
heav-en-ly in three, where the phrase has the notes, and the two lines a
price would move first (393:3:4 and 272:1:2). A word the dictionary counts
whole but the hymnal prints with one vowel fewer (A-braham, engraving 011)
is an entry in `SUNG_FEWER` (`src/syllables.ts`), taken only where the
phrase rule opens the line, as a dropped vowel is. An entry is added from a
page reading, with its page named in the table's doc, and the syllables
test holds every entry to a word of the hymnal's text.

The app reads a hymn through `@manna/hymnal/hymn`, which imports only
`effect` and `@manna/hymnal/chord` (no Bun, Node or dictionary). A hymn holds
its key, its meter, each stanza in order and its refrain once, with the
order the hymnal sings it in, one of five:

- `after-each`: after every stanza.
- `first-and-after-each`: before stanza 1 and after every stanza (a page that
  prints the refrain first and marks D.C. al Fine).
- `before-each`: before every stanza and not after the last (349 prints its
  refrain first and no return to it).
- `first-and-last`: before stanza 1 and after the last (172's footnote).
- `after-last`: after the last stanza only (262's repeat, its first ending
  back to stanza 2, its second on to the refrain).

No other order can be written. `sung(hymn)` gives the lines in the order
they are sung, each with its stanza (or `refrain`), part and line. Stanzas
are numbered by position: 93's page numbers its refrain "1." and its stanzas
"2." to "5.", so its printed "3." is stanza 2.

The compiler reads the stanzas' order from the text's verse ids: stanzas 0,
1, … n − 1, at most one refrain with a negative id, and a letter in every
verse. A text laid out any other way is refused (`VerseLayoutError`, counted
as failed). The ids do not say where the refrain is sung, so
`data/fixes/refrains.json` gives the order of every hymn whose row has a
refrain (196), each with a `from` that says what on its page shows it: 188
`after-each`, five `first-and-after-each` (93, 121, 133, 362, 475), and one
each of `before-each` (349), `first-and-last` (172) and `after-last` (262).
There is no default: `sourceOf` refuses a refrain with no entry and an entry
for a hymn with no refrain (`RefrainPlaceError`), and the compiler refuses a
refrain with no order. The tune plays each verse as a stanza and the refrain
after it (a refrain sung first is the intro), so the compiler lays the
refrain after stanza 1 on the tune's first verse, or, for `first-and-last`
and `after-last`, after the last stanza alone on the last verse, and keeps
that one.

The compile also writes `data/sdah-1985/topics.json`: the hymnal's 62
sections as each page prints them at its foot, as ranges of hymn numbers
(`Topics` in `@manna/hymnal/hymn`, `{ id, name, first, last }`, ordered).
The schema refuses a table that is not a partition of 1–695, so every hymn
has exactly one topic, and `topicOf(topics, n)` gives it. `scripts/topics.ts`
builds it from the captured source sections and `data/fixes/topics.json`, where the
print differs: a range filed under another section (421–437 print ETERNAL
LIFE), a name the print gives otherwise (HOLY SCRIPTURES, a trailing
carriage return), and each page foot read as a witness (an owner photo, a
hymnary.org scan page, or `contiguity` for a hymn no shown page prints,
between two printed witnesses of the same heading). A section split in two
with no move for it is refused (`TopicsError`), never repaired. The report
lists each topic with its witnesses and the topics no page witnesses.

A source-text row whose text contradicts its printed page is rewritten from
`data/fixes/<n>.json`: the page as printed, its `print` naming the source
and each line's `from` the page image, system and row it was read from.
`bun scripts/hymnal-fixes.ts [--out <absolute-db-file>]` writes every fix into
source-text.json, recompiles JSON, then rebuilds SQLite through `compile-db.ts`.
It changes no other source row: the stanzas as ids 0 to n − 1 and the
refrain as id -1. A refrain whose lines differ by stanza (`varies`, each
with the stanzas it follows) cannot be one refrain, so each stanza is
written with the refrain sung after it inline, and the row has no refrain
(593's last two lines after stanza 3; 220's middle lines, each stanza's
own; 140's, 145's and 258's last two lines). Seven fixes came before the
census, read off the engravings (138, 203, 220, 438, 593, 620 and 628,
`PRIOR_FIXES` in `scripts/census.ts`): their files stay, the census holds
their rows as base rows, and it refuses a fix file of the base commit that
is gone. Its own fixes keep the row they replace as `replaces`: 82, each
`row: "fixed"` in `data/census.json`; three of `matches` hymns (140,
145 and 258) that change no word and write the refrain the page varies by
stanza as `varies`; and nine of `matches` hymns (3, 18, 41, 116, 162, 207,
402, 662 and 668) that change no word and divide their lines as the page
does (the closing Amen of 41, 116, 662 and 668 on its own line), where a
`disputed` ruling is answered for the page. A line the
page prints once and the music sings again is written where it is sung:
440's lines 3 and 4 again at the end of each of its three stanzas.
Each part says how far its placement can be trusted:

- `Sung` at `syllable`: the chords sit on the syllables they change on. The
  app shows each chord over its syllable.
- `Sung` at `line`: the syllables are less sure (many melismas, a costly fit,
  or one syllable sharing a note across words). The app shows each line's
  chords in order above it.
- `Plain` (`text`): the words alone, no syllables and no chords: the tune and
  the words do not fit (`notes`, `shared`, `cost`), or the hymn is held back
  (`held`).

`why` says what lowered a part, and also records `inexact` (the verse split
came from the phrase search, not exact repeats). The literal `reused` stays
in the schema so older data decodes, but no part is given it now: a file
whose read plays fewer verses than the text has stanzas is sung on its
sung file (`src/sung.ts`, `Sung.of(midi, stanzas)`), which plays the last
verse again once for each stanza past them, from that verse's start to the
file's last tick, with the tempo, meter and key in effect at the verse's
start stated again at each pass. Every stanza is laid on its own pass and
every line is played; `verses.midi` keeps the file's own count, so a looped
hymn is the one whose `midi` is below its `text` (today 663, one verse for
six stanzas). The compile and the render both read the sung file. The thresholds are constants in `src/compile.ts`; only the held
list in `scripts/sources.ts` and the fixes in `data/fixes` name hymns. The level is judged from the fit's
numbers alone, so it cannot see a line laid a note off: the key's section of
the report shows `syllable` parts with lines that do not match the score.

Where a chord goes, at both levels (`full` and `guitar`):

- A change belongs to the syllable sung when it comes: a syllable owns the
  time from its first note to the next syllable's. A change under a held
  note, on a melisma's later note, or in a rest after it sits on that
  syllable, `at` quarter-note beats after it starts (`at` at least its
  `beats` when it falls in the rest).
- A change after a syllable's start shorter than a quarter note is a passing
  chord: it folds into the chord before it.
- Each line's first syllable carries the chord sounding when it starts.
  Changes in the rest between lines are dropped. Where the file plays a
  line's pickup in unison or octaves no chord sounds, and at the full level
  the syllable carries none. The guitar gives a verse's opening sung so the
  chords a guitarist plays (`opening` in `src/harmony.ts`): V7 on a pickup
  before the tonic where it holds the note, one chord from each strong beat
  to the next, none that clashes with a held note; an opening every chord
  clashes with keeps none (hymn 161).
- A syllable sharing the note before it carries no chord.

`bun run golden <compiled.json> <chart.chordpro> [--level full|guitar|both]
[--allow <file>]` compares a compiled hymn with a hand chart
(`data/charts/sdah-001.chordpro`, `sdah-100.chordpro`, written in the dialect
`src/chordpro.ts` reads and writes), syllable by syllable, and prints each
difference (a `cut` difference prints the two syllables' texts where the
others print chords); `data/charts/allowed.txt` lists the four accepted
ones. The
chart reader fails on what it cannot read (a trailing escape, a directive
other than `title`, `subtitle`, `key`, `time` and `comment` outside a section
and the four section directives) rather than drop it.

`data/key/NNN.txt` is the alignment key: for fifteen hymns, stanza 1 and its
refrain as the score prints them, a syllable per token, `text_N` for one sung
on N notes and `text_0` for one sharing the note before. The compile reports
how many lines lay exactly as the key says, in all and per level, and names
each line that does not as `key inexact <hymn>:<line>`.

The MIDI files, the hand charts, the key and the compiled set are tracked
here (owner, 2026-10-18). Most tests build their MIDI in code
(`src/midi-fixture.ts`); `src/score.test.ts` reads three files that carry no
key signature (6, 162, 663). `src/fidelity.slow.test.ts` compiles every hymn
fresh from source-text.json, `data/fixes` and its MIDI file, as `bun run compile`
does (in four workers, `src/fidelity-worker.ts`, so the compiles share the
cores), and checks that `sung` gives exactly the printed lines in the order the
hymnal sings them: each stanza's lines, and the refrain where
`refrains.json` places it (a fix's varying refrain after each stanza),
compared word for word with case and punctuation set aside. It builds the
expected order from the text and the fixes alone, never from the compiler,
and refuses a refrain `refrains.json` does not place. The tests read no
chart, key or compiled file.

## Generated SQLite corpus

`bun run --cwd packages/hymnal compile:db` writes `packages/core/data/hymnal.db`.
`bun packages/hymnal/scripts/compile-db.ts --out <absolute-file>` builds an isolated copy.
The compiler validates inputs, writes a fresh sibling in one stable transaction,
closes and reopens it for integrity checks, then atomically replaces the destination.
Repeated builds on the supported SQLite version (`SELECT sqlite_version()` =
`3.54.0`, with Bun 1.4.4 here) have identical bytes. The byte-equality test reports
a SQLite version mismatch before comparing artifact content.
It contains 695 hymns and 225
liturgical readings, with IDs 1–920. It contains no favorites, views or settings.

The source graph is `source-text.json` plus printed corrections and MIDI →
compiled JSON → SQLite. `source-text.json` version 1 captures all 920 original
titles, category IDs and ordered verse IDs/text, and all 68 original categories.
It excludes personal state. Hymns 1–695 in SQLite come from decoded `Hymn` files;
readings 696–920 come from the source capture. Corrected `topics.json` supplies
the first 62 sections; captured categories 63–68 supply the reading sections.
Topic fixes apply once upstream. Compilation and the census read the independent
capture; the census also retains its historical Git database oracle.

Both source writers use `serializeSourceText` (two-space JSON plus a final newline).
The source capture is excluded from oxfmt; its byte format and input fingerprint
belong to that serializer.

An explicit legacy source import is available with
`bun packages/hymnal/scripts/source-text.ts --capture-db <copied-legacy-db> --out <source-file>`.
It opens the supplied copy read-only. Normal builds ignore `HYMNAL_DB_PATH` and
work when the generated artifact is absent. Page corrections belong in
`data/fixes`, then run `scripts/hymnal-fixes.ts`; it updates captured verses,
recompiles JSON and invokes the same SQLite writer. `compile(source)` remains pure.

SQLite `user_version` is 2; builder version is 2. Ordered normalized tables hold
stanzas/refrains, lines, syllables, both chord levels and every placement,
topics/memberships, keys/recordings, census/metre evidence and timelines/tempos/
sung line occurrences/syllable starts. Child ordinals start at zero. `stanzas.verse_id`
retains zero-based stanza IDs and -1 for a shared refrain. Readings retain their
original ordered verse IDs. `hymns.first_line` is the full opening stanza line;
the service keeps its existing 60-character summary rule. `hymns_fts` has rowid =
hymn ID and Unicode-tokenized title, first line, refrain, full text and topic words.
The adapter quotes literal FTS input and keeps substring matches through a bounded
LIKE path, with stable ID order. It reads legacy version-0 files and version 2
read-only. Other versions and storage/decode failures are typed errors.

`hymn_keys` retains printed spelling at transpose 0 and derives -5…6 with the
existing key functions. Chords stay as degrees and syllable anchors.
`recordings` holds constants-derived set/object keys, credits and unknown
availability; hash, bytes, duration and measurements are null. Descriptors do
not prove an upload. `hymn_metres` holds the 500 unchanged printed metre readings
with reader and image provenance. It is incomplete evidence, distinct from
the musical time signature. `hymn_census` retains all 695 states and compact
page/source/digest/read-count/commit provenance. The `index_*` tables hold the
book's 11 printed back-matter indexes and their rulings from `data/indexes/`:
topical, worship aids, Scripture (by passage and by hymn), sentences, canons,
young, authors, composers, tunes and metrical, read back by `readIndexTables`
and checked against the files at every build. No inferred index is supplied.

`corpus_meta` has this fixed key set: `book`, `builder_version`, `format_version`,
`indexes_sha256`, `input_sha256`, `source_text_sha256`, `compiled_sha256`, `topics_sha256`,
`metres_sha256`, `census_sha256`, `recordings_sha256`, `recording_credits`.
Digests cover input bytes and committed recording descriptors; the combined
digest covers the named input fingerprints. `indexes_sha256` is the SHA-256 of
one line per file of `data/indexes/` (the 11 indexes and `rulings.json`, in
name order), each `<name>.json:<SHA-256 of its text>`, joined by newlines. Metadata excludes timestamps,
machine paths and the database's own hash. Increment builder version when the
projection format changes; introduce a new schema version for incompatible readers.

`src/database.slow.test.ts` checks the full public projection and every descriptor,
all service verses, FTS, mutation detection, byte reproducibility and atomic failure.
The normal unit suite uses small synthetic adapter checks.
`packages/cli/test/commands/hymns.slow.test.ts` drives real CLI parsing for both
formats and checks init acquisition with isolated HTTP and filesystem fixtures.
The app continues to read compiled JSON through the portable `./hymn` export.

## Recordings

`bun run render --hymns 1,46` (or `--all`) plays the hymnal's MIDI files as
MP3 recordings in style C, "Warm band", the style the owner picked by ear from
the listening pilot. The code is `scripts/render/`; its numbers are data in
`scripts/render/style.ts`. A set is rendered once and never replaced:
`RECORDING_SETS` in `src/recordings.ts` lists them oldest first, `warm-1`
(`RECORDING_SET`, every hymn) and `warm-2` (hymn 663 alone, rendered on its
sung file), and `setOf(hymn)` names the latest set that holds a hymn, the
one the app plays. A hymn whose sound changes is rendered into a new set
that lists it. Each set is uploaded by the app's `audio:upload`
(`apps/hymnal/README.md`).

- `voices` (`src/voices.ts`) reads a hymn's four parts through the score's own
  reading: S the melody, B the bass, A and T the inner voices. `Midi.secondsOf`
  gives a file's length from its tempo map.
- Each stem (piano; violas, cellos, contrabass and melody violins) is its own
  MIDI file on the hymn file's own clock: every tempo, meter and key event at
  its tick, the notes at their ticks, only the velocities humanised by a
  seeded ±5 (`scripts/render/stems.ts`), drawn as the listening pilot drew
  them (Python's `random`, `scripts/render/random.ts`), so each stem plays the
  velocities the owner heard. One key sounds once at a time. No onset moves,
  so the words stay synced to the MIDI.
- The sampler is sfizz_render 1.2.3, built from its tarball (pinned by sha256)
  with `sfizz-render-float.patch`, which writes float WAV. Each instrument is
  loaded whole before the first note (a `hint_ram_based` wrapper): streamed,
  two renders of one stem differ.
- The instruments are fetched into the cache from `instruments.lock.json`
  (made by `--lock` from GitHub's trees at pinned commits): each file by its
  raw URL, size and sha256. The whole set is 775 files, about 990 MB.
  `fetchInstrumentTexts` fetches only the SFZ text of it, about 42 KB, by
  the same pins to the same paths, so a later `render` keeps those files.
- The mix levels each stem by the film's meter (`@manna/film/measure`), pans
  it and sums it. The master runs in-process through NodeAV's FFmpeg: the
  room (the listening pilot's impulse response, `scripts/render/room-C.wav`),
  a compressor, the fade, then −16 LUFS limited at −2 dBFS, LAME 192 kb/s
  bit-exact, the credits as the one comment.
- Each hymn is checked on the MP3 as a player decodes it
  (`scripts/render/checks.ts`): length, true peak, loudness, clipping, silence
  while notes sound, onset lag, every stem sounding through its own last
  note's release, and each process's peak memory. A hymn that fails gets a
  `<n>.png` sheet beside its record, gone once it passes.
- The silence check's numbers, −45 LUFS for 1.0 s, are calibrated on the
  pilot's six hymns (1, 46, 93, 108, 250, 462): their quietest momentary
  block while notes sound reads −20.0 to −21.9 LUFS, 23 dB or more above
  the threshold (2026-10-22).
  Measure the six again before changing the silence check or the sound.

The cache is `$HYMN_RENDER_CACHE` (default `~/.cache/manna-hymn-render`).
`keys.slow.test.ts` reads the SFZ text there too, first fetching what the
cache lacks of it; offline with it not cached, the test fails and names the
command to run. Turbo hands the variable to `test:slow`
(`turbo.json`'s `passThroughEnv`, held by the gate's `packages/scripts/src/env-pass.ts`). The
set goes to `sets/<set>/` there unless `--out` names a folder: `<n>.mp3`,
`<n>.json` (its checks, memory, times and resume key) and `manifest.json`.
`--set <name>` (default `warm-1`) names a set of `RECORDING_SETS`; the run
refuses a set the app does not play and a `--hymns` hymn the set does not
hold, and `--all` is the set's hymns. A
hymn's resume key covers only what shapes its sound: its MIDI file (for a
looped hymn, the file's bytes, its loop and `src/sung.ts`), the style,
the lock, the sampler, NodeAV, the credits and the files the sound's code
reaches (`AUDIO_SOURCES` in `scripts/render/run.ts`). A rerun renders a hymn
whose key changed, and checks every other again from its record
(`scripts/render/record.ts`): it keeps one that passes and renders again one
that fails, so a change to the checks renders nothing. The manifest lists the
records that stand under today's key, each passed or failed by today's
checks. Before each hymn the run waits while swap
use is over 8 GB or the load over `--load` (12 by default), and stops under
3 GB of free disk. The
bytes are this Mac's: another host's sampler and FFmpeg give others, so a set
is rendered on one host and recorded with its tools' hashes.

`--transpose <t>` (-5 to 6) renders the same style in another key, as the
set `<set>-up<t>` or `<set>-down<-t>` (`warm-1-up2`, `warm-2-down3`:
`keySet(set, t)` in `src/recordings.ts`;
the stepper's order is `KEY_TRANSPOSES`). Every note moves t semitones; the
ticks, the tempo map and the velocities stay, so the words' timings hold.
A stem that would then play a note its instrument has no sample for moves
an octave as a whole (`scripts/render/keys.ts`, its ranges read from the
SFZ files by `keys.slow.test.ts`), and the hymn's line names it
(`moved bass +12`). A part wider than its instrument folds each note still
out of range by octaves into it. The manifest records the transpose. No
flag is the printed key, `warm-1`, unchanged. The app's `audio:stream`
renders and uploads the key sets (`apps/hymnal/README.md`, "The key sets").

The piano is the Salamander Grand Piano V3 by Alexander Holm, CC BY 3.0; the
strings are VS Chamber Orchestra 2: Community Edition by Versilian Studios,
CC0 1.0. `RECORDING_CREDITS` holds the credit Settings → About shows.

## The census

`bun run census` holds every hymn 1 to 695 against its printed page in the
1985 book, one entry each in `data/census.json`, prints a `problem` line for
each disagreement and exits 1 on any (`scripts/census.ts` names each check).

What the plain run reads and checks itself:

- `data/pages.json`, the page inventory: the page images that show each
  hymn. These are the owner's photos (`data/photos/sdah-1985/`), the
  hymnary.org scan of the 1985 book (the pages it shows and the pages it
  withholds), and the SDAHImages engravings at a pinned commit. A hymn's
  deciding page is its photo when the photos show it whole; else its scan,
  when hymnary.org shows every page of it; else its engraving, unless the
  engraving's credit line dates a words revision after 1985 (`revised`);
  else none. A photo that shows part of a hymn stands beside its deciding
  page and rules the places it shows. The hymns between two shown scan
  pages' starts are put on every withheld page between them (inferred, not
  seen), except a hymn a complete reading or a look at the page saw end on
  a shown page; that is why page 71 lists no hymn.
- `data/crops/NNN/`: crops of a deciding page cut at 1:1, and
  `rulings.json`. Each ruling names its crops by file, box and digest (the
  first 16 hex digits of the file's sha256), and the words a judge saw each
  crop print at the place. A committed crop no ruling names is a problem.
- The base row: hymnal.db at `base.commit`, read from git.
- `data/fixes/NNN.json` and source-text.json: a `fixed` row is the base row with
  each ruling applied, and each fix line's `from` names a deciding image of
  its hymn.

What the plain run trusts: each entry's reading counts (`readings.reader`,
`readings.ocr`) and witness digest in `data/census.json`, which the builder
writes, and which scan pages `data/pages.json` says hymnary.org shows. A
hymn never read, with a written count of 1 and no rulings, passes the plain
run. Three runs hold these:

- `bun run census --readings <dir>`: every blind reading's runs against the
  rulings, and each entry's counts against the readings. The readings hold
  the hymns' texts, so they are not committed. It also holds the committed
  shapes to the shape readers' reports (`<dir>/shape/`), and a reading that
  prints a refrain varying by stanza to a shape reading that says how, or a
  `repeat` or `echo` ruling that says why the shape prints none.
- `bun run census --scans <dir>`: the inventory's scan pages against the
  fetched scans.
- `bun run census --witness <csycms>`: the rows against the csycms
  witness transcription, every refrain block compared.

A handoff carries the logs of these runs.

Readings find; crops decide. Every hymn is transcribed for comparison only,
whatever its credit lines say. A blind reading of the deciding page is never
shown the row: a model reader's transcription, or, for hymns whose words a
model will not transcribe, the page's machine OCR (Apple Vision; its rows
are ordered against the base row's parts, never changed by it). A script
compares each reading with the base row in sung units (each stanza with the
refrain after it). A run is a stretch of words where they differ; a word
split alone (`for ever` against `forever`) is no run. A fresh judge (an
Opus subagent at max effort that never saw a reading whole) rules each run
on 1:1 crops of the page, one for each system the run lies on, and writes
what each crop prints there. A ruling is `words`, `misprint`, `echo`,
`repeat`, `shared`, `layout`, `slip`, `assumption`, `disputed`, `owner` or `unreadable`; a place no crop holds
is `unreadable`. An `owner` ruling holds words a judge saw the crop print and
would not transcribe, copied by the owner from his own book (584's stanzas 6
and 7, printed as text below the music). Applying every ruling to the base row gives the row. Two
readings can find runs of different extent at one place, and each is ruled:
a ruling inside a wider one is applied once and must agree with it, and
rulings of one stretch with neither inside the other must come from one
judge, so the row is never stitched from two readings of the page. Each
line of a fix names the image, system and row it is printed in, placed by
a reader that looked at the page, on an image the line's ruling has a crop
of.

The shape of a hymn (its stanzas, lines and refrain) is held to its
deciding page apart from its words. `data/shapes.json` holds a shape
reading of every hymn with a deciding page: a fresh Opus reader at max
effort, shown 1:1 strips of the page and never the row, reports the header's
metre, the stanzas the page prints, each lyric row under each system (its
word count, its first, middle and last two words, and the places of the
words it prints with a capital), the refrain (where it is printed, where it
is sung, and the rows it prints for some stanzas only), and any other row
(an echo, a descant). It writes counts, positions and anchors, never the
lyrics. `--readings <dir>` holds the committed readings to the readers'
reports.

The printed source is the text the check holds (`printedTextOf`): the fix's
stanzas and refrain, else the row's, and the refrain's order from
`data/fixes/refrains.json`, read into lines of words by the census's reader
(`readText`, `layoutOf`). Each stanza is compared as
it is sung (the stanza, then the refrain after it): each row of the page is
placed at the word its count puts it at, its three anchors held there
within one word. An anchor that stands at the place its count gives is
found there, wherever else it stands (a phrase the hymn repeats in reach);
one that stands at two places in reach, neither the counted one, is
unresolved. A row
whose count is one off (a word the page elides or splits) places each word
on one side of the slip only: its first word where its first words stand,
and the side its middle words, found in place, leave the slip on. Each
property of the layout, the page's evidence for it, and the mutation of
`scripts/layout.ts` (`mutantsOf`) that a wrong row would be:

| Property          | The page's evidence                                                                       | Mutations                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| stanza count      | the stanzas the page prints                                                               | drop any stanza, repeat any stanza                                                                     |
| stanza order      | each stanza's rows, in their place                                                        | swap any two stanzas whose words differ                                                                |
| stanza split      | each stanza's rows, in their place                                                        | split a stanza at each line; join two neighbours; move a boundary one line either way                  |
| line presence     | each row's count and anchors                                                              | drop any line, repeat any line, put any line of another stanza in at any place of a stanza             |
| line order        | each row's count and anchors                                                              | swap two neighbouring lines whose words differ; swap a stanza's first and last lines                   |
| line break        | the capitals, the metre, a stanza printed as text, stanzas printed under the same systems | move a word over a line's end either way, join two neighbouring lines, split a line at its middle word |
| indent            | none: the row format holds no indent                                                      | indent any line                                                                                        |
| refrain presence  | the refrain the page prints                                                               | drop the refrain; make a stanza's last line a refrain                                                  |
| refrain placement | where the page prints and sings it                                                        | every other order; the refrain inside one stanza only                                                  |
| refrain varies    | refrain rows printed for some stanzas only                                                | drop one varying part (its siblings kept), drop the item whole; sing its parts as one                  |
| unnumbered rows   | the page's other rows, an echo or a descant                                               | drop the words of a row that is no echo and no descant                                                 |

The page prints no line breaks under the music, so the check reads a line
break five ways: each line of the source opens on a word the page prints
with a capital; a capital the page prints inside a line opens a line of the
source, a sentence (after `.`, `!` or `?`, or a quote), or is a word the
book capitalises inside a line elsewhere (`capitalsOf`: a name of God,
`I`, `O`), and the source's own capital there excuses nothing (two lines
joined keep the second's capital); stanzas printed under the same systems have as many lines; two
neighbouring lines never miss the header's metre by opposite amounts; and a
stanza printed as text below the music has its lines. A row whose words the
page prints but whose lines it divides otherwise (a long poem line written
as two lines, a stanza a line longer than its siblings) keeps its own
division: its ruling is a `layout` that settles the line.

`src/layout.slow.test.ts` runs the generated property over every hymn with a
deciding page (`domainOf`): each hymn's every mutation is made on its
printed text and read again by the census's reader (`readText`), so no mark
of the source is carried over, and held to its shape readings by the same check (`reachOf`, through `layoutLinesOf` and
`formatProblems`, never `problemsOf`), and the test prints how many
mutations each property makes, how many no layout line tells apart, and
how many each committed list holds. A mutation no check tells apart goes to
a fresh reach judge on 1:1 strips of the page, who rules it `cannot` (the
page cannot tell it from the row), `can` (the page shows it wrong) or
`unclear`. A `cannot` is on the unreachable list: a ruling's `unreachable`
names it, on crops of the page that show it cannot be told apart (a word
moved onto a word the page capitalises anyway, two lines joined where the
second opens on one, in a hymn whose header prints no metre that fixes
them; a stanza the page prints twice). A `can` or an `unclear` is on the
gap list: a ruling's `gaps` names it, on the crops that show it, a place
the check misses and the page does not. A mutation a list names that a
check reaches, one on both lists, and one it reaches not that no list
names, are each a failure. A stanza a mutation changes is placed again from
the hymn as committed: the rows before the first word it changes keep their
place (`placing`), so every line of another stanza is put in at every place
(234,540 mutations), each placing again only the rows from its change on. Each reach ruling holds the
fingerprint of the printed text it was ruled on (`layout`, `fingerprintOf`):
a row changed since leaves its list stale, a failure, since its names would
mean other mutations. The committed fixtures (`data/layout-mutants.json`)
each print a layout line too: the 115 mutants of the hymnrows review, made
from recipes, and the 619 line-break mutants the census let through at its
first review, by name and the fingerprint of the text they were found on.

What no check sees: a line break the page shows only by a capital it
prints anyway, where no metre or text stanza fixes the lines; the order of
two lines, or two stanzas, the page prints alike; a refrain the source
writes inside its stanzas that the page prints once, where the page has no
`refrains.json` order to hold it to. Each such mutation is on the
unreachable list.

What the check misses that the page shows (the gap list): a row it cannot
place, so no rule reads its words (a row counting echo words the source
keeps apart, a hymn whose rows the page prints in two passes, a row of a
hymn whose page lays it out otherwise and waits on the owner); a line that
opens on a word the book capitalises anyway, where the old line's opener is
a sentence's first word, and only the page's punctuation or its music shows
the break (the shape readings hold no punctuation); a metre missed within
the count's noise; and refrain lines, which the header's metre rarely
covers. Of the 480 (2026-10-20): 145 in rows it cannot place, 141 a line
opening on a word the book capitalises anyway, 118 in refrain lines, 16 of
line order, line presence and stanza order, 33 others, 17 a judge could not
tell, and 10 in 18, 32 and 319 (a one-word line put in within a row's
slack, a line put in at a stanza's end, a word moved over a line's end).

Each difference the check prints goes to a fresh judge on crops: a ruling
that finds the source right there (`slip`, `layout`, `assumption`, `echo`, `repeat`)
`settles` the difference's line (it needs no site). `assumption` is the
check's own rule misreading the page where the reader read it right: a
capital on a name, title or pronoun of God or on a quote's first word that
opens no poem line, or a metre the header names and the music does not
keep. A ruling that finds the
page lays the row out otherwise (`disputed`) settles it too, and leaves the
hymn `unsettled` for the owner; a ruling that settles a line the census no
longer prints is a problem. The `answer` to a `disputed` ruling, the owner's
or, where only a line breaks at the page's place and no word changes, a unit's
`brief` (41, 116, 662 and 668), names which the row keeps. `source`: the row keeps its words and layout,
and the ruling still settles its lines (58 and 243). `page`: the
printed source is redivided at the page's line starts, each line's `from`
naming the system and row its first word is printed in, no word changed;
the ruling settles no line and stays as the record of the place (3, 18, 41,
116, 162, 207, 214, 402, 662 and 668). A `words` ruling read off an
engraving changes the row only with the owner's `page` answer (398's Amen).
Either way the hymn takes the state its words give.

The four states (2026-12-24: 695 hymns, 1661 rulings; 1126 of the 362592
layout mutations unreached, 679 on the unreachable list and 447 on the gap
list, in 308 hymns):

| State       | Hymns | Deciding page                     | Blind readings of it                                                | Rulings that decided it                                                                                                                                                                                                        |
| ----------- | ----- | --------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `matches`   | 608   | 366 scan, 179 engraving, 63 photo | 518 1 reader, 72 1 OCR, 15 2 reader, 2 1 reader + 1 OCR, 1 3 reader | 272 hymns with no ruling; 336 with 1208 rulings: 0 change words, 1208 keep the row (480 words, 218 layout, 213 unreachable list, 123 gap list, 76 echo, 30 repeat, 22 shared, 18 disputed, 15 assumption, 13 slip, 1 misprint) |
| `fixed`     | 82    | 55 photo, 26 scan, 1 engraving    | 30 1 OCR, 25 1 reader, 24 2 reader, 3 1 reader + 1 OCR              | 0 hymns with no ruling; 82 with 434 rulings: 161 change words (149 words, 10 repeat, 2 owner), 273 keep the row (211 words, 19 layout, 17 gap list, 12 unreachable list, 9 repeat, 3 assumption, 1 disputed, 1 slip)           |
| `unsettled` | 1     | 1 engraving                       | 1 1 OCR                                                             | 0 hymns with no ruling; 1 with 19 rulings: 2 change words (2 words), 17 keep the row (12 layout, 4 words, 1 unreachable list)                                                                                                  |
| `nopage`    | 4     | 4 none                            | 4 none                                                              | none: 4 hymns with no ruling                                                                                                                                                                                                   |

A `fixed` row is the base row with each ruling applied, written from its
`data/fixes/NNN.json`. One reading is enough to fix a row: a reading only
finds a run, and the judge's crops decide it. An `unsettled` or `nopage` row
stays the base row, and the hymn waits on the owner's photo of its page;
`bun run census` prints each with its note. A hymn whose page a judge found
laid out otherwise than its row (a `disputed` ruling: a poem line opened at
another word, a block sung where the page does not sing it) is `unsettled`
too, its row as it is, and waits on the owner's word, until he answers it.
220's engraving prints 22 places once where the database sings them
twice. The owner's photos of 220 (`data/photos/sdah-1985/220.jpg`,
`220-p2.jpg`) decide it: fresh judges read 14 of the places as echoes
printed in parentheses, 5 as words and 3 as a shared row, each as the
row sings it, so its row stands and it `matches`.

`src/census.slow.test.ts` reads the census, the inventory, the rulings, the
crops, the fixes and source-text.json, and checks each entry against them: its
deciding page, its base row, its state from its rulings, and its committed
row as the base row with each ruling applied. Its mutant cases relabel an
entry, drop a ruling or a crop, swap a crop's bytes, change a row word or a
later refrain variant, move a page, and point a fix line at another page,
and the census catches each one.

## Numeric playback sidecars

`compilePlacements` derives On the beat, Simpler and As the file plays from
one original alignment. The default uses R1 only when the melody confirms
the file's grid (`Placement.confirms`, on stanza 1's sung syllables). A turn,
a run of notes shorter than a beat under one syllable, is heard both as a
lean and as notes the tune passes through, and either hearing confirms: a
turn off the beat (423's line 8) does not outvote the bars its held notes
lean on. Simpler then folds changes shorter than one felt beat;
when the grid is unconfirmed it folds the unchanged file anchors. A first
change that remains shorter than a beat takes the next surviving chord at
its own position. As the file plays keeps the original guitar projection.
The sidecars carry sparse numeric replacement tuples for the alternatives:
`<number>.json` keeps the default score; `<number>.placements.json` keeps
the corpus-bound alternatives. Every hymn has both files, including an
empty alternative, so regeneration does not leave a former mode behind.
The manifest lists the nonempty alternatives to read at build time.
Each replacement is
part index (refrain after stanzas), line, syllable, then chord degree,
quality index, bass degree and offset. Full harmony and timing occur once.
The native/web chord bundle carries these alternatives as an encoded string
beside one copy of the syllable encoding, decoded only for a selected mode.
The build validates their schema, corpus binding
and target cuts. It does not check generation provenance or MIDI freshness.

Run `bun run --cwd packages/hymnal playback` after a metadata mismatch or a
compiler/input change. `--out <directory>` writes a scratch numeric set for comparison.
The generator compiles each hymn in memory and writes only numeric cuts,
chords, timing, source digests and a deterministic census. All JSON files
are minified on one line and excluded from oxfmt. The fast storage guard
limits the complete directory to 17 MB. The census includes each stored
part's follow level (0 plain, 1 line, 2 syllable), stanzas then refrain,
beside its baseline levels. It does not rewrite the
read-only text corpus or the downstream database.

The app's chord and timing derivations both use `readPlayback`. The manifest
lists the sidecars whose numeric projection differs from the corpus. The
build decodes these overrides and checks version, hymn identity, source
digest and word cuts before joining them to the existing words. Other
hymns reuse their corpus objects; all 695 default sidecars remain available,
alongside their compact placement alternatives. Each hymn's digest
covers only the exact corpus bytes onto which the cuts are joined. MIDI
and compiler staleness do not fail app builds or app unit tests. One `manifest.json`
holds generation provenance, which the build does not check: source text, refrain order; `src/align.ts`,
`chord.ts`, `compile.ts`, `harmony.ts`, `hymn.ts`, `midi.ts`, `placement.ts`,
`playback.ts`, `score.ts`, `syllables.ts`, `timing.ts`; `scripts/sources.ts`,
`source-text.ts`, `playback.ts`; this package's `package.json`, root
`bun.lock`, the installed `syllable` and `cmu-pronouncing-dictionary` entry
bytes and `syllable/problematic.js`. The fast package storage guard checks
all 695 corpus digests. The build checks the corpus digest of each
override it uses; unchanged projections use the corpus directly.
A compiler edit with unchanged output
rewrites only the manifest when the generator runs; the app continues to
build before regeneration. Staleness is caught by fresh generation and
the slow all-hymn fresh-compile test, which compares all committed sidecars
and proves override completeness. A build fails only on invalid schema,
corpus binding or word cuts, with the reason and regenerate command above.
A dedicated
single-voice track is retained, including legato; an earlier polyphonic
accompaniment uses the keyboard soprano. Both compilers use that selection.

## The back-matter indexes

The book's pages 776-824 print eleven indexes. Each index is one file under
`data/indexes/`, and its schema is in `src/indexes.ts`. The facts are hymn
and reading numbers, stanza letters, topic and section names, tune and metre
names, people's names and Scripture references. No file holds hymn text: a
hymn's number is the fact. The eleven files hold 9,221 entries.

Every file has the same header: `version`, `book` (always `sdah-1985`),
`index` (the file's name), `title` (the heading as the page prints it),
`note` (the printed legend, where the page prints one) and `pages` (each
printed page with `page` and `entries`, the count of the entries that name
it). Every entry names its `page`. A hymn or reading reference is a `number`
and its `page`. A `passage` is a `book` (1-66, in canonical order) with a
`chapter` and its `verses` (each a `from` and a `to` verse; no pieces is the
whole chapter), or a `book` with a `from` and a `to` place (`chapter`,
`verse`) when it runs across chapters. A hymn number is 1-695; a Scripture
reading's number is 696-920.

| File                                   | Printed heading                            | Pages   | Entries | Rulings | Fields                                                                                                                                                                                       |
| -------------------------------------- | ------------------------------------------ | ------- | ------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data/indexes/topical.json`            | TOPICAL INDEX OF HYMNS AND READINGS        | 776-788 | 1,180   | 9       | `topics`: `name`; `parent`, the heading a subtopic is printed under; `see`, each cross-reference as printed; `hymns`, the roman entries; `readings`, the italic entries (Scripture readings) |
| `data/indexes/worship-aids.json`       | SCRIPTURAL INDEX OF WORSHIP AIDS           | 789-791 | 333     | 3       | `entries`: `passage`, `reading`, `page`                                                                                                                                                      |
| `data/indexes/scriptural.json`         | SCRIPTURAL ALLUSIONS IN HYMNS              | 791-799 | 2,285   | 159     | `entries`, one for each hymn a reference lists: `passage`, `hymn`, `stanza`, `page`                                                                                                          |
| `data/indexes/scriptural-by-hymn.json` | Indexed by Hymn Number                     | 799-807 | 2,305   | 56      | `entries`, one for each reference a hymn lists: `hymn`, `stanza`, `passage`, `page`; `see`, a hymn that prints See N in place of a reference: `hymn`, `see`, `page`                          |
| `data/indexes/sentences.json`          | HYMNS SUITABLE FOR SENTENCES AND RESPONSES | 807-808 | 105     | 3       | `groups`: `name`; `hymns`, each `number`, `stanzas` (the letters printed; none is the whole hymn) and `page`                                                                                 |
| `data/indexes/canons.json`             | CANONS (OR ROUNDS)                         | 808     | 12      | 0       | `groups`: `name`, `hymns`                                                                                                                                                                    |
| `data/indexes/young.json`              | HYMNS SUITABLE FOR YOUNG WORSHIPERS        | 809-810 | 146     | 0       | `hymns`: `number`; `starred`, the page marks the hymn with an asterisk (suggested for young children); `page`                                                                                |
| `data/indexes/authors.json`            | AUTHORS, TRANSLATORS, AND SOURCES OF TEXTS | 810-813 | 791     | 3       | `people`: `name`; `source`, the name is printed in italics (a book or a tradition, not a person); `see`, the name a cross-reference points to; `hymns`                                       |
| `data/indexes/composers.json`          | COMPOSERS, ARRANGERS, AND SOURCES OF TUNES | 813-816 | 813     | 4       | `people`, as in the authors                                                                                                                                                                  |
| `data/indexes/tunes.json`              | ALPHABETICAL INDEX OF TUNES                | 816-818 | 564     | 44      | `tunes`: `name`; `alias`, an indented name (another name of the tune at that number); `hymns`                                                                                                |
| `data/indexes/metrical.json`           | METRICAL INDEX OF TUNES                    | 819-824 | 687     | 86      | `metres`: `metre`, the heading; `gloss`, its printed gloss; `tunes`, each `name` and `hymns`                                                                                                 |

The two Scripture indexes are one printed index, SCRIPTURAL ALLUSIONS IN
HYMNS, in two directions: by reference, then by hymn number. A stanza letter
follows a hymn number. The book prints the legend so: "The letter a
following a hymn number indicates stanza 1; the letter b indicates stanza 2,
et cetera; r indicates refrain." An entry with no letter is the whole hymn.

### The checks

`bun run indexes` runs `scripts/indexes.ts` `checkIndexes` over the
committed files. Each check needs no reader:

- C1 `decode`: each file decodes through its schema, and an excess key is refused.
- C2 `range`: a hymn number is 1-695, and a reading's number is 696-920.
- C3 `scripture`: each book, chapter and verse is one the KJV has, and `from` is not after `to`. A single verse past its chapter is one failure, not a `from` and a `to` failure.
- C4 `order`: the entries keep the printed order, by each rule of `scripts/indexes.ts` `ORDER_RULES`. A rule holds a list only where the committed data breaks at most 2% of its neighbouring pairs, each break a printed ruling (`bun run indexes --measure`). The young list, each sentences group and each canons group go by compiled title (145, 101 and 10 pairs, none broken; by number they break about half), each composer's hymns ascend (375 pairs, none broken), and so do each author's (322 pairs; the one break, the run 156, 261, 242 on page 810, is ruled as printed from its strip). The readings of a topic are left out: by number 110 of their 239 pairs break (46.03%), and the readings are not compiled, so no title rule can hold them.
- C5 `stanza`: a stanza letter names a stanza of the compiled hymn, or its refrain.
- C6 `sections`: the topic of each printed section lists every hymn of the section.
- C7 `tunes`: the alphabetical and the metrical index name the same tune at each hymn (`scripts/indexes.ts` `titledTune` allows a tune that bears its hymn's title).
- C8 `metre`: a hymn's metre heading is the metre its page prints in `data/shapes.json`, after `scripts/indexes.ts` `normalMetre`.
- C9 `coverage`: every hymn is in the tunes, the metres and a topic.
- C10 `pages`: each index's pages run with no gap, each page's count is the count of entries that name it, and a page in two indexes ends one and begins the next.
- C11 `rulings`: every ruling settles a failure the checks print now, and with `--judges` names a judge record that exists.
- C12 `directions`: each allusion of the index by reference has a twin in the index by hymn number, with the same hymn and book, an agreeing stanza and an overlapping passage. The book leaves out about one in twenty of the by-hymn passages from the by-reference side, so the other direction is not checked.

The checks catch a misread both readers agree on only when it breaks a
rule: the order, sections, tunes, metre and directions checks.
`bun run indexes --reach` counts how many look-alike misreads they catch.
The other misreads rest on the readers. The checks also cannot see a printed
ruling's fact: each ruling rests on the strip of the page its judge read.

### Printed rulings

The book itself breaks some rules: a stanza letter the hymn does not have,
an allusion with no twin, a tune named two ways. `data/indexes/rulings.json`
holds each such failure as the page prints it. A ruling has `index`, `page`,
`at` (the entry's place among the entries that name its page, `#3`, or a
topic, section or hymn), `check`, `value`, `judge` (the fix task or strip read whose
record ruled it) and `why`. A failure a ruling settles is counted as
`ruled`, not as a problem. The file holds 368 rulings: scriptural 159,
metrical 86, scriptural-by-hymn 56, tunes 44, topical 9, composers 4,
authors 4, worship-aids 3 and sentences 3. The canons and the young
worshipers' index have none.

A fact gets into the files this way:

1. Two readers read each page blind, from the owner's photos cut into
   strips: an Opus reader and a local vision model, or two Opus readers on
   the 19 pages where the vision model's reading scored under 90 percent.
2. A reconcile aligns the two readings line by line and lists each
   difference.
3. A judge rules each difference on the page's strips: one side, a new
   value, printed as read, or unreadable (a line for the owner to retake).
4. The checks run over the settled files.
5. A fix judge reads each failure on its strip: a misread becomes an
   override of the line, and a fact the book prints so becomes a printed
   ruling. The same fact at its other place (the second side, such as the
   other direction of the Scripture index) is read too, and a third look
   settles the cases where the two sides disagree. A line still unreadable
   is read on the owner's retake of its page.
6. The checks run again, until no problem is open.

### Commands

```bash
bun run indexes                  # every file and every check: one line per index, then the total
bun run indexes --measure        # also each order rule's broken pairs (how C4 was measured)
bun run indexes --reach          # also how many look-alike digit misreadings the checks catch, per index
```

`bun run indexes` prints `indexes <index> pages=<first>-<last>
entries=<n> ruled=<r> problems=<p>` for each index, then `indexes files=11
entries=9221 problems=0`, and exits 1 when a problem is open.
