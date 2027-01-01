import { Option } from 'effect';

/** One of two values: the first when `on`, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** A whole number as SVG wants it, rounded to a tenth of a pixel. */
const n = (value: number) => String(Math.round(value * 10) / 10);

/** A rect on the stage, in CSS pixels from its top left. */
export interface Box {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

/** Where the foxing spots of the paper stand, as shares of the stage: fixed, so the same stain is always in the same place. */
const FOXING = [
  [0.08, 0.18, 0.06],
  [0.31, 0.72, 0.04],
  [0.55, 0.12, 0.05],
  [0.72, 0.58, 0.07],
  [0.9, 0.3, 0.04],
  [0.18, 0.9, 0.05],
  [0.63, 0.88, 0.03],
  [0.42, 0.42, 0.03],
] as const;

/** The ticks of the graduated border along one edge of `length`, every 8 px, every fifth longer. */
const graduation = (length: number) =>
  Array.from({ length: Math.max(0, Math.floor((length - 24) / 8)) }, (_, index) => ({
    at: 12 + index * 8,
    major: index % 5 === 0,
  }));

/**
 * The engraved bar of the chart's scale, `px` long in five alternate black and white parts: not
 * miles but the rule every period is read by, a day for a year (Ezekiel 4:6).
 */
const scaleSvg = (px: number): string => {
  const part = px / 5;
  const parts = Array.from(
    { length: 5 },
    (_, k) =>
      `<rect x="${n(k * part)}" y="0" width="${n(part)}" height="5" class="${choose(k % 2 === 0, 'g-ink', 'g-paper')} g-rule"/>`,
  ).join('');
  return parts;
};

/** A compass rose of `r` at (cx, cy): two rings, the four winds long and the four between short. */
const rose = (cx: number, cy: number, r: number) => {
  const point = (angle: number, long: number, wide: number) => {
    const ax = Math.sin(angle);
    const ay = -Math.cos(angle);
    const tip = [cx + ax * long, cy + ay * long];
    const left = [cx - ay * wide, cy + ax * wide];
    const right = [cx + ay * wide, cy - ax * wide];
    return `<path d="M${n(tip[0] ?? 0)} ${n(tip[1] ?? 0)}L${n(left[0] ?? 0)} ${n(left[1] ?? 0)}L${n(cx)} ${n(cy)}Z" class="g-ink"/><path d="M${n(tip[0] ?? 0)} ${n(tip[1] ?? 0)}L${n(right[0] ?? 0)} ${n(right[1] ?? 0)}L${n(cx)} ${n(cy)}Z" class="g-paper"/>`;
  };
  const winds = [0, 1, 2, 3].map((k) => point((k * Math.PI) / 2, r, r * 0.13)).join('');
  const between = [0, 1, 2, 3]
    .map((k) => point(((k + 0.5) * Math.PI) / 2, r * 0.62, r * 0.1))
    .join('');
  return `<g class="g-rose"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.72)}" class="g-rule"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.78)}" class="g-rule"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.3)}" class="g-rule"/>${between}${winds}</g>`;
};

/**
 * The paper of the stage as an old engraved chart has it, `width` by `height`: foxing, and a
 * ruled and hatched neatline graduated along its edges, as an image in `colours`. It keeps to the
 * margin the drawing never enters, so it lies under nothing; the ornaments inside it are
 * `ornamentsSvg`'s.
 */
export const paperSvg = (width: number, height: number, colours: Colours): string => {
  const foxing = FOXING.map(
    ([x, y, size]) =>
      `<circle cx="${n(x * width)}" cy="${n(y * height)}" r="${n(size * Math.min(width, height) * 1.6)}" class="g-fox"/>`,
  ).join('');
  const across = graduation(width)
    .map(
      ({ at, major }) =>
        `M${n(at)} 9V${choose(major, 3, 6)}M${n(at)} ${n(height - 9)}V${n(height - choose(major, 3, 6))}`,
    )
    .join('');
  const down = graduation(height)
    .map(
      ({ at, major }) =>
        `M9 ${n(at)}H${choose(major, 3, 6)}M${n(width - 9)} ${n(at)}H${n(width - choose(major, 3, 6))}`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="g-paper-sheet" width="${n(width)}" height="${n(height)}" viewBox="0 0 ${n(width)} ${n(height)}" aria-hidden="true">${styleOf(colours)}<defs><radialGradient id="ground-fox"><stop offset="0" class="g-fox-in"/><stop offset="1" class="g-fox-out"/></radialGradient><pattern id="ground-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" class="g-hatch"/></pattern></defs>${foxing}<path d="M3 3H${n(width - 3)}V${n(height - 3)}H3Z M9 9V${n(height - 9)}H${n(width - 9)}V9Z" class="g-band"/><rect x="3" y="3" width="${n(width - 6)}" height="${n(height - 6)}" class="g-rule g-outer"/><rect x="9" y="9" width="${n(width - 18)}" height="${n(height - 18)}" class="g-rule"/><path d="${across}${down}" class="g-tick"/></svg>`;
};

/** The theme's colours the ground is drawn in, read from the page: an image of it cannot read the page's styles. */
export interface Colours {
  readonly ink: string;
  readonly later: string;
  readonly paper: string;
  readonly paper2: string;
}

/** The ground's own style sheet, in `colours`. */
const styleOf = (colours: Colours) => {
  const mix = (share: number) =>
    `color-mix(in srgb, ${colours.ink} ${String(share)}%, transparent)`;
  return `<style>.g-fox{fill:url(#ground-fox)}.g-fox-in{stop-color:${colours.later};stop-opacity:.09}.g-fox-out{stop-color:${colours.later};stop-opacity:0}.g-rhumb{stroke:${mix(13)};stroke-width:.6}.g-minor{stroke-dasharray:3 5}.g-band{fill:url(#ground-hatch);fill-rule:evenodd}.g-hatch{stroke:${mix(34)};stroke-width:.7}.g-rule{fill:none;stroke:${mix(55)};stroke-width:.8}.g-outer{stroke-width:1.4}.g-tick{fill:none;stroke:${mix(55)};stroke-width:.8}.g-ink{fill:${mix(42)}}.g-paper{fill:${colours.paper};stroke:${mix(42)};stroke-width:.6}.g-rose .g-rule{stroke:${mix(40)}}.g-card{fill:color-mix(in srgb, ${colours.paper2} 82%, transparent);stroke:${mix(55)};stroke-width:1.2}</style>`;
};

/** A word of an ornament, set by the page in its own letters over the ornament's drawing. */
export interface Word {
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly italic: boolean;
  readonly tone: 'text' | 'text-2';
  readonly align: 'center' | 'left';
}

/** One of the ornaments that stand inside the neatline, and the rect it takes. */
export interface Ornament {
  readonly kind: 'cartouche' | 'scale' | 'rose';
  readonly box: Box;
}

/** A rhumb line of the rose: from its outer ring out to the first thing drawn in its way. */
export interface Rhumb {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly minor: boolean;
}

/** Where the ornaments stand on a stage, and the rhumb lines of its rose. */
export interface Ornaments {
  readonly width: number;
  readonly height: number;
  readonly placed: ReadonlyArray<Ornament>;
  readonly rhumbs: ReadonlyArray<Rhumb>;
}

/** How far an ornament keeps from anything drawn, and from another ornament. */
export const GAP = 8;

/** The side of a cell of the grid free room is sought on. */
const CELL = 4;

/** The rects of the ornaments at a width, before they are placed. */
const sizesAt = (width: number) => {
  const phone = width < 640;
  const r = choose(phone, 30, 54);
  return {
    phone,
    r,
    cartouche: {
      w: choose(phone, Math.min(300, width - 40), 300) + 4,
      h: choose(phone, 56, 74) + 4,
    },
    scale: { w: Math.max(choose(phone, 110, 180), 136), h: 24 },
    rose: { w: 2 * r, h: 2 * r + 20 },
  };
};

/** Which cells of a grid over `width` by `height` are taken: by a rect of `taken` grown by `GAP`, or by lying outside `room`. */
const gridOf = (width: number, height: number, room: Box, taken: ReadonlyArray<Box>) => {
  const cols = Math.max(1, Math.ceil(width / CELL));
  const rows = Math.max(1, Math.ceil(height / CELL));
  const cells = new Uint8Array(cols * rows);
  const mark = (box: Box, grow: number) => {
    const c0 = Math.max(0, Math.floor((box.x0 - grow) / CELL));
    const c1 = Math.min(cols - 1, Math.floor((box.x1 + grow) / CELL));
    const r0 = Math.max(0, Math.floor((box.y0 - grow) / CELL));
    const r1 = Math.min(rows - 1, Math.floor((box.y1 + grow) / CELL));
    for (let row = r0; row <= r1; row += 1) cells.fill(1, row * cols + c0, row * cols + c1 + 1);
  };
  for (let row = 0; row < rows; row += 1)
    for (let col = 0; col < cols; col += 1) {
      const inside =
        col * CELL >= room.x0 &&
        (col + 1) * CELL <= room.x1 &&
        row * CELL >= room.y0 &&
        (row + 1) * CELL <= room.y1;
      if (!inside) cells[row * cols + col] = 1;
    }
  for (const box of taken) mark(box, GAP);
  const sums = new Float64Array((cols + 1) * (rows + 1));
  for (let row = 0; row < rows; row += 1)
    for (let col = 0; col < cols; col += 1)
      sums[(row + 1) * (cols + 1) + col + 1] =
        (cells[row * cols + col] ?? 0) +
        (sums[row * (cols + 1) + col + 1] ?? 0) +
        (sums[(row + 1) * (cols + 1) + col] ?? 0) -
        (sums[row * (cols + 1) + col] ?? 0);
  const at = (row: number, col: number) => sums[row * (cols + 1) + col] ?? 0;
  return {
    cols,
    rows,
    taken: (x: number, y: number) => {
      const col = Math.floor(x / CELL);
      const row = Math.floor(y / CELL);
      if (col < 0 || row < 0 || col >= cols || row >= rows) return true;
      return cells[row * cols + col] === 1;
    },
    free: (box: Box) => {
      const c0 = Math.floor(box.x0 / CELL);
      const c1 = Math.ceil(box.x1 / CELL);
      const r0 = Math.floor(box.y0 / CELL);
      const r1 = Math.ceil(box.y1 / CELL);
      if (c0 < 0 || r0 < 0 || c1 > cols || r1 > rows) return false;
      return at(r1, c1) - at(r0, c1) - at(r1, c0) + at(r0, c0) === 0;
    },
  };
};

/** The free rect of `w` by `h` nearest the point (`ax`, `ay`) by the corner `corner` names, if any. */
const nearest = (
  grid: ReturnType<typeof gridOf>,
  size: { readonly w: number; readonly h: number },
  ax: number,
  ay: number,
  corner: { readonly right: boolean; readonly bottom: boolean },
): Option.Option<Box> => {
  let best = Option.none<Box>();
  let score = Number.POSITIVE_INFINITY;
  for (let row = 0; row * CELL + size.h <= grid.rows * CELL; row += 1)
    for (let col = 0; col * CELL + size.w <= grid.cols * CELL; col += 1) {
      const box = {
        x0: col * CELL,
        y0: row * CELL,
        x1: col * CELL + size.w,
        y1: row * CELL + size.h,
      };
      const d = Math.hypot(
        choose(corner.right, box.x1, box.x0) - ax,
        choose(corner.bottom, box.y1, box.y0) - ay,
      );
      if (d < score && grid.free(box)) {
        best = Option.some(box);
        score = d;
      }
    }
  return best;
};

/**
 * Where the ornaments stand on a stage `width` by `height`: the title cartouche nearest the lower
 * left of `room`, the scale over it, the compass rose nearest the lower right, each only where it
 * keeps `GAP` from every rect of `taken` (the lines, bands and words drawn now) and from the others,
 * and left out where no such room is. The rose's rhumb lines run out to the first thing in their way.
 */
export const ornamentsFor = (
  width: number,
  height: number,
  room: Box,
  taken: ReadonlyArray<Box>,
): Ornaments => {
  const sizes = sizesAt(width);
  const placed: Ornament[] = [];
  const all = () => [...taken, ...placed.map((each) => each.box)];
  const cartouche = nearest(gridOf(width, height, room, all()), sizes.cartouche, room.x0, room.y1, {
    right: false,
    bottom: true,
  });
  for (const box of Option.toArray(cartouche)) placed.push({ kind: 'cartouche', box });
  const scale = nearest(
    gridOf(width, height, room, all()),
    sizes.scale,
    Option.match(cartouche, { onNone: () => room.x0, onSome: (box) => box.x0 }),
    Option.match(cartouche, { onNone: () => room.y1, onSome: (box) => box.y0 - GAP }),
    { right: false, bottom: true },
  );
  for (const box of Option.toArray(scale)) placed.push({ kind: 'scale', box });
  const grid = gridOf(width, height, room, all());
  const rose = nearest(grid, sizes.rose, room.x1, room.y1, { right: true, bottom: true });
  const rhumbs: Rhumb[] = [];
  for (const box of Option.toArray(rose)) {
    placed.push({ kind: 'rose', box });
    const cx = (box.x0 + box.x1) / 2;
    const cy = box.y1 - sizes.r;
    const reach = Math.hypot(width, height);
    for (let k = 0; k < 16; k += 1) {
      const angle = (k * Math.PI) / 8;
      const dx = Math.sin(angle);
      const dy = -Math.cos(angle);
      const from = sizes.r * 0.78;
      let to = from;
      while (to < reach && !grid.taken(cx + dx * (to + 3), cy + dy * (to + 3))) to += 3;
      if (to - from >= 12)
        rhumbs.push({
          x1: cx + dx * from,
          y1: cy + dy * from,
          x2: cx + dx * to,
          y2: cy + dy * to,
          minor: k % 2 === 1,
        });
    }
  }
  return { width, height, placed, rhumbs };
};

/** The ornaments `ornamentsFor` placed, as an image in `colours`, faint: their words are `wordsOf`'s. */
export const ornamentsSvg = (ornaments: Ornaments, colours: Colours): string => {
  const sizes = sizesAt(ornaments.width);
  const drawn = ornaments.placed.map(({ kind, box }) => {
    if (kind === 'rose') return rose((box.x0 + box.x1) / 2, box.y1 - sizes.r, sizes.r);
    if (kind === 'scale')
      return `<g class="g-scale" transform="translate(${n(box.x0)} ${n(box.y0)})">${scaleSvg(choose(sizes.phone, 110, 180))}</g>`;
    const cw = sizes.cartouche.w - 4;
    const ch = sizes.cartouche.h - 4;
    return `<g class="g-cartouche" transform="translate(${n(box.x0 + 2)} ${n(box.y0 + 2)})"><rect width="${cw}" height="${ch}" class="g-card"/><rect x="5" y="5" width="${cw - 10}" height="${ch - 10}" class="g-rule"/><circle cx="5" cy="5" r="7" class="g-rule"/><circle cx="${cw - 5}" cy="5" r="7" class="g-rule"/><circle cx="5" cy="${ch - 5}" r="7" class="g-rule"/><circle cx="${cw - 5}" cy="${ch - 5}" r="7" class="g-rule"/></g>`;
  });
  const rhumbs = ornaments.rhumbs
    .map(
      (line) =>
        `<line x1="${n(line.x1)}" y1="${n(line.y1)}" x2="${n(line.x2)}" y2="${n(line.y2)}" class="g-rhumb${choose(line.minor, ' g-minor', '')}"/>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="g-ornaments" width="${n(ornaments.width)}" height="${n(ornaments.height)}" viewBox="0 0 ${n(ornaments.width)} ${n(ornaments.height)}" aria-hidden="true">${styleOf(colours)}<g class="g-rhumbs">${rhumbs}</g>${drawn.join('')}</svg>`;
};

/** The words of the ornaments `ornamentsFor` placed: the cartouche's title, the scale's rule, the rose's north. */
export const wordsOf = (ornaments: Ornaments): ReadonlyArray<Word> => {
  const sizes = sizesAt(ornaments.width);
  return ornaments.placed.flatMap(({ kind, box }): ReadonlyArray<Word> => {
    if (kind === 'rose')
      return [
        {
          text: 'N',
          x: (box.x0 + box.x1) / 2,
          y: box.y1 - 2 * sizes.r - 6,
          size: 14,
          italic: false,
          tone: 'text-2',
          align: 'center',
        },
      ];
    if (kind === 'scale')
      return [
        {
          text: 'Scale: a day for a year',
          x: box.x0,
          y: box.y0 + 19,
          size: 12,
          italic: true,
          tone: 'text-2',
          align: 'left',
        },
      ];
    const middle = box.x0 + sizes.cartouche.w / 2;
    return [
      {
        text: 'A Chart of the Prophetic Periods',
        x: middle,
        y: box.y0 + 2 + choose(sizes.phone, 25, 31),
        size: choose(sizes.phone, 15, 19),
        italic: false,
        tone: 'text',
        align: 'center',
      },
      {
        text: 'as Miller and Snow reckoned them to 1843 and 1844',
        x: middle,
        y: box.y0 + 2 + choose(sizes.phone, 42, 53),
        size: choose(sizes.phone, 12, 13),
        italic: true,
        tone: 'text-2',
        align: 'center',
      },
    ];
  });
};
