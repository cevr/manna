import { Option } from 'effect';

/** A paragraph's box and how far its top stands below the top of the panel that scrolls it. */
export interface Place {
  readonly panel: Element;
  readonly box: Element;
  readonly top: number;
}

const topIn = (panel: Element, box: Element) =>
  box.getBoundingClientRect().top - panel.getBoundingClientRect().top;

/**
 * The reader's place in a list of boxes. Scrolled to the panel's end, it is the last box; else the
 * first box whose top stands in the upper half of the panel, else the box that fills the panel
 * from above. None while the list lies lower down, where nothing can arrive above what is read.
 */
export const placeIn = (list: Element): Option.Option<Place> =>
  Option.flatMap(Option.fromNullishOr(list.closest('.reader-panel')), (panel) => {
    const places = [...list.children].map((box) => ({ panel, box, top: topIn(panel, box) }));
    const atEnd =
      panel.scrollTop > 0 && panel.scrollHeight - panel.clientHeight - panel.scrollTop < 2;
    const kept = [
      ...places.slice(-1).filter(() => atEnd),
      ...places.filter(({ top }) => top >= 0 && top <= panel.clientHeight / 2),
      ...places
        .slice(0, places.findLastIndex(({ top }) => top < 0) + 1)
        .slice(-1)
        .filter(({ box, top }) => top + box.getBoundingClientRect().height > 0),
    ];
    return Option.fromUndefinedOr(kept[0]);
  });

/** Scrolls the panel so that a place taken before the boxes changed stands where it stood. */
export const holdPlace = ({ panel, box, top }: Place) => {
  if (!box.isConnected) return;
  panel.scrollTop += topIn(panel, box) - top;
};
