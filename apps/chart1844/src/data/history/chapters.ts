import type { CoverageChapter, HistoryRecord, Mention } from './schema.ts';

/** Where a refcode stands in its work: its page, then its paragraph on the page. */
const placeOf = (ref: string) => {
  const [, page = '-1', paragraph = '0'] = /(\d+)(?:\.(\d+))?$/.exec(ref) ?? [];
  return Number(page) * 10_000 + Number(paragraph);
};

/** A work's chapters that carry a range, each with the places its range runs between. */
const rangesOf = (chapters: ReadonlyArray<CoverageChapter>) => {
  const byWork = new Map<string, Array<{ chapter: CoverageChapter; from: number; to: number }>>();
  for (const chapter of chapters)
    if ('from' in chapter)
      byWork.set(chapter.work, [
        ...(byWork.get(chapter.work) ?? []),
        { chapter, from: placeOf(chapter.from ?? ''), to: placeOf(chapter.to ?? '') },
      ]);
  return byWork;
};

/** The ranges of a work that hold a place: the work's one chapter, or those whose range runs over it. */
const holding = <A extends { readonly from: number; readonly to: number }>(
  ofWork: ReadonlyArray<A>,
  at: number,
): ReadonlyArray<A> => {
  if (ofWork.length === 1) return ofWork;
  return ofWork.filter((range) => range.from <= at && at <= range.to);
};

/** The records each chapter names, every mention with the chapter it lies in, and every mention that lies in no one chapter: a work's one chapter, or the one whose range holds the ref. */
export const recordsByChapter = (
  chapters: ReadonlyArray<CoverageChapter>,
  records: ReadonlyArray<HistoryRecord>,
) => {
  const ranges = rangesOf(chapters);
  const named = new Map(chapters.map((chapter) => [chapter, new Set<string>()]));
  const homes: Array<{ chapter: CoverageChapter; record: string; mention: Mention }> = [];
  const unplaced: string[] = [];
  for (const record of records)
    for (const mention of record.mentions) {
      const ofWork = ranges.get(mention.quote.work) ?? [];
      const found = holding(ofWork, placeOf(mention.quote.ref));
      if (found.length !== 1) unplaced.push(`${record.id} ${mention.quote.ref}`);
      for (const { chapter } of found) {
        named.get(chapter)?.add(record.id);
        homes.push({ chapter, record: record.id, mention });
      }
    }
  return { named, homes, unplaced };
};
