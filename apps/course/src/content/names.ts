import type { BookId } from './schema.ts';

/** The name each served file goes by: the compiler writes under it and the page asks by it. */
export const fileName = {
  lessons: 'lessons',
  part: (n: number) => `part-${String(n)}`,
  guides: 'guides',
  sheet: (book: BookId, chapter: number) => `sheet-${book}-${String(chapter)}`,
  bookDocument: (book: BookId, id: string) => `document-${book}-${id}`,
  written: (n: number) => `lesson-${String(n)}`,
  decisions: 'decisions',
  decision: (n: number) => `decision-${String(n)}`,
  research: 'research',
  researchFile: (id: string) => `research-${id}`,
  visuals: 'visuals',
  plan: 'plan',
  readLesson: (n: number) => `read-lesson-${String(n)}`,
  readChapter: (book: BookId, chapter: number) => `read-chapter-${book}-${String(chapter)}`,
  book: (book: BookId) => `book-${book}`,
  note: (id: string) => `note-${id}`,
} as const;
