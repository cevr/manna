/** One of two values: the first when `on`, else the second. */
const choose = <A>(on: boolean, yes: A, no: A): A => {
  if (on) return yes;
  return no;
};

/** A whole number as SVG wants it, rounded to a tenth of a pixel. */
const n = (value: number) => String(Math.round(value * 10) / 10);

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
 * The engraved scale of the chart, `px` long in five alternate black and white parts: not miles but
 * the rule every period is read by, a day for a year (Ezekiel 4:6).
 */
const scaleSvg = (px: number): string => {
  const part = px / 5;
  const parts = Array.from(
    { length: 5 },
    (_, k) =>
      `<rect x="${n(k * part)}" y="0" width="${n(part)}" height="5" class="${choose(k % 2 === 0, 'g-ink', 'g-paper')} g-rule"/>`,
  ).join('');
  return `${parts}<text x="0" y="19" class="g-scale-text">Scale: a day for a year</text>`;
};

/** A compass rose of `r` at (cx, cy): two rings, the four winds long and the four between short, north marked. */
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
  return `<g class="g-rose"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.72)}" class="g-rule"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.78)}" class="g-rule"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r * 0.3)}" class="g-rule"/>${between}${winds}<text x="${n(cx)}" y="${n(cy - r - 6)}" class="g-north">N</text></g>`;
};

/** The lines that run from a rose to the edges of the stage, every point of sixteen. */
const rhumbs = (cx: number, cy: number, width: number, height: number) => {
  const reach = Math.hypot(width, height);
  return Array.from({ length: 16 }, (_, k) => {
    const angle = (k * Math.PI) / 8;
    return `<line x1="${n(cx)}" y1="${n(cy)}" x2="${n(cx + Math.sin(angle) * reach)}" y2="${n(cy - Math.cos(angle) * reach)}" class="g-rhumb${choose(k % 2 === 1, ' g-minor', '')}"/>`;
  }).join('');
};

/**
 * The ground of the stage as an old engraved chart draws it, `width` by `height`: foxing on the
 * paper, a ruled and hatched neatline graduated along its edges, a compass rose in the lower right
 * with its rhumb lines, and a title cartouche with a scale of years in the lower left. Drawn under
 * every line and word, in the theme's ink, faint.
 */
export const groundSvg = (width: number, height: number): string => {
  const phone = width < 640;
  const r = choose(phone, 30, 54);
  const cx = width - r - choose(phone, 22, 40);
  const cy = height - r - choose(phone, 26, 44);
  const foxing = FOXING.map(
    ([x, y, size]) =>
      `<circle cx="${n(x * width)}" cy="${n(y * height)}" r="${n(size * Math.min(width, height))}" class="g-fox"/>`,
  ).join('');
  const top = graduation(width)
    .map(
      ({ at, major }) =>
        `<line x1="${n(at)}" y1="9" x2="${n(at)}" y2="${choose(major, 3, 6)}" class="g-tick"/><line x1="${n(at)}" y1="${n(height - 9)}" x2="${n(at)}" y2="${n(height - choose(major, 3, 6))}" class="g-tick"/>`,
    )
    .join('');
  const side = graduation(height)
    .map(
      ({ at, major }) =>
        `<line x1="9" y1="${n(at)}" x2="${choose(major, 3, 6)}" y2="${n(at)}" class="g-tick"/><line x1="${n(width - 9)}" y1="${n(at)}" x2="${n(width - choose(major, 3, 6))}" y2="${n(at)}" class="g-tick"/>`,
    )
    .join('');
  const cw = choose(phone, Math.min(300, width - 40), 300);
  const ch = choose(phone, 56, 74);
  const cartouche = `<g class="g-cartouche" transform="translate(${choose(phone, 20, 34)} ${n(height - ch - choose(phone, 24, 40))})"><rect width="${cw}" height="${ch}" class="g-card"/><rect x="5" y="5" width="${cw - 10}" height="${ch - 10}" class="g-rule"/><circle cx="5" cy="5" r="7" class="g-rule"/><circle cx="${cw - 5}" cy="5" r="7" class="g-rule"/><circle cx="5" cy="${ch - 5}" r="7" class="g-rule"/><circle cx="${cw - 5}" cy="${ch - 5}" r="7" class="g-rule"/><text x="${cw / 2}" y="${choose(phone, 25, 31)}" class="g-title">A Chart of the Prophetic Periods</text><text x="${cw / 2}" y="${choose(phone, 42, 53)}" class="g-subtitle">as Miller and Snow reckoned them to 1843 and 1844</text></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(width)}" height="${n(height)}" viewBox="0 0 ${n(width)} ${n(height)}" aria-hidden="true"><defs><pattern id="ground-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" class="g-hatch"/></pattern></defs>${foxing}<g class="g-rhumbs">${rhumbs(cx, cy, width, height)}</g><path d="M3 3H${n(width - 3)}V${n(height - 3)}H3Z M9 9V${n(height - 9)}H${n(width - 9)}V9Z" class="g-band"/><rect x="3" y="3" width="${n(width - 6)}" height="${n(height - 6)}" class="g-rule g-outer"/><rect x="9" y="9" width="${n(width - 18)}" height="${n(height - 18)}" class="g-rule"/>${top}${side}${rose(cx, cy, r)}${cartouche}<g class="g-scale" transform="translate(${choose(phone, 22, 34)} ${n(height - ch - choose(phone, 52, 66))})">${scaleSvg(choose(phone, 110, 180))}</g></svg>`;
};
