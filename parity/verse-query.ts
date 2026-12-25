import { BIBLE_BOOK_ALIASES, BIBLE_BOOKS } from '@manna/core/bible';
import type { generator } from './suite.ts';

const aliases = [...BIBLE_BOOK_ALIASES.keys()];
const names = BIBLE_BOOKS.map((b) => b.name);
const GENESIS = { name: 'Genesis', abbreviation: 'Gen', chapters: 50 };

/** The token in one of six spellings: upper case, a full stop, cut short, no
 *  space, or as it is. */
const twisted = (g: ReturnType<typeof generator>, token: string): string => {
  switch (g.next() % 6) {
    case 0:
      return token.toUpperCase();
    case 1:
      return `${token}.`;
    case 2:
      return token.slice(0, Math.max(1, token.length - 1 - (g.next() % 3)));
    case 3:
      return token.replace(' ', '');
    default:
      return token;
  }
};

/** A chapter of the book, or one past its last. */
const chapterOf = (g: ReturnType<typeof generator>, chapters: number): number => {
  if (g.next() % 5 === 0) return chapters + 1;
  return 1 + (g.next() % chapters);
};

/** One generated query: a book in some spelling and a reference form, sometimes
 *  out of range, sometimes plain words (a search). */
export const verseQuery = (g: ReturnType<typeof generator>): string => {
  const kind = g.next() % 12;
  if (kind === 11) return g.pick('faith', 'love', 'grace', 'kingdom of heaven', 'zzqx', 'light');
  const book = BIBLE_BOOKS[g.next() % BIBLE_BOOKS.length] ?? GENESIS;
  const alias = g.pick('gen', ...aliases.slice(1));
  const name = g.pick('Genesis', ...names.slice(1));
  const token = twisted(
    g,
    g.pick(book.name, book.name.toLowerCase(), book.abbreviation, alias, name),
  );
  const chapter = chapterOf(g, book.chapters);
  const verse = 1 + (g.next() % 40);
  const end = verse + (g.next() % 6) - 1;
  const sp = () => g.pick('', ' ', '  ');
  switch (kind % 6) {
    case 0:
      return `${token} ${chapter}:${verse}`;
    case 1:
      return `${token} ${chapter}${sp()}:${sp()}${verse}${sp()}-${sp()}${end}`;
    case 2:
      return `${token} ${chapter}`;
    case 3:
      return `${token} ${chapter}-${Math.min(chapter + (g.next() % 3), book.chapters + (g.next() % 2))}`;
    case 4:
      return `${token}${sp()}${chapter}:${verse}`;
    default:
      return token;
  }
};
