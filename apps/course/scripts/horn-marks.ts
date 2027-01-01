/* oxlint-disable effect/noGlobals -- a script's entry: it reads the lesson it draws from its own command line. */

/**
 * Draws the marks of the little horn, a row a mark: what Daniel saw, and what happened. `bun
 * scripts/horn-marks.ts 48` writes that lesson's `image-marks.svg`, its blank copy `image-marks-blank.svg` and
 * the narrow form of each. Every lesson draws from the one file `content/history/horn-marks.json` the marks up
 * to its own, so a later lesson's marks change no earlier picture.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Array as Arr, Effect, FileSystem, Option, Schema } from 'effect';

import hornMarks from '../content/history/horn-marks.json' with { type: 'json' };

const INK = '#2b2a26';
const SOFT = '#5b574c';
const PAPER = '#f7f2e7';
const CARD = '#fffdf7';
const RED = '#8a4322';

/** A horn of the fourth beast, standing on its root at `x`. */
const horn = (x: number, tall: number, fill: string, lean = 0) =>
  `<path d="M${String(x - 7)} 30 Q${String(x - 6)} ${String(30 - tall / 2)} ${String(x + lean)} ${String(30 - tall)} Q${String(x + 8)} ${String(30 - tall / 2)} ${String(x + 7)} 30 Z" fill="${fill}"/>`;
const GROUND = '<path d="M-48 30 H48" fill="none"/>';
const BONE = '#e6d8b4';
const DARK = '#737a80';

/** The drawing beside each mark, about its own middle in a box 100 units high. */
const FIGURES = {
  torn: `${GROUND}${horn(-38, 58, BONE, -3)}${horn(38, 58, BONE, 3)}<path d="M-22 30 L-20 18 L-14 24 L-10 16 L-7 30 Z M-4 30 L-2 17 L3 23 L7 15 L10 30 Z M13 30 L15 18 L20 24 L24 16 L27 30 Z" fill="${BONE}"/><path d="M-15 8 V-22 m-7 8 l7 -8 l7 8 M3 8 V-22 m-7 8 l7 -8 l7 8 M20 8 V-22 m-7 8 l7 -8 l7 8" fill="none" stroke="${RED}" stroke-width="3.5"/>`,
  little: `${GROUND}${horn(-38, 66, BONE, -3)}${horn(-20, 72, BONE, -2)}${horn(20, 72, BONE, 2)}${horn(38, 66, BONE, 3)}${horn(0, 40, '#4a4640')}`,
  mouth: `<path d="M-46 36 Q-50 -22 2 -48 Q-16 -14 -12 36 Z" fill="#b08a5e"/><path d="M-45 8 Q-30 2 -14 6 M-40 -12 Q-28 -16 -12 -14" fill="none" stroke-width="2"/><path d="M-38 24 Q-28 14 -18 22 Q-28 32 -38 24 Z" fill="${RED}"/><path d="M4 8 H20 M4 20 H36 M4 32 H24" fill="none" stroke="${RED}" stroke-width="4"/>`,
  sword: `<path d="M-5 -46 L0 -54 L5 -46 V16 H-5 Z" fill="#c9ced1"/><path d="M-20 16 H20 V23 H-20 Z" fill="#d9a93f"/><path d="M-5 23 H5 V42 H-5 Z" fill="#8c5a3a"/>`,
  chain: [
    ...Arr.map(
      [-32, -4, 24],
      (x) =>
        `<ellipse cx="${String(x)}" cy="0" rx="17" ry="10" fill="none" stroke-width="7"/><ellipse cx="${String(x)}" cy="0" rx="17" ry="10" fill="none" stroke="${DARK}" stroke-width="3.5"/>`,
    ),
    ...Arr.map(
      [-18, 10],
      (x) => `<path d="M${String(x - 9)} 0 H${String(x + 9)}" stroke-width="8"/>`,
    ),
  ].join(''),
  tables: `<path d="M-42 36 V-18 Q-42 -38 -22 -38 Q-2 -38 -2 -18 V36 Z M2 36 V-18 Q2 -38 22 -38 Q42 -38 42 -18 V36 Z" fill="#a39c8c"/><path d="M-34 -14 H-10 M-34 0 H-10 M-34 14 H-10 M10 -14 H34 M10 14 H34" fill="none"/><path d="M8 -6 L36 8 M36 -6 L8 8" fill="none" stroke="${RED}" stroke-width="5"/>`,
} as const;

const HornMarks = Schema.Struct({
  marks: Schema.Array(
    Schema.Struct({
      /** The lesson that teaches this mark. */
      lesson: Schema.Int,
      figure: Schema.Literals(['torn', 'little', 'mouth', 'sword', 'chain', 'tables']),
      /** What Daniel saw, in the words of the text. */
      words: Schema.String,
      verse: Schema.String,
      happened: Schema.String,
      year: Schema.optionalKey(Schema.String),
    }),
  ),
});
export type HornMarks = typeof HornMarks.Type;

/** Every mark the course teaches. */
export const HORN_MARKS = Schema.decodeUnknownSync(HornMarks)(hornMarks);

/** `words` in lines of at most `most` letters. */
const wrapped = (words: string, most: number) =>
  Array.from(
    words.matchAll(new RegExp(`(.{1,${String(most)}})(?: |$)`, 'g')),
    ([, line = '']) => line,
  );

/** The two sizes a picture is drawn in: its width, the size of its words, a figure's scale and room, and the letters a line holds. */
const SIZES = {
  wide: { width: 640, words: 22, figure: 1.15, room: 138, letters: 41 },
  narrow: { width: 350, words: 17, figure: 0.78, room: 96, letters: 25 },
} as const;
type Size = keyof typeof SIZES;

const EDGE = 12;
const TITLES = {
  full: 'The marks of the little horn: what Daniel saw, and what happened',
  blank: 'The marks of the little horn, with empty lines for what happened',
} as const;
type Copy = keyof typeof TITLES;

/** Draws the marks taught by `lesson`; the blank copy leaves what happened to be written. */
export const drawHornMarks = ({ marks }: HornMarks, lesson: number, size: Size, copy: Copy) => {
  const { width, words, figure, room, letters } = SIZES[size];
  const line = words * 1.25;
  const box = (y: number, h: number) =>
    `<rect x="${String(EDGE)}" y="${y.toFixed(1)}" width="${String(width - 2 * EDGE)}" height="${h.toFixed(1)}" fill="${CARD}" stroke="${SOFT}" stroke-width="1.5"/>`;

  const rows = marks
    .filter((mark) => mark.lesson <= lesson)
    .map((mark) => {
      const said = wrapped(mark.words, letters - 3).map((each) => ({
        each,
        rest: `fill="${INK}" font-weight="700"`,
      }));
      const verse = [{ each: mark.verse, rest: `fill="${RED}"` }];
      const answers = wrapped(mark.happened, letters);
      const years = Option.toArray(Option.fromNullishOr(mark.year));
      const happened = {
        full: [
          ...answers.map((each) => ({ each, rest: `fill="${INK}"` })),
          ...years.map((each) => ({ each, rest: `fill="${INK}" font-weight="700"` })),
        ],
        blank: [...answers, ...years].map(() => ({ each: '', rest: '' })),
      }[copy];
      const lines = [...said, ...verse, ...happened];
      return { mark, lines, height: Math.max(lines.length * line + words, 100 * figure + 12) };
    });
  const tops = Arr.scan(rows, EDGE, (top, { height }) => top + height + 10);
  const end = Option.getOrElse(Arr.last(tops), () => 0) - 10 + EDGE;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(width)} ${end.toFixed(0)}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" role="img" aria-labelledby="t"><title id="t">${TITLES[copy]}</title>`,
    `<rect width="${String(width)}" height="${end.toFixed(1)}" fill="${PAPER}"/>`,
    ...Arr.zip(rows, tops).flatMap(([{ mark, lines, height }, top]) => {
      const first = top + (height - lines.length * line) / 2 + words * 0.95;
      return [
        box(top, height),
        `<g transform="translate(${String(EDGE + room / 2)} ${(top + height / 2).toFixed(1)}) scale(${String(figure)})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${FIGURES[mark.figure]}</g>`,
        ...lines.map(({ each, rest }, at) => {
          const y = first + line * at;
          return Option.match(Option.liftPredicate((written: string) => written !== '')(each), {
            onNone: () =>
              `<path d="M${String(EDGE + room)} ${(y + 3).toFixed(1)} H${String(width - EDGE - 14)}" stroke="${INK}" stroke-width="1.5"/>`,
            onSome: (said) =>
              `<text x="${String(EDGE + room)}" y="${y.toFixed(1)}" font-size="${String(words)}" ${rest}>${said}</text>`,
          });
        }),
      ];
    }),
    '</svg>\n',
  ].join('\n');
};

/** The files a lesson's pictures are written to, from `content/`. */
export const hornMarksFiles = (lesson: number) => {
  const folder = `lessons/${String(lesson).padStart(3, '0')}`;
  return [
    { copy: 'full', size: 'wide', file: `${folder}/image-marks.svg` },
    { copy: 'full', size: 'narrow', file: `${folder}/image-marks-narrow.svg` },
    { copy: 'blank', size: 'wide', file: `${folder}/image-marks-blank.svg` },
    { copy: 'blank', size: 'narrow', file: `${folder}/image-marks-blank-narrow.svg` },
  ] as const;
};

const write = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const content = `${import.meta.dirname}/../content`;
  const lesson = Number(process.argv[2]);
  yield* Effect.forEach(hornMarksFiles(lesson), ({ copy, size, file }) =>
    fs.writeFileString(`${content}/${file}`, drawHornMarks(HORN_MARKS, lesson, size, copy)),
  );
});

if (import.meta.main) BunRuntime.runMain(write.pipe(Effect.provide(BunServices.layer)));
