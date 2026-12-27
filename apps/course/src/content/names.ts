import type { BookId } from './schema.ts';

/** The name each served file goes by: the compiler writes under it and the page asks by it. */
export const fileName = {
  lessons: 'lessons',
  part: (n: number) => `part-${String(n)}`,
  guides: 'guides',
  sheet: (book: BookId, chapter: number) => `sheet-${book}-${String(chapter)}`,
  bookDocument: (book: BookId, id: string) => `document-${book}-${id}`,
  decisions: 'decisions',
  research: 'research',
  researchFile: (id: string) => `research-${id}`,
  visuals: 'visuals',
  plan: 'plan',
} as const;
