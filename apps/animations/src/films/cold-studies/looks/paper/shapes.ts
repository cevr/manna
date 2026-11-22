import * as P2 from './vendor/lib/paperkit-2d.js';

/** A closed outline in a card's own units: x across, y up from its fold line. */
export type Pts = Array<[number, number]>;

/** An ellipse about (cx, cy). */
export const ell = (cx: number, cy: number, rx: number, ry: number, n = 28): Pts =>
  Array.from({ length: n }, (_, i): [number, number] => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });

/** A mound with a flat base (bushes, rocks, tufts): papercraft's own. */
export const mound = (rnd: P2.Rnd, w: number, h: number, lobes = 7, depth = 0.18): Pts =>
  P2.roughen(P2.shape.mound(rnd, { w, h, lobes, depth }), rnd);

/** A row of stones: a low wall `w` long and `h` high, its top bumped stone by stone. */
export const wallRow = (rnd: P2.Rnd, w: number, h: number, stones: number): Pts => {
  const top: Pts = [];
  for (let i = 0; i <= stones * 4; i++) {
    const x = w / 2 - (i / (stones * 4)) * w;
    const k = i % 4;
    const bump = k === 0 ? 0 : Math.sin((k / 4) * Math.PI) * h * 0.12;
    top.push([x, h * (0.9 + rnd() * 0.06) + bump]);
  }
  return [[-w / 2, 0], [w / 2, 0], ...top];
};

/** A long leaf from (x, y) along angle `a` (radians from +x), `L` long, `wf` its half-width over its length. */
export const blade = (x: number, y: number, L: number, a: number, wf = 0.12, bend = 0.25): Pts => {
  const n = 14;
  const mid: Array<readonly [number, number, number, number]> = [];
  let px = x;
  let py = y;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const ang = a + bend * t;
    const w = L * wf * Math.sin(Math.PI * Math.min(1, 0.5 + t * 0.55)) * (1 - t * 0.85);
    mid.push([px, py, ang, w]);
    px += (Math.cos(ang) * L) / n;
    py += (Math.sin(ang) * L) / n;
  }
  const left = mid.map(([mx, my, ang, w]): [number, number] => [
    mx - Math.sin(ang) * w,
    my + Math.cos(ang) * w,
  ]);
  const right = mid.map(([mx, my, ang, w]): [number, number] => [
    mx + Math.sin(ang) * w,
    my - Math.cos(ang) * w,
  ]);
  return [...right, ...left.reverse()];
};

/**
 * A fan of leaves from one base on the fold line, left to right: each leaf
 * `[length, angle, bend]`, `wf` its half-width over its length; one die-cut
 * outline traced round their union, so the leaves never cut holes where they
 * cross.
 */
export const fan = (
  leaves: ReadonlyArray<readonly [number, number, number]>,
  { wf = 0.1, base = 0.12 }: { wf?: number; base?: number } = {},
): Pts => {
  const outlines = leaves.map(([L, a, bend], li) =>
    blade(
      leaves.length === 1 ? 0 : -base / 2 + (li / (leaves.length - 1)) * base,
      0,
      L,
      a,
      wf,
      bend,
    ),
  );
  const all = outlines.flat();
  const reach = Math.max(...all.map(([x]) => Math.abs(x)));
  const top = Math.max(...all.map(([, y]) => y));
  return P2.fromDrawing(
    (g) => {
      for (const o of outlines) P2.draw2.poly(g, o);
      g.fillRect(-base, 0, base * 2, 0.06);
    },
    { w: reach * 2 + 0.2, h: top + 0.1, res: 120, name: 'leaf fan' },
  );
};
