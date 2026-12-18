import transcription from '../../sources/charts/1850.transcription.md?raw';
import { For } from '@solidjs/web';

import { chartElements } from '../data/charts/index.ts';
import type { Rect } from './sheet.ts';

/** Each printed item of the 1850 chart by its id, its words as the transcription gives them. */
const items: ReadonlyMap<string, string> = new Map(
  [...transcription.matchAll(/^- (c50-[a-z0-9-]+) \| (.+)$/gm)].map(
    ([, id = '', words = '']) =>
      [id, words.replaceAll(' (reprint, in part)', '').replaceAll(' (reprint)', '')] as const,
  ),
);

/** The words of a printed item, its drawings in square brackets set apart. */
const Words = (props: { readonly text: string }) => (
  <For each={props.text.split(/(\[[^\]]+\])/)}>
    {(part) => {
      if (part.startsWith('[')) return <span class="r50-drawing">{part}</span>;
      return <span>{part}</span>;
    }}
  </For>
);

const placed = chartElements.flatMap((element) =>
  element.placements
    .filter((placement) => placement.chart === '1850')
    .map((placement) => ({ group: element.group, box: placement.box, ids: placement.items })),
);

/** Each placement of the 1850 chart with the items no placement before it has set: every item is set once. */
const boxes = placed.flatMap((each, index) => {
  const before = new Set(placed.slice(0, index).flatMap((earlier) => earlier.ids));
  const fresh = each.ids.filter((id) => !before.has(id));
  if (fresh.length === 0) return [];
  return [{ ...each, text: fresh.map((id) => items.get(id) ?? '').join(' ') }];
});

/** How large a box's words are set, in sheet thousandths, so they fill it without running out. */
const sizeOf = (w: number, h: number, chars: number) =>
  Math.max(2.2, Math.min(15, Math.sqrt((w * h) / Math.max(1, chars) / 0.95) * 0.86));

/**
 * The 1850 chart redrawn from its transcription and its boxes: each printed item's words set in
 * the box it is read from. It is not the scan, and says so.
 */
export const Redrawn1850 = (props: { readonly sheet: Rect }) => {
  const w = () => props.sheet.w * 1000;
  return (
    <div
      class="r50"
      aria-hidden="true"
      style={{
        left: `${String(props.sheet.x * 1000)}px`,
        top: `${String(props.sheet.y * 1000)}px`,
        width: `${String(w())}px`,
        height: '1000px',
      }}
    >
      <p class="r50-note">The 1850 chart, redrawn from its transcription: not the scan</p>
      <For each={boxes}>
        {(each) => {
          const bw = each.box.w * w();
          const bh = each.box.h * 1000;
          return (
            <div
              class="r50-box"
              data-group={each.group}
              style={{
                left: `${String(each.box.x * w())}px`,
                top: `${String(each.box.y * 1000)}px`,
                width: `${String(bw)}px`,
                height: `${String(bh)}px`,
                'font-size': `${String(sizeOf(bw, bh, each.text.length))}px`,
              }}
            >
              <Words text={each.text} />
            </div>
          );
        }}
      </For>
    </div>
  );
};
