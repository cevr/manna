/* oxlint-disable effect/noTernary, effect/noNullish, effect/noGlobals -- a host adapter: it reads the DOM's boxes each frame and writes an SVG's paths, as stage.ts does (.oxlintrc.json). */

/** Where the stage puts a moment of time, on a record's line or on the ruler. */
export type Locate = (t: number, id?: string) => { readonly x: number; readonly y: number };

/** The drawn lines that tie a scene's numbers to the axis and to the chart. */
export interface Leaders {
  /** Ties the figures of `scene` (`[data-at]`) to the axis, and its `[data-to-chart]` figure to its `.scene-detail`. */
  readonly tie: (scene: HTMLElement | undefined, id: string) => void;
  readonly destroy: () => void;
}

const NS = 'http://www.w3.org/2000/svg';

/** A leader along right-angled runs through `points`, each corner rounded. */
const route = (points: ReadonlyArray<readonly [number, number]>) => {
  const [first] = points;
  if (first === undefined) return '';
  let d = `M${first[0].toFixed(1)} ${first[1].toFixed(1)}`;
  for (let index = 1; index < points.length; index += 1) {
    const [x, y] = points[index] ?? first;
    const next = points[index + 1];
    if (next === undefined) {
      d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
      continue;
    }
    const [px, py] = points[index - 1] ?? first;
    const r = Math.min(8, Math.hypot(x - px, y - py) / 2, Math.hypot(next[0] - x, next[1] - y) / 2);
    const inX = x - Math.sign(x - px) * r;
    const inY = y - Math.sign(y - py) * r;
    const outX = x + Math.sign(next[0] - x) * r;
    const outY = y + Math.sign(next[1] - y) * r;
    d += ` L${inX.toFixed(1)} ${inY.toFixed(1)} Q${x.toFixed(1)} ${y.toFixed(1)} ${outX.toFixed(1)} ${outY.toFixed(1)}`;
  }
  return d;
};

/** An engraver's leader from a figure to its point: level out of the figure, a rounded elbow, then straight to the point. */
const curve = (x0: number, y0: number, x1: number, y1: number) => {
  const r = Math.min(10, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2);
  const sx = Math.sign(x1 - x0) || 1;
  const sy = Math.sign(y1 - y0) || 1;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} H${(x1 - sx * r).toFixed(1)} Q${x1.toFixed(1)} ${y0.toFixed(1)} ${x1.toFixed(1)} ${(y0 + sy * r).toFixed(1)} V${y1.toFixed(1)}`;
};

/**
 * Mounts the leaders on `svg`, a layer over the whole page: each frame while a scene is tied,
 * each figure is joined to where the stage (`stage`, the element the axis is drawn in) puts its year.
 */
export const mountLeaders = (
  svg: SVGSVGElement,
  stage: HTMLElement,
  locate: () => Locate | undefined,
): Leaders => {
  let scene: HTMLElement | undefined;
  let record = '';
  let raf = 0;
  const paths = new Map<string, SVGPathElement>();
  const dots = new Map<string, SVGCircleElement>();

  const pathFor = (key: string, kind: string) => {
    const found = paths.get(key);
    if (found !== undefined) return found;
    const made = document.createElementNS(NS, 'path');
    made.setAttribute('class', `leader leader-${kind}`);
    made.setAttribute('pathLength', '1');
    svg.append(made);
    paths.set(key, made);
    return made;
  };
  const dotFor = (key: string) => {
    const found = dots.get(key);
    if (found !== undefined) return found;
    const made = document.createElementNS(NS, 'circle');
    made.setAttribute('class', 'leader-dot');
    made.setAttribute('r', '3.2');
    svg.append(made);
    dots.set(key, made);
    return made;
  };

  /**
   * The column, at `from` or left of it, a leader runs down from `top` to `bottom` beside the
   * scene's words: the first that meets no word or control of `shown` on the way.
   */
  const gutterOf = (shown: HTMLElement, from: number, top: number, bottom: number) => {
    const words = [
      ...shown.querySelectorAll<HTMLElement>(
        'p, li, dd, dt, td, th, h2, h3, button, figcaption, blockquote, span',
      ),
    ]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.bottom > top && r.top < bottom);
    const tries = Array.from(
      { length: Math.max(1, Math.ceil((from - 2) / 3)) },
      (_, step) => from - step * 3,
    );
    return (
      tries.find((x) => !words.some((r) => r.left < x + 1.5 && r.right > x - 1.5)) ??
      Math.max(2, from)
    );
  };

  /** The boxes of the names the drawing shows, which a leader's run down to its point passes beside. */
  const namesShown = () =>
    [...stage.querySelectorAll<HTMLElement>('.lbl')]
      .filter((el) => el.style.opacity !== '0' && getComputedStyle(el).visibility !== 'hidden')
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0);

  /**
   * The column a leader runs down from `rail` to its point (`x1`, `y1`): the nearest to `x1` whose
   * run, and whose last level step along the line to the point, meets none of `names`.
   */
  const descentOf = (names: ReadonlyArray<DOMRect>, x1: number, y1: number, rail: number) => {
    const meets = (left: number, right: number, top: number, bottom: number) =>
      names.some((r) => r.right > left && r.left < right && r.bottom > top && r.top < bottom);
    const clear = (x: number) =>
      !meets(x - 1.5, x + 1.5, Math.min(rail, y1), Math.max(rail, y1) - 3) &&
      !meets(Math.min(x, x1), Math.max(x, x1), y1 - 1.5, y1 + 1.5);
    const tries = Array.from(
      { length: 121 },
      (_, step) => x1 + Math.ceil(step / 2) * 3 * (step % 2 === 0 ? 1 : -1),
    );
    return tries.find(clear) ?? x1;
  };

  const tieFigures = (shown: HTMLElement, at: Locate, origin: DOMRect, seen: Set<string>) => {
    const names = namesShown();
    const column = shown.querySelector<HTMLElement>('.scene-sum')?.getBoundingClientRect();
    const body = shown.querySelector<HTMLElement>('.scene-body')?.getBoundingClientRect();
    if (column === undefined || body === undefined) return;
    shown.querySelectorAll<HTMLElement>('[data-at]').forEach((figure, index) => {
      const t = Number(figure.dataset['at']);
      const box = figure.getBoundingClientRect();
      if (!Number.isFinite(t) || box.width === 0) return;
      const point = at(t, record);
      const x1 = origin.left + point.x;
      const y1 = origin.top + point.y;
      const x0 = box.left - 4;
      const y0 = box.top + box.height * 0.56;
      const gutter = gutterOf(shown, column.left - 8 - index * 4, y0, body.bottom + 5 + index * 5);
      const rail = body.bottom + 5 + index * 5;
      const inDrawing =
        x1 >= origin.left && x1 <= origin.right && y1 > rail + 4 && y1 <= origin.bottom;
      if (!inDrawing) return;
      const down = descentOf(names, x1, y1, rail);
      const key = `axis-${String(index)}`;
      seen.add(key);
      const path = pathFor(key, 'axis');
      path.setAttribute(
        'd',
        route([
          [x0, y0],
          [gutter, y0],
          [gutter, rail],
          [down, rail],
          [down, y1],
          [x1, y1],
        ]),
      );
      path.style.setProperty('--i', String(index));
      const dot = dotFor(key);
      dot.setAttribute('cx', x1.toFixed(1));
      dot.setAttribute('cy', y1.toFixed(1));
      dot.style.setProperty('--i', String(index));
    });
  };

  const tieChart = (shown: HTMLElement, seen: Set<string>) => {
    const a = shown.querySelector<HTMLElement>('[data-to-chart]')?.getBoundingClientRect();
    const b = shown.querySelector<HTMLElement>('.scene-detail-crop')?.getBoundingClientRect();
    if (a === undefined || b === undefined || a.width === 0 || b.width === 0) return;
    seen.add('chart');
    const below = b.top > a.bottom;
    const x0 = below ? a.left + 12 : a.right + 6;
    const y0 = below ? a.bottom + 2 : a.top + a.height / 2;
    const x1 = below ? b.left + 18 : b.left - 4;
    const y1 = below ? b.top - 4 : b.top + b.height / 2;
    pathFor('chart', 'chart').setAttribute('d', curve(x0, y0, x1, y1));
  };

  const sweep = <E extends Element>(made: Map<string, E>, seen: Set<string>) => {
    for (const [key, element] of made) {
      if (seen.has(key)) continue;
      element.remove();
      made.delete(key);
    }
  };

  const frame = () => {
    raf = 0;
    const at = locate();
    const seen = new Set<string>();
    if (scene !== undefined && at !== undefined && scene.dataset['active'] === 'yes') {
      tieFigures(scene, at, stage.getBoundingClientRect(), seen);
      tieChart(scene, seen);
    }
    sweep(paths, seen);
    sweep(dots, seen);
    if (scene !== undefined) raf = requestAnimationFrame(frame);
  };

  return {
    tie: (next, id) => {
      scene = next;
      record = id;
      if (raf === 0) raf = requestAnimationFrame(frame);
    },
    destroy: () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      svg.replaceChildren();
    },
  };
};

/** A red thread drawn after `delay` ms from a point on the chart to where `to` puts the element's start on the axis; it fades and leaves. */
export const drawThread = (
  svg: SVGSVGElement,
  from: { readonly x: number; readonly y: number },
  to: () => { readonly x: number; readonly y: number },
  delay: number,
) => {
  setTimeout(() => {
    const end = to();
    const mid = (from.y + end.y) / 2;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('class', 'thread');
    path.setAttribute('pathLength', '1');
    path.setAttribute(
      'd',
      `M${String(from.x)} ${String(from.y)} C${String(from.x)} ${String(mid)}, ${String(end.x)} ${String(mid)}, ${String(end.x)} ${String(end.y)}`,
    );
    svg.append(path);
    setTimeout(() => path.remove(), 2400);
  }, delay);
};
