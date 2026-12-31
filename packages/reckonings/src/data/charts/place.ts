import type { Box, ChartId, ChartSum, Placement } from '../../schema.ts';

/** A box from its left and right edges and its top and bottom, as fractions of the chart image. */
export const box = (left: number, right: number, top: number, bottom: number): Box => ({
  x: left,
  y: top,
  w: Number((right - left).toFixed(3)),
  h: Number((bottom - top).toFixed(3)),
});

/** Where an element is drawn on a chart, and the transcription items it covers there. */
export const at = (chart: ChartId, where: Box, ...items: ReadonlyArray<string>): Placement => ({
  chart,
  box: where,
  items,
});

/** A year before the Christian era. */
export const bc = (year: number) => ({ year, era: 'BC' as const });

/** A year of the Christian era. */
export const ad = (year: number) => ({ year, era: 'AD' as const });

/** A sum printed on a chart: from a start, so many years (and days), to an end, by a reckoning. */
export const sum = (
  id: string,
  chart: ChartId,
  printed: string,
  reckoning: ChartSum['reckoning'],
  start: ChartSum['start'],
  years: number,
  end: ChartSum['end'],
  more: { readonly parts?: ChartSum['parts']; readonly days?: number } = {},
): ChartSum => ({
  id,
  chart,
  printed,
  reckoning,
  start,
  years,
  days: more.days ?? 0,
  end,
  parts: more.parts ?? [],
});
