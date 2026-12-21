import type { CoverageChapter, HistoryRecord } from './schema.ts';

/** Where a refcode stands in its work: its page, then its paragraph on the page. */
const placeOf = (ref: string) => {
  const [, page = '-1', paragraph = '0'] = /(\d+)(?:\.(\d+))?$/.exec(ref) ?? [];
  return Number(page) * 10_000 + Number(paragraph);
};

/** The chapters of the coverage a quotation lies in: its work's one chapter, or those whose range holds its ref. */
export const chaptersOf = (
  chapters: ReadonlyArray<CoverageChapter>,
  work: string,
  ref: string,
): ReadonlyArray<CoverageChapter> => {
  const ofWork = chapters.filter((chapter) => chapter.work === work && 'from' in chapter);
  if (ofWork.length === 1) return ofWork;
  return ofWork.filter(
    (chapter) =>
      placeOf(chapter.from ?? '') <= placeOf(ref) && placeOf(ref) <= placeOf(chapter.to ?? ''),
  );
};

/** The records each chapter names, and every mention that lies in no one chapter. */
export const recordsByChapter = (
  chapters: ReadonlyArray<CoverageChapter>,
  records: ReadonlyArray<HistoryRecord>,
) => {
  const named = new Map(chapters.map((chapter) => [chapter, new Set<string>()]));
  const unplaced: string[] = [];
  for (const record of records)
    for (const mention of record.mentions) {
      const found = chaptersOf(chapters, mention.quote.work, mention.quote.ref);
      if (found.length !== 1) unplaced.push(`${record.id} ${mention.quote.ref}`);
      for (const chapter of found) named.get(chapter)?.add(record.id);
    }
  return { named, unplaced };
};
