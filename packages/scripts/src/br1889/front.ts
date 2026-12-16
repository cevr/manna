/**
 * The leaves before the contents: the title page and its back, transcribed
 * by hand from copy A's first two scanned pages (their capitals and the
 * engraved lettering defeat OCR), and the preface from tesseract's reading
 * of the next two. They stand on page 1, the first page the book numbers.
 */

import type { LocalParagraph } from '@manna/core/local-book';

import { cleanText, joinLines, restoreDropCap } from './transcribe.ts';

/** The title page and the copyright on its back, as printed. */
export const TITLE_PAGES: readonly LocalParagraph[] = [
  { page: 1, kind: 'heading', level: 1, text: 'Bible Readings for the Home Circle' },
  {
    page: 1,
    kind: 'paragraph',
    text: 'Comprising one hundred and sixty-two readings for public and private study, in which are answered over twenty-eight hundred questions on religious topics, contributed by more than a score of Bible students.',
  },
  { page: 1, kind: 'paragraph', text: 'To which is added The Game of Life: A Pictorial Allegory.' },
  {
    page: 1,
    kind: 'paragraph',
    text: 'Review and Herald Publishing Co., Battle Creek, Mich.; Chicago, Ill.; Toronto, Ontario.',
  },
  { page: 1, kind: 'paragraph', text: '1889.' },
  {
    page: 1,
    kind: 'paragraph',
    text: 'Copyrighted 1888, by Review and Herald. All rights reserved.',
  },
  {
    page: 1,
    kind: 'paragraph',
    text: 'Review and Herald, Engravers, Printers, Electrotypers, Binders.',
  },
];

/** The preface's paragraphs from its two pages' OCR, the running head and
 *  folio dropped and its drop capital restored. */
export const prefaceOf = (
  pages: readonly string[],
  vocabulary: ReadonlyMap<string, number>,
): readonly LocalParagraph[] => {
  const lines = pages
    .flatMap((text) => text.split('\n'))
    .map((line) => line.trim())
    .filter((line) => !/^(?:\[?[ivxlj]+\]?\s*PREFACE\.?|\[[ivxlj]+\]|PUBLISHERS\.)$/i.test(line));
  const blocks: string[][] = [[]];
  for (const line of lines) {
    if (line.length === 0) blocks.push([]);
    else blocks.at(-1)?.push(line);
  }
  const paragraphs = blocks.filter((block) => block.length > 0);
  const joined: string[][] = [];
  for (const block of paragraphs) {
    const last = joined.at(-1);
    if (last && /^[a-z.]/.test(block[0] ?? ''))
      last.push(...block.map((line) => line.replace(/^\.\s*/, '')));
    else if (last && !/[.?!”]$/.test(last.at(-1) ?? '')) last.push(...block);
    else joined.push([...block]);
  }
  return [
    { page: 1, kind: 'heading', level: 2, text: 'Preface' },
    ...joined.map((block, index): LocalParagraph => {
      const text = cleanText(joinLines(block));
      if (index === 0)
        return { page: 1, kind: 'paragraph', text: restoreDropCap(text, vocabulary) };
      return { page: 1, kind: 'paragraph', text };
    }),
    { page: 1, kind: 'paragraph', text: 'Publishers.' },
  ];
};
