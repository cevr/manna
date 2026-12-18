import { Option } from 'effect';

/** One paragraph of a committed source file: its refcode or verse, its id in the corpus, and its text. */
export interface Paragraph {
  readonly ref: string;
  readonly id: string;
  readonly text: string;
}

const HEADER = /^@ (.+?) \| (\S+) \| \S+$/;

/**
 * The paragraphs of a source file in the form `scripts/pull.ts` writes: a `#` title line,
 * then each paragraph as an `@ <refcode> | <id> | <url>` line followed by its text.
 */
export const paragraphsOf = (file: string): ReadonlyArray<Paragraph> =>
  file.split(/^(?=@ )/m).flatMap((block) => {
    const [first = '', ...rest] = block.split('\n');
    const header = HEADER.exec(first);
    if (!header) return [];
    const [, ref = '', id = ''] = header;
    return [{ ref, id, text: rest.join('\n').trim() }];
  });

/** Text with its spacing made one space and its quotation marks made straight, nothing else changed. */
export const plain = (text: string): string =>
  text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

/** Whether a quotation is word for word, letter for letter, in a paragraph. */
export const quotedIn = (paragraph: string, quote: string): boolean =>
  plain(quote).length > 0 && plain(paragraph).includes(plain(quote));

/**
 * Words in a quotation as `manna check` counts them (every run of letters, digits and
 * apostrophes is a word, so "A. D." is two), which holds a witness quotation to 30.
 */
export const wordCount = (quote: string): number =>
  quote
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

/** The one paragraph of a set a refcode names, or none when no paragraph or more than one has it. */
export const paragraphNamed = (
  paragraphs: ReadonlyArray<Paragraph>,
  ref: string,
): Option.Option<Paragraph> => {
  const found = paragraphs.filter((paragraph) => paragraph.ref === ref);
  if (found.length !== 1) return Option.none();
  return Option.fromUndefinedOr(found[0]);
};

/** The item ids of a chart's transcription checklist, in reading order: each line `- <id> | <as printed>`. */
export const checklistItems = (file: string): ReadonlyArray<string> =>
  file.split('\n').flatMap((line) => {
    const item = /^- (c\d{2}-[\w-]+) \| /.exec(line);
    if (!item) return [];
    return [item[1] ?? ''];
  });
