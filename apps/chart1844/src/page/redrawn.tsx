import { useAtomValue, useRegistry } from '@manna/atom-solid';
import { For, Show } from '@solidjs/web';
import { Option } from 'effect';
import { createMemo } from 'solid-js';

import { busyOf, Waiting } from './arriving.tsx';
import { printed1850, printedAnnouncement } from './bodies-browser.ts';
import { arrivalOf, arrived } from './loader.ts';
import { entries } from './records.ts';
import type { Rect } from './sheet.ts';

/** The words of an item as the redrawing sets them, without the transcription's marks of a reprint. */
const setOf = (words: string) =>
  words.replaceAll(' (reprint, in part)', '').replaceAll(' (reprint)', '');

/** The words of a printed item, its drawings in square brackets set apart. */
const Words = (props: { readonly text: string }) => (
  <For each={props.text.split(/(\[[^\]]+\])/)}>
    {(part) => {
      if (part.startsWith('[')) return <span class="r50-drawing">{part}</span>;
      return <span>{part}</span>;
    }}
  </For>
);

const placed = entries.flatMap((entry) =>
  Option.toArray(entry.element)
    .flatMap(({ group, placements }) => placements.map((each) => ({ ...each, group })))
    .filter((placement) => placement.chart === '1850')
    .map((placement) => ({ group: placement.group, box: placement.box, ids: placement.items })),
);

/** Each placement of the 1850 chart with the items no placement before it has set: every item is set once. */
const fresh1850 = placed.flatMap((each, index) => {
  const before = new Set(placed.slice(0, index).flatMap((earlier) => earlier.ids));
  const fresh = each.ids.filter((id) => !before.has(id));
  if (fresh.length === 0) return [];
  return [{ ...each, ids: fresh }];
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
  const file = useAtomValue(() => printed1850);
  const boxes = createMemo(() =>
    Option.match(arrived(arrivalOf(file(), Option.some)), {
      onNone: () => [],
      onSome: (printed) => {
        const items = new Map(printed);
        return fresh1850.map((each) => ({
          ...each,
          text: each.ids.map((id) => setOf(items.get(id) ?? '')).join(' '),
        }));
      },
    }),
  );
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
      <For each={boxes()}>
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

/** What the chart view's tools say while the 1850 sheet's words are on their way, or when they did not come. */
export const Awaiting1850 = () => {
  const registry = useRegistry();
  const file = useAtomValue(() => printed1850);
  const said = useAtomValue(() => printedAnnouncement);
  const arrival = () => arrivalOf(file(), Option.some);
  return (
    <div class="awaiting-1850" data-awaits aria-busy={busyOf(arrival())}>
      <p class="sources-status" role="status">
        {said()}
      </p>
      <Show when={arrival()._tag !== 'loaded'}>
        <Waiting
          what="the 1850 chart"
          arrival={arrival()}
          again={() => registry.refresh(printed1850)}
        />
      </Show>
    </div>
  );
};
