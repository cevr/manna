/* oxlint-disable effect/noNodeBuiltinImport -- a check of the view's own source files on disk: it names their folders with node:path. */
import * as BunServices from '@effect/platform-bun/BunServices';
import { describe, expect, test } from 'bun:test';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Effect, FileSystem } from 'effect';
import { it } from 'effect-bun-test';

import { LABELS, MARKS, texts } from '@manna/reckonings/stops';

/** A string of a source file, with the code on either side of it. */
interface Literal {
  readonly text: string;
  readonly before: string;
  readonly after: string;
}

/** The strings of a source file, its types and comments taken off, each value put into one written as "…". */
const literalsOf = (path: string, source: string): ReadonlyArray<Literal> => {
  const inner: string[] = [];
  const loaders = { true: 'tsx', false: 'ts' } as const;
  const code = new Bun.Transpiler({ loader: loaders[`${path.endsWith('.tsx')}`] })
    .transformSync(source)
    .replace(/\$\{([^{}]*)\}/g, (_, value: string) => {
      inner.push(value);
      return '…';
    });
  expect(code).not.toContain('${');
  return [code, ...inner].flatMap((each) =>
    [...each.matchAll(/(["'`])((?:(?!\1)[^\\]|\\[^])*)\1/g)].map((found) => ({
      text: found[2] ?? '',
      before: each.slice(0, found.index),
      after: each.slice(found.index + found[0].length),
    })),
  );
};

const WIRING = /(?:\b(?:class|id|href|rel)|"aria-(?:labelledby|expanded|busy)"): $/;
const SHOWN = /(?:\b(?:title|alt|label|placeholder|content)|"aria-[\w-]+"|children): (?:\[\s*)?$/;

/** The calls that take a selector. */
const SELECTS = /\.(?:querySelector|querySelectorAll|closest|matches)\($/;
/** A selector as a string alone gives it away: a class, an id or an attribute, with no space in it but before `li`. */
const SELECTOR = /^[.#[][\w-]\S*(?: li)?$/;

/** Whether a string can be words a reader meets, and not a name the code goes by. */
const isShown = ({ text, before, after }: Literal): boolean => {
  if (!/\p{L}/u.test(text)) return false;
  if (WIRING.test(before) || /[!=]== $/.test(before) || after.startsWith(':')) return false;
  if (SELECTS.test(before) || SELECTOR.test(text)) return false;
  if (/\bTaggedStruct\($/.test(before) && /^\p{L}+$/u.test(text)) return false;
  const alone = /\n\s*$/.test(before) && /^,?\n/.test(after) && /^[\p{L}\p{P}]+$/u.test(text);
  return SHOWN.test(before) || alone || /\s|^\p{Lu}/u.test(text);
};

/** Every string of a stylesheet with its escapes read, and the sheet around it with its addresses, comments and strings blanked. */
const sheetLiteralsOf = (sheet: string): ReadonlyArray<Literal> => {
  const inside =
    /(?<![\w-])url\(\s*(?!["'\s])(?:[^)\\]|\\[^])*(?:\)|$)|\/\*[^]*?(?:\*\/|$)|(["'])((?:(?!\1)[^\\]|\\[^])*)(?:\1|$)/gi;
  const bare = sheet.replace(inside, (found) =>
    found.replace(/^(url\()?([^]*?)(\))?$/i, (_, open = '', within: string, close = '') =>
      [open, ' '.repeat(within.length), close].join(''),
    ),
  );
  return [...sheet.matchAll(inside)]
    .filter(([whole]) => /^["']/.test(whole))
    .map((found) => ({
      text: (found[2] ?? '')
        .replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex: string) =>
          String.fromCodePoint(Number.parseInt(hex, 16)),
        )
        .replace(/\\\n/g, '')
        .replace(/\\([^])/g, '$1'),
      before: bare.slice(0, found.index),
      after: bare.slice(found.index + found[0].length),
    }));
};

/** The strings of a stylesheet that are no words, each by what it is. Any other with a letter in it is read as words. */
const NO_WORDS = {
  'empty, or marks and figures alone': ({ text }) => !/\p{L}/u.test(text),
  'the value a selector matches an attribute with': ({ before, after }) =>
    /\[[\w-]+[~|^$*]?=$/.test(before) && /^(?: [is])?\]/.test(after),
  'the address of a file': ({ before }) => /\burl\(\s*$/.test(before),
  'the format of a font file': ({ before }) => /\)\s*format\(\s*$/.test(before),
  'the name of a font': ({ before }) => /[;{}]\s*font(?:-family)?\s*:[^;{}]*$/.test(before),
  'the name of a font in a list a custom property keeps, which ends in a generic family': ({
    before,
    after,
  }) =>
    /[;{}]\s*--[\w-]+\s*:(?:[\w\s-]*,)*\s*$/.test(before) &&
    /^\s*,(?:[\w\s-]*,)*\s*(?:sans-serif|serif|monospace)\s*[;}]/.test(after),
} satisfies Readonly<Record<string, (literal: Literal) => boolean>>;

/** The reasons of a list that give none. */
const unreasoned = (
  reasons: Readonly<Record<string, ReadonlyArray<string>>>,
): ReadonlyArray<string> => Object.keys(reasons).filter((reason) => !/\p{L}/u.test(reason));

/** The words a file of the view holds that are no text of the store: in its strings, or set by its sheet. */
const strangersIn = (path: string, source: string): ReadonlyArray<string> => {
  const known = new Set(texts.map(({ text }) => text));
  const drawn = [
    ...[source]
      .filter(() => path.endsWith('.css'))
      .flatMap(sheetLiteralsOf)
      .filter((literal) => !Object.values(NO_WORDS).some((rule) => rule(literal)))
      .map(({ text }) => text),
    ...[source]
      .filter(() => !path.endsWith('.css'))
      .flatMap((code) => literalsOf(path, code))
      .filter(isShown)
      .map(({ text }) => text),
  ];
  return drawn.map((text) => text.trim()).filter((text) => /\p{L}/u.test(text) && !known.has(text));
};

describe('the words of the view', () => {
  it.effect('are the store’s, or labels', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const src = `${import.meta.dir}/..`;
      const frame = dirname(fileURLToPath(import.meta.resolve('@manna/reckonings/stop-frame')));
      const within = (folder: string, shown: RegExp) =>
        Effect.map(fs.readDirectory(folder, { recursive: true }), (names) =>
          names
            .filter((name) => shown.test(name) && !/\.test\.tsx?$/.test(name))
            .map((name) => `${folder}/${name}`),
        );
      const files = [
        ...(yield* within(src, /^(?:chart|stops)\/.*\.css$|^stops\/.*\.tsx?$/)),
        ...(yield* within(frame, /\.tsx?$/)),
      ];
      for (const file of [
        `${src}/stops/stop-view.tsx`,
        `${src}/stops/stop.css`,
        `${src}/chart/styles.css`,
        `${frame}/words.ts`,
        `${frame}/frame.ts`,
      ])
        expect(files).toContain(file);
      const strangers = yield* Effect.forEach(
        files,
        (file) => Effect.map(fs.readFileString(file), (source) => strangersIn(file, source)),
        { concurrency: 4 },
      );
      expect([...new Set(strangers.flat())].sort()).toEqual(Object.values(LABELS).flat().sort());
    }).pipe(Effect.provide(BunServices.layer)),
  );

  test('are found wherever they are typed', () => {
    const typed = [
      '<p>He waited long.</p>',
      '<p>he waited</p>',
      '<p>waited</p>',
      '<p>{props.name}waited</p>',
      '<p>{props.n}waited.</p>',
      '<p data-lead="He waited" />',
      '<p type="He waited" />',
      '<p>. Then he waited</p>',
      '<p>[He waited slowly.]</p>',
      '<p>.he, waited</p>',
      "<p>{'he waited'}</p>",
      '<p>{on && "He waited"}</p>',
      '<p title="waited" />',
      '<Lead words="he waited" />',
      '<p>{`${n} men waited`}</p>',
      "<p>{`${on ? 'He waited' : ''}`}</p>",
    ];
    for (const each of typed)
      expect(strangersIn('a.tsx', `const A = (props) => ${each};`).join()).toContain('waited');
    expect(strangersIn('frame.ts', "export const more = { lead: 'He waited' };")).toEqual([
      'He waited',
    ]);
  });

  test('are found in a stylesheet however its declaration is written', () => {
    const words = 'Read this stop slowly.';
    const declared = [
      `content: '${words}' / ''`,
      `content: '— ' '${words}'`,
      `content: '' / '${words}'`,
      `content: open-quote '${words}'`,
      `content: counter(x) '${words}'`,
      `--lead: '${words}'; content: var(--lead)`,
      `list-style-type: '${words}'`,
      `background: url(a/*b.png); content: '${words}'`,
      `background: url(a;font:b) '${words}'`,
      `quotes: '${words}' ''`,
      `content: /* it's */ "${words}"`,
      `content: '\\52 ead this stop slowly.'`,
    ];
    for (const each of declared)
      expect([each, strangersIn('a.css', `p::after { ${each}; }`)]).toEqual([each, [words]]);
  });

  test('are not the names a stylesheet goes by', () => {
    const sheet = `/* The reader's */ @font-face { font-family: 'A Face'; src: url('/a.woff2') format('woff2'), url(/a/*b.woff2) format('woff2'); }
      .a[data-open='false' i] { --text: 'A Face', 'Old Style', Georgia, serif; font: 1rem 'A Face'; }
      .a::before { content: '\\201C'; } .a::after { content: '— ' / ''; }`;
    expect(strangersIn('a.css', sheet)).toEqual([]);
  });

  test('are labels only with a reason given', () => {
    expect([LABELS, MARKS].flatMap(unreasoned)).toEqual([]);
    expect(unreasoned({ '': ['He waited'], ' ': ['He waited'], '-': [] })).toEqual(['', ' ', '-']);
  });
});
