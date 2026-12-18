import type { Quote, Scripture } from '../schema.ts';
import { draftElements } from './fixtures/elements.ts';

/** A band of the charts a chart element is drawn in. */
export type ElementGroup =
  | 'empires'
  | 'beasts'
  | 'churches'
  | 'seals'
  | 'trumpets'
  | 'woes'
  | 'periods'
  | 'sanctuary'
  | 'angels'
  | 'other';

/** A year as a chart element gives it. */
export interface ElementYear {
  readonly year: number;
  readonly era: 'BC' | 'AD';
}

/** One figure of the 1843 or the 1850 chart: what it shows, where, over which years, and why. */
export interface ChartElement {
  readonly id: string;
  readonly charts: ReadonlyArray<'1843' | '1850'>;
  readonly group: ElementGroup;
  readonly title: string;
  readonly scriptures: ReadonlyArray<Scripture>;
  readonly span?: { readonly start: ElementYear; readonly end: ElementYear };
  readonly symbol: string;
  readonly position: string;
  readonly quotes: ReadonlyArray<Quote>;
  readonly depth: {
    readonly line: string;
    readonly paragraph: string;
    readonly argument: ReadonlyArray<string>;
  };
}

/** The chart elements the page draws, and whether they are draft placeholders rather than the charts' own record. */
export interface ChartElements {
  readonly elements: ReadonlyArray<ChartElement>;
  readonly draft: boolean;
}

/** The one place the page reads the chart elements from. */
export const chartElements = (): ChartElements => ({ elements: draftElements, draft: true });
