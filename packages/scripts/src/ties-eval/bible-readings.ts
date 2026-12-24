/** The teaching files of his Bible Readings series (`series: bible-readings` in their headers):
 *  the 1889 Bible Readings for the Home Circle, a book of the pioneer index, covers their subjects,
 *  so a hit on their items may show only that the book his notes follow is indexed. */
const BIBLE_READINGS = new Set([
  'packages/cli/outputs/teachings/great-controversy/reading-102-origin-history-destiny-of-satan.md',
  'packages/cli/outputs/teachings/state-of-the-dead/reading-105-the-two-resurrections.md',
  'packages/cli/outputs/teachings/great-controversy/reading-115-the-ministration-of-good-angels.md',
]);

/** The rows drawn from any other teaching. */
const withoutBibleReadings = <Row extends { readonly file: string }>(
  rows: readonly Row[],
): readonly Row[] => rows.filter((row) => !BIBLE_READINGS.has(row.file));

/** A table printed twice over the same ranks: whole, then without his Bible Readings teachings. */
export const bothReadings = <Row extends { readonly file: string }>(
  rows: readonly Row[],
  table: (rows: readonly Row[]) => readonly string[],
): readonly string[] => {
  const others = withoutBibleReadings(rows);
  return [
    ...table(rows),
    `\n[the same ranks without the three Bible Readings teachings: ${others.length} of ${rows.length} rows]`,
    ...table(others),
  ];
};
