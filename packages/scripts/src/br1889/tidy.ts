import { placeOf, type LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';
import { CONTENTS } from './contents.ts';
import { said } from './check.ts';
import { likeness, type PageLine } from './transcribe.ts';

/** A reading's lines with the next reading's headpiece taken off: every
 *  line on the page the next reading's title stands on, before the title
 *  (the plate's lettering, picture and verse, the next reading's first
 *  page opening under its plate), save a quotation and its citation OCR
 *  read above the title (`carried`), which the next reading prints under
 *  its first question. */
export const headpieceOf = (own: readonly PageLine[], titlePage: number, page: number) => {
  const at = own.findIndex((line) => line.page === titlePage && line.page > page);
  if (at < 0) return { kept: own, plate: [], carried: [] };
  const tail = own.slice(at);
  const open = tail.findIndex((line) => /^\W{0,3}[“"‘]{1,2}\s?[A-Z]/.test(line.text));
  const run = quotationFrom(tail, open);
  const carried = run.filter(() => run.some((line) => CITED.test(line.text)));
  return {
    kept: own.slice(0, at),
    plate: tail.filter((line) => !carried.includes(line) && line.text.trim().length > 0),
    carried,
  };
};

/** The lines from `open` to the blank line after it, none when `open`
 *  is -1. */
const quotationFrom = (lines: readonly PageLine[], open: number): readonly PageLine[] => {
  if (open < 0) return [];
  const blank = lines.findIndex((line, index) => index > open && line.text.trim().length === 0);
  if (blank < 0) return lines.slice(open);
  return lines.slice(open, blank);
};

/** A line that cites a chapter and verse ("joy.’? Eccl.2:10, …"). */
const CITED = /\b(?:[1-3I] )?[A-Z][a-z]+\.?\s?\d{1,3}\s?:\s?\d{1,3}/;

/** A reading's lines with the lines carried from before its title set
 *  after its first question. */
export const underFirstQuestion = (
  own: readonly PageLine[],
  carried: readonly PageLine[],
): readonly PageLine[] => {
  if (carried.length === 0) return own;
  const asked = own.findIndex((line) => /\?\s*$/.test(line.text));
  if (asked < 0) return [...carried, ...own];
  return [...own.slice(0, asked + 1), ...carried, ...own.slice(asked + 1)];
};

/** A run of capitals with the page number and specks a running head prints
 *  beside it ("\\WPORTANCE OF PRAYER. 89% -", "FOUR GREAT MONARCHIES. QT"). */
const CAPITAL_RUN = /[A-Z\\][A-Z’'\\]+(?:\s+[A-Z’'.]{2,}){1,7}(?:\s+\d{1,3})?[^A-Za-z0-9“"‘(]*/g;

/** The paragraphs with each running head OCR ran into their text taken out:
 *  a run of capitals that is a reading's title, where a paragraph goes on
 *  over a page and the page's head was read as a line of it (the head with
 *  no number beside it is not page furniture to the layout). */
export const stripRunningHeads = <P extends LocalParagraph>(
  paragraphs: readonly P[],
): readonly P[] =>
  paragraphs.map((paragraph) => {
    if (paragraph.kind === 'heading') return paragraph;
    const text = paragraph.text.replace(CAPITAL_RUN, (run, at: number) => {
      const before = paragraph.text.slice(Math.max(0, at - 24), at);
      if (/reading|[“"‘]\s*$/i.test(before)) return run;
      const head = CONTENTS.some((entry) => likeness(run, entry.title) >= 0.8);
      if (!head) return run;
      return ' '.repeat(Number(at + run.length < paragraph.text.length));
    });
    if (text === paragraph.text || text.replace(/[^A-Za-z]/g, '').length < 8) return paragraph;
    return { ...paragraph, text: text.replace(/\s{2,}/g, ' ').trim() };
  });

/** The paragraphs without a speck standing alone (".", no letter or
 *  digit), nor one that is only a book's name the paragraph before cites ("Prov." after "… troubles.” Prov. 21:23."): the name a
 *  misread copy of the citation left on its own line once the citation was
 *  settled. */
export const dropLoneNames = <P extends LocalParagraph>(paragraphs: readonly P[]): readonly P[] =>
  paragraphs.filter((paragraph, index) => {
    if (!/[A-Za-z0-9]/.test(paragraph.text)) return false;
    const name = /^((?:[1-3] )?[A-Z][a-z]{1,12})\.?$/.exec(paragraph.text.trim())?.[1] ?? '';
    if (paragraph.kind === 'heading' || name.length === 0) return true;
    if (Option.isNone(placeOf(`${name} 1`))) return true;
    return !(paragraphs[index - 1]?.text ?? '').includes(`${name}.`);
  });

/** A paragraph's opening citation and its stop ("Verse 17. The reader …"). */
const CITATION_OPENING =
  /^((?:(?:[1-3] )?[A-Z][a-z]+\.?\s+\d{1,3}(?::\d{1,3})?|[Vv]erses?\s+\d{1,3})(?:\s?[-–,]\s?\d{1,3})*)\.+(?=\s|$)/;

/** The paragraphs with a citation OCR set apart joined to the quotation it
 *  closes: a paragraph that opens with a citation and its stop ("Verse 6.",
 *  "Verse 17. The reader will notice …") after one of its kind that ends on
 *  its quotation's closing mark with no citation; specks after a citation
 *  standing alone ("Verse 21... oan") go. */
export const joinCitationLines = <P extends LocalParagraph>(
  paragraphs: readonly P[],
): readonly P[] =>
  paragraphs.reduce<P[]>((out, paragraph) => {
    const last = out.at(-1);
    const opening = CITATION_OPENING.exec(paragraph.text);
    if (
      !last ||
      !opening ||
      last.kind !== paragraph.kind ||
      (last.kind !== 'answer' && last.kind !== 'note') ||
      !/[”’"]$/.test(last.text)
    ) {
      out.push(paragraph);
      return out;
    }
    const rest = paragraph.text.slice(opening[0].length).trim();
    const text = said(
      /^[^\sA-Za-z]*[a-z]{0,3}$/.test(rest),
      `${opening[1] ?? ''}.`,
      paragraph.text.trim(),
    );
    out[out.length - 1] = { ...last, text: `${last.text} ${text}` };
    return out;
  }, []);
