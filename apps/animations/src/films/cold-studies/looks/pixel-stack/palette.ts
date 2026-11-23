/**
 * The pixel look's one palette: seven ramps of three (dark, mid, light) in
 * the paper pilot's colours (walnut soil, ochre, wheat gold, sage, olive,
 * stone grey, linen cream), and five fixed colours (the page, its light, the
 * ink line, a star and the moon). Every pixel of a frame is one of these 26
 * indices; the light of the hour is a swap of the whole table, never a blend
 * per pixel.
 */
export const RAMPS = {
  soil: ['#4a2c1b', '#6e4329', '#93623d'],
  ochre: ['#8f5a2e', '#c28a54', '#e6b783'],
  gold: ['#a5741f', '#d9a53a', '#f4d677'],
  sage: ['#4d5b2c', '#73843d', '#a0ad5c'],
  olive: ['#33402a', '#53633a', '#788551'],
  stone: ['#5e5850', '#8c8578', '#bcb3a1'],
  linen: ['#a8946f', '#d8c7a2', '#f5ebd2'],
} as const;

/** A ramp's name. */
export type Ramp = keyof typeof RAMPS;

/** The ramps in index order. */
export const RAMP_ORDER: ReadonlyArray<Ramp> = [
  'soil',
  'ochre',
  'gold',
  'sage',
  'olive',
  'stone',
  'linen',
];

/** The fixed colours, by day. */
const FIXED = {
  page: '#ecdcc1',
  pageLight: '#f6ead3',
  ink: '#2c1d14',
  star: '#ecdcc1',
  moon: '#ecdcc1',
} as const;

/** A fixed colour's name. */
export type Fixed = keyof typeof FIXED;

const FIXED_ORDER: ReadonlyArray<Fixed> = ['page', 'pageLight', 'ink', 'star', 'moon'];

/** The palette index of a ramp's shade (0 dark, 1 mid, 2 light); 0 is no pixel. */
export const shadeIndex = (ramp: Ramp, shade: number): number =>
  1 + RAMP_ORDER.indexOf(ramp) * 3 + Math.max(0, Math.min(2, shade));

/** The palette index of a fixed colour. */
export const fixedIndex = (name: Fixed): number =>
  1 + RAMP_ORDER.length * 3 + FIXED_ORDER.indexOf(name);

/** How many indices the palette holds, the empty one included. */
export const PALETTE_SIZE = 1 + RAMP_ORDER.length * 3 + FIXED_ORDER.length;

/** Each index one shade darker within its ramp (a cast shadow); a fixed colour keeps itself. */
export const DARKER: Uint8Array = (() => {
  const out = new Uint8Array(PALETTE_SIZE);
  for (let i = 0; i < PALETTE_SIZE; i++) out[i] = i;
  for (const ramp of RAMP_ORDER) {
    out[shadeIndex(ramp, 1)] = shadeIndex(ramp, 0);
    out[shadeIndex(ramp, 2)] = shadeIndex(ramp, 1);
  }
  return out;
})();

/** The colour an index is drawn as under the deepest shadow: a ramp's dark, pressed toward the ink. */
const DEEP = (hex: string): string => mix(hex, FIXED.ink, 0.45);

type Rgb = readonly [number, number, number];

const rgb = (hex: string): Rgb => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];

const hexOf = ([r, g, b]: Rgb): string =>
  `#${[r, g, b]
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

const mix = (a: string, b: string, k: number): string => {
  const x = rgb(a);
  const y = rgb(b);
  return hexOf([x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k]);
};

/** A colour under the moon: darker, its warmth turned to a blue-grey, its light ends kept apart. */
const moonlit = (hex: string): string => {
  const [r, g, b] = rgb(hex);
  const l = 0.3 * r + 0.55 * g + 0.15 * b;
  return hexOf([l * 0.34 + r * 0.1, l * 0.42 + g * 0.1, l * 0.62 + b * 0.12 + 18]);
};

/** A colour at dusk and dawn: a little darker, toward a rose-amber. */
const dusky = (hex: string): string => {
  const [r, g, b] = rgb(hex);
  return hexOf([r * 0.86 + 14, g * 0.7 + 6, b * 0.62 + 18]);
};

/** The day table, as hex, by index (index 0 unused). */
const DAY: ReadonlyArray<string> = [
  '#000000',
  ...RAMP_ORDER.flatMap((r) => RAMPS[r]),
  ...FIXED_ORDER.map((f) => FIXED[f]),
];

/** The night's own fixed colours: a deep navy page, pale stars, the moon. */
const NIGHT_FIXED: Readonly<Record<Fixed, string>> = {
  page: '#1d2340',
  pageLight: '#28305a',
  ink: '#0d0f1e',
  star: '#c9cfe6',
  moon: '#eef0dc',
};

const DUSK_FIXED: Readonly<Record<Fixed, string>> = {
  page: '#d9a98a',
  pageLight: '#e8bf98',
  ink: '#2a1a1c',
  star: '#d9a98a',
  moon: '#f2e2c0',
};

const table = (ramp: (hex: string) => string, fixed: Readonly<Record<Fixed, string>>) => [
  '#000000',
  ...RAMP_ORDER.flatMap((r) => RAMPS[r].map(ramp)),
  ...FIXED_ORDER.map((f) => fixed[f]),
];

/**
 * The light's four tables, day to night: day, the turn (dusk or dawn), deep
 * dusk, and night. A frame takes one whole: the hour changes the way an old
 * game's palette swap did, in steps.
 */
export const TABLES: ReadonlyArray<ReadonlyArray<string>> = [
  DAY,
  table(dusky, DUSK_FIXED),
  table((h) => mix(dusky(h), moonlit(h), 0.6), {
    page: mix(DUSK_FIXED.page, NIGHT_FIXED.page, 0.6),
    pageLight: mix(DUSK_FIXED.pageLight, NIGHT_FIXED.pageLight, 0.6),
    ink: NIGHT_FIXED.ink,
    star: mix(DUSK_FIXED.page, NIGHT_FIXED.star, 0.4),
    moon: NIGHT_FIXED.moon,
  }),
  table(moonlit, NIGHT_FIXED),
];

/** Each table as packed RGBA words (little-endian ABGR), for the frame's pixel buffer. */
export const PACKED: ReadonlyArray<Uint32Array> = TABLES.map((t) => {
  const out = new Uint32Array(PALETTE_SIZE * 2);
  t.forEach((hex, i) => {
    const [r, g, b] = rgb(hex);
    out[i] = (255 << 24) | (b << 16) | (g << 8) | r;
    const [dr, dg, db] = rgb(DEEP(hex));
    out[PALETTE_SIZE + i] = (255 << 24) | (db << 16) | (dg << 8) | dr;
  });
  return out;
});

/** The day table's colours, for a slice strip's nearest match. */
export const DAY_RGB: ReadonlyArray<Rgb> = DAY.map(rgb);
