/* oxlint-disable effect/noGlobals -- a script's entry: it reads the lesson it draws from its own command line. */

/**
 * Draws Daniel 2, 7, 8 and 11 side by side, a column a chapter and a row a kingdom, as far as one lesson
 * teaches: `bun scripts/side-by-side.ts 44` writes that lesson's `image-side-by-side.svg`, its blank copy
 * `image-blank.svg` and the tall form of each. Every lesson draws from the one file
 * `content/history/side-by-side.json` the entries up to its own, so a later lesson's entries change no earlier
 * picture. A chapter with no entry yet stands as an empty column.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Effect, FileSystem, Option, Schema } from 'effect';

import sideBySide from '../content/history/side-by-side.json' with { type: 'json' };

const INK = '#2b2a26';
const SOFT = '#5b574c';
const PAPER = '#f7f2e7';
const CARD = '#fffdf7';
const METALS = {
  gold: { fill: '#d9a93f', words: INK },
  silver: { fill: '#c9ced1', words: INK },
  brass: { fill: '#b98147', words: INK },
  iron: { fill: '#737a80', words: '#ffffff' },
} as const;

const LEOPARD_HEAD =
  '<path d="M-34 -22 L-30 -44 L-12 -34 Z M34 -22 L30 -44 L12 -34 Z" fill="#c98f3c"/><path d="M-36 -8 Q-34 -38 0 -38 Q34 -38 36 -8 Q34 28 0 40 Q-34 28 -36 -8 Z" fill="#e0ae5c"/><path d="M-16 40 Q-18 12 0 10 Q18 12 16 34 Q0 44 -14 34 Z" fill="#f6ead0" stroke="none"/><path d="M-8 12 H8 L0 21 Z M0 21 V28 M-10 30 Q0 36 10 30" fill="#2b2a26"/><path d="M-20 -24 h1 M-4 -28 h1 M14 -25 h1 M-28 6 h1 M27 6 h1 M-8 -18 h1 M8 -17 h1 M-25 18 h1 M24 18 h1" stroke-width="7"/><path d="M-14 -5 h.1 M14 -5 h.1" stroke-width="10"/>';

/** The drawings a cell may hold, each about its own middle in a box 100 units high. */
export const FIGURES = {
  head: '<g transform="translate(-122 -52) scale(0.405) translate(0 -8)" fill="#d9a93f" stroke-width="5"><path d="M252 96 Q244 150 250 204 L350 204 Q356 150 348 96 Z"/><path d="M262 96 L338 96 Q342 140 334 160 L330 214 Q300 238 270 214 L266 160 Q258 140 262 96 Z"/><path d="M256 40 Q300 28 344 40 L350 98 Q300 86 250 98 Z"/><path fill="none" d="M272 114 Q282 108 292 114 M308 114 Q318 108 328 114 M276 122 H290 M310 122 H324 M300 116 L296 144 H304 M266 154 Q284 162 300 152 Q316 162 334 154 M290 166 H310 M284 176 V214 M300 178 V222 M316 176 V214"/></g>',
  arms: '<g transform="translate(-90 -110) scale(0.3)" fill="#c9ced1" stroke-width="7"><path d="M200 236 Q158 244 150 300 Q140 350 146 400 L150 490 Q146 520 160 532 Q180 534 184 508 L190 400 Q204 350 210 310 Z M400 236 Q442 244 450 300 Q460 350 454 400 L450 490 Q454 520 440 532 Q420 534 416 508 L410 400 Q396 350 390 310 Z M200 236 Q250 214 272 204 L328 204 Q350 214 400 236 Q398 300 380 340 L368 396 Q300 412 232 396 L220 340 Q202 300 200 236 Z"/><path fill="none" d="M300 262 V392 M222 312 Q262 340 300 316 Q338 340 378 312"/></g>',
  thighs:
    '<g transform="translate(-96 -175) scale(0.32)" fill="#b98147" stroke-width="6.5"><path d="M232 396 L368 396 Q372 440 370 470 L394 684 Q300 704 206 684 L230 470 Q228 440 232 396 Z"/><path fill="none" d="M230 468 Q300 484 370 468 M228 492 Q300 508 372 492 M300 502 V696 M264 500 L250 692 M336 500 L350 692 M300 410 V452"/></g>',
  legs: '<g transform="translate(-108 -293) scale(0.36)" fill="#737a80" stroke-width="6"><path d="M238 680 L290 680 Q296 740 286 800 L282 900 L288 948 L196 948 Q198 928 240 900 L236 800 Q224 740 238 680 Z M362 680 L310 680 Q304 740 314 800 L318 900 L312 948 L404 948 Q402 928 360 900 L364 800 Q376 740 362 680 Z"/><path fill="none" d="M244 706 Q264 722 284 706 M356 706 Q336 722 316 706 M261 740 V880 M339 740 V880"/></g>',
  lion: `<path d="M-14 12 Q-26 -44 -52 -46 Q-52 -30 -46 -22 Q-52 -18 -50 -8 Q-54 -2 -48 8 Q-50 16 -42 22 Q-30 30 -14 26 Z M14 12 Q26 -44 52 -46 Q52 -30 46 -22 Q52 -18 50 -8 Q54 -2 48 8 Q50 16 42 22 Q30 30 14 26 Z" fill="#8a6a45"/><path d="M0 -44 Q12 -48 18 -38 Q30 -38 30 -26 Q40 -18 34 -6 Q40 6 32 14 Q32 28 20 32 Q14 46 0 44 Q-14 46 -20 32 Q-32 28 -32 14 Q-40 6 -34 -6 Q-40 -18 -30 -26 Q-30 -38 -18 -38 Q-12 -48 0 -44 Z" fill="#a8682a"/><path d="M-20 -8 Q-20 -28 0 -28 Q20 -28 20 -8 Q18 24 0 30 Q-18 24 -20 -8 Z" fill="#d9a24a"/><path d="M-6 6 H6 L0 13 Z M-9 -8 h.1 M9 -8 h.1 M0 13 V18 M-8 21 Q0 26 8 21" fill="#2b2a26"/><path d="M-9 -8 h.1 M9 -8 h.1" stroke-width="6"/>`,
  bear: '<circle cx="-27" cy="-32" r="12" fill="#5e4026"/><circle cx="27" cy="-32" r="12" fill="#5e4026"/><path d="M-38 -4 Q-38 -40 0 -40 Q38 -40 38 -4 Q36 32 0 40 Q-36 32 -38 -4 Z" fill="#74502f"/><path d="M-20 14 Q-18 -4 0 -4 Q18 -4 20 14 Q16 32 0 32 Q-16 32 -20 14 Z" fill="#b08a5e"/><path d="M-8 0 H8 L0 9 Z " fill="#2b2a26"/><path d="M-16 -15 h.1 M16 -15 h.1" stroke-width="7"/><g fill="none" stroke-width="9"><path d="M-34 14 Q0 26 34 10 M-34 25 Q0 36 34 21 M-34 36 Q0 46 34 32"/></g><g fill="none" stroke="#f6ead0" stroke-width="5"><path d="M-34 14 Q0 26 34 10 M-34 25 Q0 36 34 21 M-34 36 Q0 46 34 32"/></g>',
  leopard: [
    '<path d="M-20 8 Q-30 -34 -52 -40 Q-54 -26 -48 -18 Q-53 -10 -48 0 Q-50 10 -40 16 Z M20 8 Q30 -34 52 -40 Q54 -26 48 -18 Q53 -10 48 0 Q50 10 40 16 Z M-22 24 Q-34 6 -53 8 Q-53 20 -46 26 Q-46 36 -24 38 Z M22 24 Q34 6 53 8 Q53 20 46 26 Q46 36 24 38 Z" fill="#8a6a45"/><path d="M-22 48 Q-32 10 -12 -6 H12 Q32 10 22 48 Z" fill="#e0ae5c"/><path d="M-14 42 h.1 M0 45 h.1 M14 42 h.1" stroke-width="6"/>',
    ...Arr.map(
      [
        [-13, -30],
        [13, -30],
        [-18, 8],
        [18, 8],
      ],
      ([x, y]) =>
        `<g transform="translate(${String(x)} ${String(y)}) scale(0.46)" stroke-width="4">${LEOPARD_HEAD}</g>`,
    ),
  ].join(''),
  fourth:
    '<path d="M-46 44 Q-50 10 -34 -6 Q-36 -30 -14 -38 Q4 -50 22 -36 Q40 -28 36 -6 Q50 12 46 44 Z" fill="#3a3733"/><path d="M-18 -14 l12 5 M20 -14 l-12 5" stroke="#d8743a" stroke-width="5"/><path d="M-40 44 q8 -14 16 0 q8 -16 16 0 q8 -14 16 0 q8 -16 16 0 q8 -12 14 0" fill="#7d8f98"/>',
  feet: [
    '<g fill="#737a80"><path d="M-35 -46 H-13 L-10 8 Q-4 20 -5 30 H-47 Q-47 18 -38 8 Z M35 -46 H13 L10 8 Q4 20 5 30 H47 Q47 18 38 8 Z"/></g><path d="M-36 6 Q-28 18 -20 10 Q-12 14 -8 20 L-6 30 H-28 Q-34 20 -42 20 Z M36 6 Q28 18 20 10 Q12 14 8 20 L6 30 H28 Q34 20 42 20 Z" fill="#b5754a"/>',
    ...Arr.makeBy(
      10,
      (toe) =>
        `<ellipse cx="${String(toe * 8.4 - 43 + Math.floor(toe / 5) * 10.4)}" cy="35" rx="4.2" ry="${String([6, 7, 8, 9, 10, 10, 9, 8, 7, 6][toe])}" fill="${['#737a80', '#b5754a'][toe % 2] ?? ''}"/>`,
    ),
  ].join(''),
  horned: [
    ...Arr.makeBy(10, (horn) => {
      const foot = horn * 7 - 31.5;
      const tip = { x: foot * 1.55, y: Math.abs(horn - 4.5) * 3.4 - 52 };
      return `<path d="M${String(foot - 3.5)} -8 L${tip.x.toFixed(1)} ${tip.y.toFixed(1)} L${String(foot + 3.5)} -8 Z" fill="#e6d8b4" stroke-width="1.5"/>`;
    }),
    '<path d="M-38 6 Q-40 -14 -22 -17 Q0 -23 22 -17 Q40 -14 38 6 Q36 32 22 46 H-22 Q-36 32 -38 6 Z" fill="#4a4640"/><path d="M-22 -2 l13 5 M22 -2 l-13 5" stroke="#d8743a" stroke-width="5"/><path d="M-26 16 H26 L19 40 H-19 Z" fill="#1d1a17"/><path d="M-26 16 l6.5 11 l6.5 -11 l6.5 11 l6.5 -11 l6.5 11 l6.5 -11 l6.5 11 l6.5 -11 Z M-19 40 l6.3 -9 l6.3 9 l6.4 -9 l6.4 9 l6.3 -9 l6.3 9 Z" fill="#9fb0b8" stroke-width="1.5"/>',
  ].join(''),
  ram: [
    ...Arr.map(
      [
        'M-10 -18 Q-26 -40 -42 -22 Q-50 4 -32 10 Q-20 8 -25 -4',
        'M10 -18 Q26 -52 46 -28 Q56 8 33 16 Q18 12 25 -3',
      ],
      (horn) =>
        `<path d="${horn}" fill="none" stroke="#2b2a26" stroke-width="15"/><path d="${horn}" fill="none" stroke="#cdb98c" stroke-width="10"/>`,
    ),
    '<path d="M-17 -18 Q0 -30 17 -18 L13 22 Q0 44 -13 22 Z" fill="#efe3c6"/><path d="M-6 27 L0 31 L6 27 M0 31 V36"/><path d="M-8 -3 h.1 M8 -3 h.1" stroke-width="7"/>',
  ].join(''),
  goat: '<path d="M-7 -16 Q-8 -40 6 -54 Q12 -34 7 -16 Z" fill="#cdb98c"/><path d="M-14 -12 Q-34 -16 -42 2 Q-26 8 -14 0 Z M14 -12 Q34 -16 42 2 Q26 8 14 0 Z" fill="#8a7458"/><path d="M-8 30 L0 50 L8 30 Z" fill="#e6d8b4"/><path d="M-16 -16 Q0 -26 16 -16 L12 24 Q0 42 -12 24 Z" fill="#a78d68"/><path d="M-6 26 L0 30 L6 26"/><path d="M-8 -2 h.1 M8 -2 h.1" stroke-width="7"/>',
  horn: '<path d="M-26 46 Q-36 4 4 -18 Q28 -32 30 -54 Q54 -12 28 14 Q12 30 18 46 Z" fill="#cdb98c"/><path d="M-27 26 Q-6 18 14 30 M-20 8 Q2 4 20 20 M-5 -12 Q14 -8 32 8 M14 -25 Q28 -20 40 -8" fill="none"/><path d="M-44 46 H40"/>',
} as const;
const Figure = Schema.Literals([
  'head',
  'arms',
  'thighs',
  'legs',
  'lion',
  'bear',
  'leopard',
  'fourth',
  'feet',
  'horned',
  'ram',
  'goat',
  'horn',
]);

/** What a lesson teaches of a row: a later lesson's entry takes the place of an earlier one. */
const Taught = { lesson: Schema.Int, said: Schema.String };

const SideBySide = Schema.Struct({
  /** The chapters of Daniel, a column each. */
  columns: Schema.Array(Schema.Int),
  rows: Schema.Array(
    Schema.Struct({
      metal: Schema.Literals(['gold', 'silver', 'brass', 'iron']),
      names: Schema.Array(Schema.Struct(Taught)),
      cells: Schema.Array(
        Schema.Struct({ ...Taught, chapter: Schema.Int, figure: Figure, verse: Schema.String }),
      ),
    }),
  ),
});
export type SideBySide = typeof SideBySide.Type;

/** The four chapters, whole. */
export const SIDE_BY_SIDE = Schema.decodeUnknownSync(SideBySide)(sideBySide);

/** The entry that stands at `lesson`: the last one taught by then. */
export const taughtAt = <A extends { readonly lesson: number }>(
  entries: ReadonlyArray<A>,
  lesson: number,
) =>
  Arr.last(
    entries.filter((entry) => entry.lesson <= lesson).toSorted((a, b) => a.lesson - b.lesson),
  );

/** `words` in lines of at most `most` letters. */
const wrapped = (words: string, most: number) =>
  Array.from(
    words.matchAll(new RegExp(`(.{1,${String(most)}})(?: |$)`, 'g')),
    ([, line = '']) => line,
  );

/** The two sizes a picture is drawn in: its width, the size of its words, a figure's scale and the letters a cell's line holds. */
const SIZES = {
  wide: { width: 640, words: 22, figure: 1.15, letters: 12 },
  narrow: { width: 350, words: 17, figure: 0.72, letters: 9 },
} as const;
type Size = keyof typeof SIZES;

const EDGE = 12;
const TITLES = {
  full: 'Daniel 2, 7, 8 and 11 side by side, a row for each kingdom',
  blank: 'Daniel 2, 7, 8 and 11 side by side, with empty lines to fill in',
} as const;
type Copy = keyof typeof TITLES;

/** Draws the four chapters as they stand at `lesson`; the blank copy keeps the image and leaves the rest to write. */
export const drawSideBySide = (chapters: SideBySide, lesson: number, size: Size, copy: Copy) => {
  const { width, words, figure, letters } = SIZES[size];
  const column = (width - 2 * EDGE) / chapters.columns.length;
  const line = words * 1.2;
  const band = words * 1.75;
  const picture = 100 * figure + 16;

  const text = (x: number, y: number, said: string, rest = '') =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${String(words)}" text-anchor="middle" ${rest}>${said}</text>`;
  const box = (x: number, y: number, w: number, h: number, rest: string) =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" ${rest}/>`;
  const rule = (x: number, y: number, long: number) =>
    `<path d="M${(x - long / 2).toFixed(1)} ${y.toFixed(1)} h${long.toFixed(1)}" stroke="${INK}" stroke-width="1.5"/>`;
  const middleOf = (index: number) => EDGE + column * (index + 0.5);

  const rows = chapters.rows.map(({ metal, names, cells }) => ({
    metal,
    name: taughtAt(names, lesson),
    cells: chapters.columns.map((chapter) =>
      Option.map(
        taughtAt(
          cells.filter((each) => each.chapter === chapter),
          lesson,
        ),
        (each) => ({ ...each, lines: wrapped(each.said, letters) }),
      ),
    ),
  }));
  const filled = chapters.columns.map((_, index) =>
    rows.some(({ cells }) => Option.exists(Arr.get(cells, index), Option.isSome)),
  );
  const heightOf = (cells: (typeof rows)[number]['cells']) => {
    const lines = Arr.getSomes(cells).map((each) => each.lines.length);
    return picture + line * (Math.max(...lines) + 1) + 12;
  };
  const tops = Arr.scan(rows, EDGE + band, (top, { cells }) => top + band + heightOf(cells));
  const foot = Option.getOrElse(Arr.last(tops), () => 0);

  const drawn = Arr.zip(rows, tops).flatMap(([{ metal, name, cells }, top]) => {
    const { fill, words: onMetal } = METALS[metal];
    const under = top + band;
    const height = heightOf(cells);
    const kingdom = {
      full: [
        box(EDGE, top, width - 2 * EDGE, band, `fill="${fill}" stroke="${INK}" stroke-width="1.5"`),
        ...Arr.getSomes([name]).map(({ said }) =>
          text(
            width / 2,
            top + band / 2 + words * 0.35,
            said,
            `fill="${onMetal}" font-weight="700"`,
          ),
        ),
      ],
      blank: [
        box(EDGE, top, width - 2 * EDGE, band, `fill="${CARD}" stroke="${INK}" stroke-width="1.5"`),
        text(EDGE + words * 3, top + band / 2 + words * 0.35, 'Kingdom:', `fill="${INK}"`),
        rule(width / 2, top + band - 6, width / 2 - words * 3),
      ],
    }[copy];
    return [
      ...kingdom,
      ...cells.flatMap((held, index) => {
        const left = EDGE + column * index;
        const middle = middleOf(index);
        return Option.match(held, {
          onNone: () => [
            box(
              left + 4,
              under + 4,
              column - 8,
              height - 8,
              `fill="none" stroke="${SOFT}" stroke-width="1.5" stroke-dasharray="6 6"`,
            ),
          ],
          onSome: ({ figure: drawing, lines, verse, chapter }) => {
            const card = box(
              left,
              under,
              column,
              height,
              `fill="${CARD}" stroke="${SOFT}" stroke-width="1.5"`,
            );
            const art = `<g transform="translate(${middle.toFixed(1)} ${(under + picture / 2 + 2).toFixed(1)}) scale(${String(figure)})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${FIGURES[drawing]}</g>`;
            const last = under + picture + line * (lines.length + 1);
            const place = text(middle, last, verse, 'fill="#8a4322"');
            const kept = [art].filter(() => chapter === 2);
            return {
              full: [
                card,
                art,
                ...lines.map((each, at) =>
                  text(middle, under + picture + line * (at + 1), each, `fill="${INK}"`),
                ),
                place,
              ],
              blank: [card, ...kept, rule(middle, last - line * 1.1, column - 20), place],
            }[copy];
          },
        });
      }),
    ];
  });
  const heads = chapters.columns.map((chapter, index) =>
    text(
      middleOf(index),
      EDGE + band / 2 + words * 0.35,
      `Daniel ${String(chapter)}`,
      `fill="${INK}" font-weight="700"`,
    ),
  );
  const empty = Arr.zip(rows, tops)
    .slice(1, 2)
    .flatMap(([{ cells }, top]) =>
      filled.flatMap((held, index) =>
        ['still', 'empty']
          .filter(() => !held)
          .map((each, at) =>
            text(
              middleOf(index),
              top + band + heightOf(cells) / 2 + line * at,
              each,
              `fill="${SOFT}" font-style="italic"`,
            ),
          ),
      ),
    );

  const end = foot + EDGE;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(width)} ${end.toFixed(0)}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" role="img" aria-labelledby="t"><title id="t">${TITLES[copy]}</title>`,
    box(0, 0, width, end, `fill="${PAPER}"`),
    ...heads,
    ...drawn,
    ...empty,
    '</svg>\n',
  ].join('\n');
};

/** The files a lesson's pictures are written to, from `content/`. */
export const sideBySideFiles = (lesson: number) => {
  const folder = `lessons/${String(lesson).padStart(3, '0')}`;
  return [
    { copy: 'full', size: 'wide', file: `${folder}/image-side-by-side.svg` },
    { copy: 'full', size: 'narrow', file: `${folder}/image-side-by-side-narrow.svg` },
    { copy: 'blank', size: 'wide', file: `${folder}/image-blank.svg` },
    { copy: 'blank', size: 'narrow', file: `${folder}/image-blank-narrow.svg` },
  ] as const;
};

const write = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const content = `${import.meta.dirname}/../content`;
  const lesson = Number(process.argv[2]);
  yield* Effect.forEach(sideBySideFiles(lesson), ({ copy, size, file }) =>
    fs.writeFileString(`${content}/${file}`, drawSideBySide(SIDE_BY_SIDE, lesson, size, copy)),
  );
});

if (import.meta.main) BunRuntime.runMain(write.pipe(Effect.provide(BunServices.layer)));
