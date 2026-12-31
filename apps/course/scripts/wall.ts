/* oxlint-disable effect/noGlobals -- a script's entry: it reads the review it draws from its own command line. */

/**
 * Draws the long wall line, Babylon to the new earth, as it stands at one review:
 * `bun scripts/wall.ts 43` writes that lesson's `image-wall.svg` and `image-wall-narrow.svg`. Every review
 * draws from the one file `content/history/wall.json` the entries up to its own, so a later review's
 * entries change no earlier picture. The top of a picture is the whole line to scale; under it is the
 * part the review adds, larger.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Effect, FileSystem, Option, Schema } from 'effect';

import history from '../content/history/wall.json' with { type: 'json' };

const Year = Schema.Struct({ year: Schema.Int, era: Schema.Literals(['BC', 'AD']) });
type Year = typeof Year.Type;

/** What every entry carries: its words, the lesson that taught it and the review that first shows it. */
const Entry = { name: Schema.String, lesson: Schema.Int, review: Schema.Int };

const Wall = Schema.Struct({
  /** The years the dated line runs between. */
  from: Year,
  to: Year,
  /** The bands. One with no `to` runs on, for its end is not taught yet. */
  kingdoms: Schema.Array(
    Schema.Struct({
      ...Entry,
      metal: Schema.Literals(['gold', 'silver', 'brass', 'iron']),
      from: Year,
      to: Schema.optionalKey(Year),
    }),
  ),
  /** The marks, each with its one taught year, and the id of its record in `@manna/reckonings` where it has one. */
  events: Schema.Array(
    Schema.Struct({ ...Entry, at: Year, record: Schema.optionalKey(Schema.String) }),
  ),
  /** What is taught without a year, in its order after the last dated mark. */
  undated: Schema.Array(Schema.Struct(Entry)),
  /** What stands at the far end of the line. */
  end: Schema.Struct(Entry),
});
export type Wall = typeof Wall.Type;

/** The course's wall line, whole. */
export const WALL = Schema.decodeUnknownSync(Wall)(history);

/** The entries `review` shows; one a later review adds under a name already there takes that one's place. */
export const shownAt = <A extends { readonly name: string; readonly review: number }>(
  entries: ReadonlyArray<A>,
  review: number,
): ReadonlyArray<A> => {
  const shown = entries.filter((entry) => entry.review <= review);
  return shown.filter(
    ({ name, review: own }) => !shown.some((other) => other.name === name && other.review > own),
  );
};

/** Where a year stands on the line: A.D. 1 comes straight after 1 B.C. */
export const placeOf = ({ year, era }: Year) => ({ BC: 1 - year, AD: year })[era];

const saidOf = ({ year, era }: Year) =>
  ({ BC: `${String(year)} B.C.`, AD: `A.D. ${String(year)}` })[era];

interface Label {
  readonly at: number;
  readonly height: number;
}

/** The tops of labels that stand each as near its own mark as it can, in order, none over another, from `top` down. */
export const spread = (labels: ReadonlyArray<Label>, top: number, bottom: number) => {
  const down = Arr.scan(labels, { top, end: top }, ({ end }, { at, height }) => {
    const own = Math.max(end, at - height / 2);
    return { top: own, end: own + height };
  }).slice(1);
  return Arr.scanRight(labels, bottom, (limit, { height }) => limit - height)
    .slice(0, -1)
    .map((limit, index) => Math.min(limit, down[index]?.top ?? top));
};

/** `words` in lines of at most `most` letters. */
const wrapped = (words: string, most: number) =>
  Array.from(
    words.matchAll(new RegExp(`(.{1,${String(most)}})(?: |$)`, 'g')),
    ([, line = '']) => line,
  );

const PAPER = '#f7f2e7';
const CARD = '#fffdf7';
const INK = '#2b2a26';
const SOFT = '#5b574c';
const METALS = {
  gold: { fill: '#d9a93f', words: INK },
  silver: { fill: '#c9ced1', words: INK },
  brass: { fill: '#b98147', words: INK },
  iron: { fill: '#737a80', words: '#ffffff' },
} as const;

/** The two sizes a picture is drawn in: the size of its words, the width of its bands and the letters a label's line holds. */
const SIZES = {
  wide: { width: 640, words: 22, bar: 176, letters: 32, tail: 150, scale: 0.98 },
  narrow: { width: 350, words: 17, bar: 108, letters: 18, tail: 130, scale: 1.02 },
} as const;
type Size = keyof typeof SIZES;

const EDGE = 16;
const STRIP = { top: 48, height: 40, end: 62, fade: 60 };

/** Draws the line as it stands at `review`. */
export const drawWall = (wall: Wall, review: number, size: Size) => {
  const { width, words, bar, letters, tail, scale } = SIZES[size];
  const kingdoms = shownAt(wall.kingdoms, review);
  const events = shownAt(wall.events, review).toSorted((a, b) => placeOf(a.at) - placeOf(b.at));
  const undated = shownAt(wall.undated, review);

  const text = (x: number, y: number, said: string, rest = '') =>
    `<text x="${String(x)}" y="${String(y)}" font-size="${String(words)}" fill="${INK}" ${rest}>${said}</text>`;
  const box = (x: number, y: number, w: number, h: number, fill: string, rest = '') =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" ${rest}/>`;
  const OUTLINE = `stroke="${INK}" stroke-width="1.5"`;

  const [start, last] = [placeOf(wall.from), placeOf(wall.to)];
  const dated = width - 2 * EDGE - STRIP.end;
  const across = (place: number) => EDGE + ((place - start) / (last - start)) * dated;

  const added = [
    ...kingdoms
      .filter((each) => each.review === review)
      .flatMap(({ from, to = from }) => [placeOf(from), placeOf(to)]),
    ...events.filter((each) => each.review === review).map(({ at }) => placeOf(at)),
  ];
  const [near, far] = [Math.min(...added), Math.max(...added)];
  const zoomTop = STRIP.top + STRIP.height + 44;
  const top = zoomTop + 2 * words + 18;
  const down = (place: number) => top + (place - near) * scale;
  const foot = down(far);

  const bandAcross = kingdoms.map(({ metal, from, to }) => {
    const left = across(placeOf(from));
    const band = (right: number) =>
      box(left, STRIP.top, right - left, STRIP.height, METALS[metal].fill);
    return Option.match(Option.fromUndefinedOr(to), {
      onSome: (year) => band(across(placeOf(year))),
      onNone: () => {
        const right = across(Math.max(far, placeOf(from)));
        return band(right) + box(right, STRIP.top, STRIP.fade, STRIP.height, 'url(#on)');
      },
    });
  });
  const mountain = width - EDGE - STRIP.end;
  const strip = [
    text(EDGE, 32, 'The whole line', 'font-weight="700"'),
    box(EDGE, STRIP.top, width - 2 * EDGE, STRIP.height, CARD),
    ...bandAcross,
    box(EDGE, STRIP.top, width - 2 * EDGE, STRIP.height, 'none', OUTLINE),
    text(
      (across(far) + STRIP.fade + mountain) / 2,
      STRIP.top + STRIP.height / 2 + words / 3,
      'still empty',
      'text-anchor="middle" font-style="italic"',
    ),
    `<path d="M${String(mountain)} ${String(STRIP.top + STRIP.height)} l20 -28 l9 10 l13 -18 l20 36 Z" fill="#b9b09c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    text(width - EDGE, 32, wall.end.name, 'text-anchor="end"'),
    `<path d="M${across(near).toFixed(1)} ${String(STRIP.top + STRIP.height)} L${String(EDGE)} ${String(zoomTop)} M${across(far).toFixed(1)} ${String(STRIP.top + STRIP.height)} L${String(width - EDGE)} ${String(zoomTop)}" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="6 5"/>`,
  ];

  const left = EDGE + 10;
  const bands = kingdoms
    .filter(({ from, to = wall.to }) => placeOf(from) < far && placeOf(to) > near)
    .flatMap(({ name, metal, from, to = wall.to }) => {
      const [head, end] = [down(Math.max(near, placeOf(from))), down(Math.min(far, placeOf(to)))];
      return [
        box(left, head, bar, end - head, METALS[metal].fill, OUTLINE),
        `<text x="${String(left + bar / 2)}" y="${((head + end) / 2 + words / 3).toFixed(1)}" font-size="${String(words)}" fill="${METALS[metal].words}" font-weight="700" text-anchor="middle">${name}</text>`,
      ];
    });

  const line = words * 1.22;
  const labels = [
    ...events
      .filter(({ at }) => placeOf(at) >= near && placeOf(at) <= far)
      .map(({ name, lesson, at }) => ({ name, lesson, said: saidOf(at), at: down(placeOf(at)) })),
    ...undated.map(({ name, lesson }, index) => ({
      name,
      lesson,
      said: 'No year',
      at: foot + (tail * (index + 1)) / (undated.length + 1),
    })),
  ].map((label) => {
    const lines = wrapped(label.name, letters);
    return { ...label, lines, height: (lines.length + 1) * line + 12 };
  });
  const height = Math.max(
    foot + tail,
    top - words + labels.reduce((sum, label) => sum + label.height, 0),
  );
  const tops = spread(labels, top - words, height);
  const elbow = left + bar + 14;
  const marks = labels.map(({ said, lesson, lines, at, height: own }, index) => {
    const head = tops[index] ?? at;
    const middle = head + own / 2;
    const dash = { true: 'stroke-dasharray="3 5"', false: '' }[`${at > foot}`];
    return [
      `<path d="M${String(left)} ${at.toFixed(1)} H${String(left + bar)} L${String(elbow + 8)} ${middle.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="2" ${dash}/>`,
      text(
        elbow + 16,
        Math.round(head + line),
        `<tspan font-weight="700">${said}</tspan><tspan fill="${SOFT}">, lesson ${String(lesson)}</tspan>`,
      ),
      ...lines.map((said, row) => text(elbow + 16, Math.round(head + line * (row + 2)), said)),
    ].join('');
  });

  const end = height + 14;
  const title = `The long wall line: ${kingdoms.map(({ name }) => name).join(', ')}, an empty part, and the kingdom of Christ`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(width)} ${end.toFixed(0)}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" role="img" aria-labelledby="t"><title id="t">${title}</title>`,
    `<defs><linearGradient id="on"><stop offset="0" stop-color="${METALS.iron.fill}"/><stop offset="1" stop-color="${METALS.iron.fill}" stop-opacity="0"/></linearGradient><linearGradient id="down" x2="0" y2="1"><stop offset="0" stop-color="${METALS.iron.fill}"/><stop offset="1" stop-color="${METALS.iron.fill}" stop-opacity="0"/></linearGradient></defs>`,
    box(0, 0, width, end, PAPER),
    ...strip,
    box(
      EDGE,
      zoomTop,
      width - 2 * EDGE,
      end - zoomTop - 8,
      CARD,
      `stroke="${SOFT}" stroke-width="1.5"`,
    ),
    text(left, zoomTop + words + 8, 'This part, drawn larger', 'font-weight="700"'),
    box(left, foot, bar, tail - 10, 'url(#down)'),
    ...bands,
    ...marks,
    '</svg>\n',
  ].join('\n');
};

/** The files a review's two pictures are written to, from `content/`. */
export const wallFiles = (review: number) => {
  const folder = `lessons/${String(review).padStart(3, '0')}`;
  return [
    { size: 'wide', file: `${folder}/image-wall.svg` },
    { size: 'narrow', file: `${folder}/image-wall-narrow.svg` },
  ] as const;
};

const write = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const content = `${import.meta.dirname}/../content`;
  const review = Number(process.argv[2]);
  yield* Effect.forEach(wallFiles(review), ({ size, file }) =>
    fs.writeFileString(`${content}/${file}`, drawWall(WALL, review, size)),
  );
});

if (import.meta.main) BunRuntime.runMain(write.pipe(Effect.provide(BunServices.layer)));
