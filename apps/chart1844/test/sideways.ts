import type { Page } from '@playwright/test';

const PIECES = 'button, p, li.abreast-words, svg text, [data-piece]';

/** Every piece of text or control in the box `selector` names that comes whole into its view at no place it scrolls to sideways. */
export const neverWhole = (page: Page, selector: string): Promise<ReadonlyArray<string>> =>
  page.locator(selector).evaluate((box, pieces) => {
    const start = box.scrollLeft;
    const cut = [...box.querySelectorAll(pieces)]
      .filter((el) => el.getBoundingClientRect().width > 0)
      .filter((el) => {
        box.scrollTo({ left: 0, behavior: 'instant' });
        const from = box.getBoundingClientRect().left + box.clientLeft;
        box.scrollTo({ left: el.getBoundingClientRect().left - from - 2, behavior: 'instant' });
        const r = el.getBoundingClientRect();
        return r.left < from - 1 || r.right > from + box.clientWidth + 1;
      })
      .map((el) => (el.textContent ?? '').trim().slice(0, 40));
    box.scrollTo({ left: start, behavior: 'instant' });
    return cut;
  }, PIECES);
