/**
 * The book's independent citation check: over every paragraph an add wrote,
 * the citations its visible text prints, read by this file's own small
 * pattern and its own table of the Bible's books, are held against the links
 * the add stored (the ScriptureRef nodes in order, and the paragraph's verse
 * rows). It shares no code with the transcription's settling or with the
 * local-book reader, so a fault in either shows here as a difference.
 *
 * Each relative citation the add linked ("verse 3", "chap. 10:37") is held
 * to the chapter the page's own text gives it, read here apart from the
 * transcription's places: the citation that closes the quotation it stands
 * in, else the nearest explicit citation before it in its paragraph (not one
 * closing a list of sources to several books) or in
 * the paragraphs of its question before it; words quoted before or after it
 * that its linked verses hold confirm the link alone. A link to another
 * book or chapter, and a link nothing on the page anchors, are findings; one
 * the reader anchored on a book named in words ("the empire of the Romans …
 * chap. 3") is a class apart.
 *
 * What it cannot see: a wrong verse in the right chapter ("verse 4" read as
 * "verse 9"), a citation's text changed to another real verse with its link
 * moved alike (the reader and the check read the same text, so they agree),
 * an explicit citation before a relative one that the page itself does not
 * mean, and a relative citation left unlinked (counted apart, not failed).
 * Its two blind spots in holding a relative link, with the paragraphs each
 * can affect in the 1889 book (6977 paragraphs, 542 printing a relative
 * citation): a parallel passage its quoted words confirm (Mark 13:8 for
 * Matt. 24:8) is closed where an anchor's own verses hold the words, and
 * open where the anchor's verses do not hold them or no anchor stands: the
 * 462 paragraphs whose relative links words alone confirm; a look that
 * explains a link into any chapter is closed, an explanation with a place
 * explaining a link into that chapter alone: the 22 paragraphs whose
 * relative links a look places (pp.391-394 Daniel 11, pp.422-424
 * Revelation 9).
 *
 * Numbers stand for absence as the verse rows do: book 0 is a citation that
 * names no book (relative or bare) and -1 a name no book has; chapter 0 is
 * no chapter known; verse 0 is a chapter whole.
 */

import type { Database } from 'bun:sqlite';
import { Option, Schema } from 'effect';
import {
  type Verse,
  type StoredParagraph,
  type StoredNode,
  type FindingKind,
  type Finding,
  type HasVerse,
  linksOf,
  overlaps,
  type VerseOf,
  compareParagraph,
  type ReadingsOf,
  checkCitations,
} from './findings.ts';
import {
  EXPLAINED,
  explains,
  type Narrowed,
  NARROWED,
  type Misprint,
  MISPRINTS,
  explanationOf,
} from './explained.ts';

const StoredNodeSchema: Schema.Codec<StoredNode> = Schema.Struct({
  _tag: Schema.String,
  text: Schema.optional(Schema.String),
  title: Schema.optional(Schema.String),
  children: Schema.optional(
    Schema.Array(Schema.suspend((): Schema.Codec<StoredNode> => StoredNodeSchema)),
  ),
});

const NodesJson = Schema.fromJsonString(Schema.Array(StoredNodeSchema));

/** The links stored over the first place a paragraph prints `printed`, and
 *  the verses it holds in their books, as one line. */
const storedOver = (paragraph: StoredParagraph, printed: string): string => {
  const at = paragraph.text.indexOf(printed);
  if (at < 0) return '';
  const over = linksOf(paragraph.nodes, paragraph.text).filter((link) =>
    overlaps(link, { start: at, end: at + printed.length }),
  );
  const books = new Set(over.map((link) => link.title.book));
  const verses = paragraph.verses
    .filter((verse) => books.has(verse.book))
    .map((verse) => `${String(verse.book)}:${String(verse.chapter)}:${String(verse.verse)}`);
  return `${over.map((link) => `${link.titleText} over "${paragraph.text.slice(link.start, link.end)}"`).join('; ')}; verses ${verses.join(', ')}`;
};

const NARROWING: readonly FindingKind[] = [
  'verses differ',
  'link narrower than the print',
  'unequal verses',
];

const ORDINAL =
  /\b(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|\d{1,3}(?:st|nd|rd|th))\s(?:chapter|verse)\b(?:\sof\s(?:the\s)?(?:[1-3]\s)?[A-Z][a-z]+)?/g;

/** The ordinal citations the book prints ("fifth chapter of Daniel"): a
 *  known class the format does not link, counted apart. */
const ordinalsOf = (
  paragraphs: readonly StoredParagraph[],
): readonly { readonly refcode: string; readonly printed: string }[] =>
  paragraphs.flatMap((paragraph) =>
    [...paragraph.text.matchAll(ORDINAL)].map((match) => ({
      refcode: paragraph.refcode,
      printed: match[0],
    })),
  );

/** A book's paragraphs as an add stored them in `db`, in reading order. */
export const readStored = (db: Database, code: string): readonly StoredParagraph[] => {
  const id =
    db
      .query<{ book_id: number }, [string]>('SELECT book_id FROM books WHERE book_code = ?')
      .get(code)?.book_id ?? -1;
  const verses = new Map<string, Verse[]>();
  for (const row of db
    .query<{ ref: string; book: number; chapter: number; verse: number }, [number]>(
      'SELECT para_ref_code AS ref, bible_book AS book, bible_chapter AS chapter, IFNULL(bible_verse, 0) AS verse FROM paragraph_bible_refs WHERE para_book_id = ?',
    )
    .all(id))
    verses.set(row.ref, [
      ...(verses.get(row.ref) ?? []),
      { book: row.book, chapter: row.chapter, verse: row.verse },
    ]);
  const decode = Schema.decodeUnknownSync(NodesJson);
  return db
    .query<
      { ref: string; short: string; page: number; element: string; text: string; nodes: string },
      [number]
    >(
      "SELECT ref_code AS ref, refcode_short AS short, IFNULL(page_number, 0) AS page, IFNULL(element_type, '') AS element, content_text AS text, nodes_json AS nodes FROM paragraphs WHERE book_id = ? ORDER BY puborder",
    )
    .all(id)
    .map((row) => ({
      refcode: row.short,
      page: row.page,
      heading: row.element.startsWith('h'),
      table: row.element === 'table',
      text: row.text,
      nodes: decode(row.nodes),
      verses: verses.get(row.ref) ?? [],
    }));
};

/** Point 6, the citation check: every finding with its paragraph, each the
 *  page explains with why, the ordinals counted apart; it holds when no
 *  finding is unexplained and every explanation still explains one. */
export const citationPoint = (
  db: Database,
  hasVerse: HasVerse,
  verseOf: VerseOf,
  readingsOf: ReadingsOf,
  code = 'BRHC89',
) => {
  const paragraphs = readStored(db, code);
  const findings = checkCitations(paragraphs, hasVerse, verseOf, readingsOf);
  const compared = paragraphs.filter((paragraph) => !paragraph.heading).flatMap(compareParagraph);
  const unequal = findings.filter((finding) => finding.kind === 'unequal verses');
  const why = (finding: Finding) =>
    Option.getOrElse(
      Option.filter(explanationOf(finding), () => finding.kind !== 'unequal verses'),
      () => '',
    );
  const owed = (finding: Finding) =>
    EXPLAINED.some((entry) => entry.owed === true && explains(entry, finding));
  const byRef = new Map(paragraphs.map((paragraph) => [paragraph.refcode, paragraph]));
  const narrows = (entry: Narrowed, finding: Finding) =>
    entry.refcode === finding.refcode &&
    NARROWING.includes(finding.kind) &&
    Option.match(Option.fromNullishOr(byRef.get(finding.refcode)), {
      onNone: () => false,
      onSome: (paragraph) => storedOver(paragraph, entry.printed) === entry.stored,
    });
  const isNarrowed = (finding: Finding) => NARROWED.some((entry) => narrows(entry, finding));
  const misprints = (entry: Misprint, finding: Finding) =>
    entry.refcode === finding.refcode &&
    finding.kind === 'unequal verses' &&
    finding.token.startsWith(entry.printed) &&
    Option.match(Option.fromNullishOr(byRef.get(finding.refcode)), {
      onNone: () => false,
      onSome: (paragraph) => storedOver(paragraph, entry.printed) === '; verses ',
    });
  const isMisprint = (finding: Finding) => MISPRINTS.some((entry) => misprints(entry, finding));
  const left = findings.filter(
    (finding) => finding.kind === 'relative unlinked' && why(finding).length === 0,
  );
  const leftVerses = left.filter((finding) => /^[Vv]erses?\s/.test(finding.token));
  const open = findings.filter(
    (finding) =>
      finding.kind !== 'relative unlinked' &&
      why(finding).length === 0 &&
      !isNarrowed(finding) &&
      !isMisprint(finding) &&
      !owed(finding),
  );
  const narrowed = findings.filter(isNarrowed);
  const wrong = findings.filter(owed);
  const explained = findings.filter((finding) => why(finding).length > 0 && !owed(finding));
  const misprinted = MISPRINTS.filter((entry) =>
    findings.some((finding) => misprints(entry, finding)),
  );
  const kinds = [...new Set(open.map((finding) => finding.kind))].map(
    (kind) => `${kind} ${String(open.filter((finding) => finding.kind === kind).length)}`,
  );
  const ordinals = ordinalsOf(paragraphs);
  const unused = EXPLAINED.filter((entry) => !findings.some((finding) => explains(entry, finding)));
  const unusedNarrowed = NARROWED.filter(
    (entry) => !narrowed.some((finding) => narrows(entry, finding)),
  );
  return {
    title: 'citations, read apart from the reader and held against the stored links',
    ok:
      open.length === 0 &&
      leftVerses.length === 0 &&
      unused.length === 0 &&
      unusedNarrowed.length === 0 &&
      misprinted.length === MISPRINTS.length,
    lines: [
      `${String(paragraphs.length)} paragraphs; findings ${String(open.length)} unexplained (${kinds.join(', ') || 'none'}), ${String(explained.length)} explained by the page, ${String(wrong.length)} known wrong links owed to the reader, ${String(NARROWED.length - unusedNarrowed.length)} links narrowed by the reader, ${String(left.length)} relative citations left unlinked`,
      ...open.map((finding) => `  ${finding.refcode} ${finding.kind}: ${finding.token}`),
      ...explained.map(
        (finding) =>
          `  explained ${finding.refcode} ${finding.kind}: ${finding.token}: ${why(finding)}`,
      ),
      ...unused.map(
        (entry) =>
          `  unused explanation p.${String(entry.page)} ${entry.token ?? ''}: ${entry.why}`,
      ),
      `every citation's printed verses against its stored verses, exactly: ${String(compared.length)} compared, ${String(unequal.length)} unequal (each one listed: unexplained above, or below as owed to the reader, narrowed by it or a misprint naming no verse)`,
      ...unequal.map((finding) => `  ${finding.refcode}: ${finding.token}`),
      `misprint on the page naming no verse: nothing linked (each one keyed by its paragraph and printed form): ${String(misprinted.length)}`,
      ...MISPRINTS.map(
        (entry) =>
          `  ${'unused misprint '.repeat(Number(!misprinted.includes(entry)))}${entry.refcode}: ${entry.printed}: ${entry.why}`,
      ),
      `known wrong links owed to the reader (each one listed; a second one fails the point unless listed): ${String(wrong.length)}`,
      ...wrong.map(
        (finding) => `  ${finding.refcode} ${finding.kind}: ${finding.token}: ${why(finding)}`,
      ),
      `narrowed by the reader: first verse right, span short (each one keyed by its paragraph, its printed form and its stored links): ${String(NARROWED.length - unusedNarrowed.length)}`,
      ...NARROWED.filter((entry) => !unusedNarrowed.includes(entry)).map(
        (entry) => `  ${entry.refcode}: ${entry.printed} → ${entry.stored}`,
      ),
      ...unusedNarrowed.map(
        (entry) => `  unused narrowing ${entry.refcode}: ${entry.printed} → ${entry.stored}`,
      ),
      `relative citations left unlinked, no evidence on the page placing them: ${String(left.length)}`,
      ...left.map((finding) => `  ${finding.refcode}: ${finding.token}`),
      `relative verses among them, which the page's text places (the citation closing their quotation, the one before them, the words they quote, the question before): ${String(leftVerses.length)}`,
      `ordinal citations, a known class the format does not link: ${String(ordinals.length)}`,
      ...ordinals.map((ordinal) => `  ${ordinal.refcode}: ${ordinal.printed}`),
    ],
  };
};
