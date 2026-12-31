/* oxlint-disable effect/noAsyncFunction, effect/noTernary, effect/noNullish, effect/noNewPromise -- a browser harness, a host boundary: it reads the boxes Chromium lays out, which answer with null, through Playwright's promises. */

import type { Page } from '@playwright/test';

/**
 * Waits until the drawing has stopped moving, brings every finite animation and transition to its
 * end, and lets two frames pass: the leaders are drawn each frame past the names as they stood, so
 * they follow the names' last move a frame later.
 */
export const quiet = async (page: Page) => {
  const still = () =>
    page.waitForFunction(
      () =>
        (window as unknown as { __chart1844?: { still: () => boolean } }).__chart1844?.still() ===
        true,
    );
  await still();
  await page.evaluate(async () => {
    await document.fonts.ready;
    const finite = document
      .getAnimations()
      .filter((animation) => Number.isFinite(animation.effect?.getComputedTiming().endTime ?? 0));
    for (const animation of finite) animation.finish();
    await Promise.all(finite.map((animation) => animation.finished.catch(() => animation)));
  });
  await still();
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(0)))),
  );
};

/**
 * Every collision on the screen: two boxes of text or controls that cross, neither holding the
 * other (line by line, so words that wrap meet only where their lines do; a line turned a
 * quarter is as thick as its line height across), and every piece of
 * text cut by the screen or by an ancestor that clips it (a box that scrolls cuts nothing: its
 * words are a scroll away, up and down or sideways; so too the screen's top or bottom edge cuts nothing that the page
 * scrolls past it, unless it is held in place, sticky or fixed, over the scroll). A box that a sideways
 * scroller cuts at its edge meets others only by the part the scroller shows. A box its
 * clipping ancestor hides whole (a leaf not turned to, a line scrolled out of the drawing) is not
 * on the screen. A line of
 * text is as tall as its line height (the type's own box can stand taller than the line it sets);
 * the chart's tap areas are left out, unseen over the scan, and so is the engraved ground under
 * the stage (its cartouche, scale and rose), which every name and box covers with its own paper. What stands wholly behind a card drawn
 * over the page (`data-cover`, the opening's) is not on the screen. A drawn leader or thread may
 * run through no box of text or control.
 */
export const collisions = (page: Page): Promise<ReadonlyArray<string>> =>
  page.evaluate(() => {
    const SLACK = 1;
    const seen = (el: Element) => {
      let shown = 1;
      for (let node: Element | null = el; node !== null; node = node.parentElement) {
        const style = getComputedStyle(node);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        shown *= Number(style.opacity);
      }
      return shown >= 0.15;
    };
    const name = (el: Element) => {
      const text = (el.textContent ?? '').trim().replaceAll(/\s+/g, ' ').slice(0, 28);
      const label = el.getAttribute('aria-label') ?? '';
      const kind = String(el.className).split(' ')[0] ?? '';
      return `${el.tagName.toLowerCase()}.${kind} "${text || label}"`;
    };
    const onScreen = (r: DOMRect) =>
      r.width > 0.5 &&
      r.height > 0.5 &&
      r.right > 0 &&
      r.bottom > 0 &&
      r.left < innerWidth &&
      r.top < innerHeight;
    const turned = (el: Element) => {
      for (let node: Element | null = el; node !== null; node = node.parentElement) {
        const transform = getComputedStyle(node).transform;
        if (transform !== 'none' && Math.abs(new DOMMatrix(transform).b) > 0.5) return true;
      }
      return false;
    };
    const lineOf = (owner: Element, r: DOMRect) => {
      const style = getComputedStyle(owner);
      const size = Number.parseFloat(style.fontSize);
      const line = Number.parseFloat(style.lineHeight) || size * 1.2;
      if (turned(owner)) {
        const across = Math.max(0, (r.width - line) / 2);
        return DOMRect.fromRect({
          x: r.x + across,
          y: r.y,
          width: r.width - across * 2,
          height: r.height,
        });
      }
      const trim = Math.max(0, (r.height - line) / 2);
      return DOMRect.fromRect({
        x: r.x,
        y: r.y + trim,
        width: r.width,
        height: r.height - trim * 2,
      });
    };
    const union = (a: DOMRect, b: DOMRect) =>
      DOMRect.fromRect({
        x: Math.min(a.left, b.left),
        y: Math.min(a.top, b.top),
        width: Math.max(a.right, b.right) - Math.min(a.left, b.left),
        height: Math.max(a.bottom, b.bottom) - Math.min(a.top, b.top),
      });
    const clipperOf = (el: Element) => {
      for (
        let node = el.parentElement;
        node !== null && node !== document.body;
        node = node.parentElement
      ) {
        const style = getComputedStyle(node);
        if (style.overflowX !== 'visible' || style.overflowY !== 'visible') return node;
      }
      return null;
    };
    const shownIn = (el: Element, r: DOMRect) => {
      const clipper = clipperOf(el);
      if (clipper === null) return true;
      const c = clipper.getBoundingClientRect();
      return r.right > c.left && r.left < c.right && r.bottom > c.top && r.top < c.bottom;
    };
    const texts = () => {
      const owners = new Map<Element, DOMRect[]>();
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node !== null; node = walk.nextNode()) {
        const owner = node.parentElement;
        if (owner === null || (node.textContent ?? '').trim() === '') continue;
        if (owner.closest('script, style, [hidden], .stage-ground') !== null || !seen(owner))
          continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of [...range.getClientRects()].filter(
          (each) => onScreen(each) && shownIn(owner, each),
        )) {
          owners.set(owner, [...(owners.get(owner) ?? []), lineOf(owner, r)]);
        }
      }
      return [...owners].map(([el, lines]) => ({
        el,
        lines,
        r: lines.reduce((all, line) => union(all, line)),
        text: true,
      }));
    };
    const controls = () =>
      [...document.querySelectorAll('button, a[href], input, select, summary, [role="button"]')]
        .filter((el) => !el.classList.contains('hotspot') && seen(el))
        .map((el) => ({ el, r: el.getBoundingClientRect(), text: false }))
        .map((piece) => ({ ...piece, lines: [piece.r] }))
        .filter(({ el, r }) => onScreen(r) && shownIn(el, r));
    const outside = (r: DOMRect, c: { left: number; top: number; right: number; bottom: number }) =>
      r.left < c.left - SLACK ||
      r.top < c.top - SLACK ||
      r.right > c.right + SLACK ||
      r.bottom > c.bottom + SLACK;
    /** What a box that scrolls sideways, itself within the screen, shows of a piece in it: the rest is a scroll away. */
    const besideScroll = (el: Element, r: DOMRect) => {
      const clipper = clipperOf(el);
      if (clipper === null) return r;
      const c = clipper.getBoundingClientRect();
      const sideways =
        ['auto', 'scroll'].includes(getComputedStyle(clipper).overflowX) &&
        clipper.scrollWidth > clipper.clientWidth;
      if (!sideways || c.left < -SLACK || c.right > innerWidth + SLACK) return r;
      const left = Math.max(r.left, c.left);
      return DOMRect.fromRect({
        x: left,
        y: r.y,
        width: Math.min(r.right, c.right) - left,
        height: r.height,
      });
    };
    const isStuck = (el: Element, style: CSSStyleDeclaration) => {
      if (style.position !== 'sticky') return false;
      const inset = Number.parseFloat(style.top);
      if (Number.isNaN(inset)) return true;
      let port = el.parentElement;
      while (port !== null && !['auto', 'scroll'].includes(getComputedStyle(port).overflowY))
        port = port.parentElement;
      const edge = port === null ? 0 : port.getBoundingClientRect().top;
      return el.getBoundingClientRect().top <= edge + inset + SLACK;
    };
    const cuts = (whole: { el: Element; r: DOMRect }) => {
      const piece = { el: whole.el, r: besideScroll(whole.el, whole.r) };
      const screen = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
      /** Whether a scroll brings the piece in: only a scroller that stands whole on the screen can. */
      const scrolledAway = (() => {
        if (piece.r.left < -SLACK || piece.r.right > innerWidth + SLACK) return false;
        for (let node = piece.el.parentElement; node !== null; node = node.parentElement) {
          const style = getComputedStyle(node);
          if (style.position === 'fixed' || isStuck(node, style)) return false;
          if (!['auto', 'scroll'].includes(style.overflowY)) continue;
          const box = node.getBoundingClientRect();
          if (box.top >= -SLACK && box.bottom <= innerHeight + SLACK) return true;
        }
        return false;
      })();
      const out =
        outside(piece.r, screen) && !scrolledAway ? [`cut by the screen: ${name(piece.el)}`] : [];
      const clipper = clipperOf(piece.el);
      const scrolls = (node: Element) =>
        ['auto', 'scroll'].includes(getComputedStyle(node).overflowY) ||
        ['auto', 'scroll'].includes(getComputedStyle(node).overflowX);
      if (
        clipper !== null &&
        !scrolls(clipper) &&
        outside(piece.r, clipper.getBoundingClientRect())
      )
        out.push(`cut by ${name(clipper)}: ${name(piece.el)}`);
      return out;
    };
    const meet = (a: DOMRect, b: DOMRect) =>
      Math.min(a.right, b.right) - Math.max(a.left, b.left) > SLACK &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > SLACK;
    const cross = (
      a: { el: Element; lines: ReadonlyArray<DOMRect> },
      b: { el: Element; lines: ReadonlyArray<DOMRect> },
    ) => {
      if (a.el.contains(b.el) || b.el.contains(a.el)) return false;
      return a.lines.some((line) =>
        b.lines.some((other) => meet(besideScroll(a.el, line), besideScroll(b.el, other))),
      );
    };
    const covers = [...document.querySelectorAll('[data-cover]')]
      .filter((el) => seen(el))
      .map((el) => ({ el, r: el.getBoundingClientRect() }));
    const behind = (piece: { el: Element; r: DOMRect }) =>
      covers.some(
        (cover) =>
          !cover.el.contains(piece.el) &&
          piece.r.left >= cover.r.left &&
          piece.r.right <= cover.r.right &&
          piece.r.top >= cover.r.top &&
          piece.r.bottom <= cover.r.bottom,
      );
    const pieces = [...texts(), ...controls()].filter((piece) => !behind(piece));
    const crossings = pieces.flatMap((a, index) =>
      pieces
        .slice(index + 1)
        .filter((b) => cross(a, b))
        .map((b) => `${name(a.el)} on ${name(b.el)}`),
    );
    const through = [
      ...document.querySelectorAll<SVGPathElement>('svg.leaders path, svg.threads path'),
    ]
      .filter((path) => seen(path))
      .flatMap((path) => {
        const matrix = path.getScreenCTM();
        if (matrix === null) return [];
        const length = path.getTotalLength();
        const points = Array.from(
          { length: Math.min(4000, Math.ceil(length / 2) + 1) },
          (_, index) => {
            const along = path.getPointAtLength(
              Math.min(length, (index * length) / Math.min(3999, Math.ceil(length / 2))),
            );
            return new DOMPoint(along.x, along.y).matrixTransform(matrix);
          },
        ).filter(
          (point) =>
            point.x >= 0 && point.y >= 0 && point.x <= innerWidth && point.y <= innerHeight,
        );
        return pieces
          .filter((piece) =>
            piece.lines.some((line) =>
              points.some(
                (point) =>
                  point.x > line.left + SLACK &&
                  point.x < line.right - SLACK &&
                  point.y > line.top + SLACK &&
                  point.y < line.bottom - SLACK,
              ),
            ),
          )
          .map((piece) => `${path.getAttribute('class') ?? 'line'} through ${name(piece.el)}`);
      });
    return [
      ...new Set([...pieces.filter((piece) => piece.text).flatMap(cuts), ...crossings, ...through]),
    ];
  });

/**
 * What keeps the arrival from showing every line and band at once: a named record with no
 * label on the stage (`ids`, every record the chart draws), a label not fully shown, one outside
 * the screen under the masthead, or a label whose centre a tap would not reach (another lies over it).
 */
export const openingFaults = (
  page: Page,
  ids: ReadonlyArray<string>,
): Promise<ReadonlyArray<string>> =>
  page.evaluate((drawn) => {
    const head = document.querySelector('.masthead')?.getBoundingClientRect().bottom ?? 0;
    const faults: string[] = [];
    const shown = new Set<string>();
    for (const el of document.querySelectorAll<HTMLElement>('.lbl-line, .lbl-band')) {
      const name = el.dataset['id'] ?? el.textContent ?? '';
      const opacity = getComputedStyle(el).opacity;
      if (opacity !== '1') {
        faults.push(`not shown (opacity ${opacity}): ${name}`);
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.left < 0 || r.right > innerWidth || r.top < head || r.bottom > innerHeight)
        faults.push(`off the screen: ${name}`);
      if (el.tagName !== 'BUTTON') continue;
      shown.add(name);
      const hit = document
        .elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2)
        ?.closest<HTMLElement>('.lbl');
      if (hit !== el)
        faults.push(
          `a tap on ${name} reaches ${hit?.dataset['id'] ?? hit?.className ?? 'nothing'}`,
        );
    }
    for (const id of drawn) if (!shown.has(id)) faults.push(`no label on the stage: ${id}`);
    return faults;
  }, ids);
