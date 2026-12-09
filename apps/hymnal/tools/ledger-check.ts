/* oxlint-disable effect/noNodeBuiltinImport, effect/noGlobals, effect/noNullish, effect/noThrowStatement, effect/noNewError -- a repo tool at a host boundary: it reads the app's files and the ledger synchronously, prints its report, exits with a code, and stops at a source the parser refuses. */

/**
 * The One 3 ledger's completeness check: it extracts every item of seven
 * classes from the v2 hymnal's sources, each with its file and line, and
 * exits 0 only when each is covered by the conversion ledger: a row whose v2
 * cell cites the item's file with a line or line range holding it, or an
 * entry of the ledger's "Not a behaviour" section citing it, with a reason.
 *
 * Sources, under the hymnal's root: `app/**` and `src/**` (`.ts`, `.tsx`;
 * not `*.test.*`, `src/test/**` or `.d.ts`), `native/<dir>/*.swift`,
 * `vite/app.ts` and `public/manifest.webmanifest`.
 *
 * TypeScript is parsed by oxc-parser (TypeScript 7 ships no JS compiler API).
 * What each class sees:
 * - `a11y`: a JSX attribute or object property named `aria-*`, `role`,
 *   `accessible`, `accessibility*`, `importantForAccessibility` or
 *   `onAccessibility*`, and every call on `AccessibilityInfo`. It does not
 *   see a role a component sets inside a library.
 * - `handler`: a JSX attribute named `on<Upper>`; an object literal's
 *   `on<Upper>` property whose value is a function or whose name is a known
 *   event (`onPress`, `onLayout`, `onScrollBeginDrag`, …), never a
 *   shorthand, a destructured prop or an Effect call's cases (`onSome`);
 *   every `on<Upper>` property and `enabled` of a `use*Gesture` config;
 *   a call of `use*Gesture`, `Gesture.*`, `PanResponder.create` or
 *   `addEventListener`; a DOM hit test (`.closest`, `.matches`) that
 *   decides where a press acts. A handler passed under another name, or one set
 *   on a gesture object built in steps, is not seen.
 * - `string`: JSX text, and the literal text (through conditionals, `??`,
 *   `||`, `+` and templates) of a JSX child expression, of a JSX attribute
 *   or object property named `*label`, `*title`, `*caption`,
 *   `*placeholder`, `*hint`, `*heading`, `*subtitle`, `*description` or
 *   `microphone` (and `name`, `short_name` in the two
 *   manifests), and of `Alert.alert`'s arguments. A string a plain function
 *   returns to be shown elsewhere is not seen.
 * - `state`: a call of `useState`, `useReducer`, `useSharedValue` or
 *   `Atom.make`, `Atom.family`, `Atom.kvs`, `Atom.writable`,
 *   `Atom.fn`. A state held in a plain `useRef` or a module variable is not
 *   seen.
 * - `animation`: a call of `withTiming`, `withSpring`, `withDecay`,
 *   `withDelay`, `withRepeat`, `withSequence`, `Animated.*`,
 *   `LayoutAnimation.*`, or a builder's `.duration`, `.delay`,
 *   `.springify` (not an Effect call's); a JSX `entering`, `exiting` or `layout`; a style's
 *   `transition*` or `animation*` property; a `duration` or `delay`
 *   property holding a number; a number (or an object's numbers) bound to a name ending in
 *   `duration`, `delay`, `time`, `times`, `travel`, `slide`,
 *   `fade`, `spring`, `damping`, `stiffness`, `easing`, `Ms` or `_MS`; a string
 *   holding `transition:`, `animation:` or `@keyframes`. A timing held
 *   under another name is not seen.
 * - `motion`: a call whose name holds `reduce(d) motion`, and a string
 *   holding it or `prefers-reduced-motion`.
 * - `setting`: the literal key of a `setting(...)` call or of an
 *   `Atom.kvs` config, and of `localStorage` or `sessionStorage`'s
 *   `getItem`, `setItem`, `removeItem`. A key built elsewhere is not seen.
 *
 * Swift is read by pattern, a line at a time: `a11y` is `accessibility`
 * or `UIAccessibility`; `handler` a `.on<Upper>` modifier, a
 * `Gesture(`, `addTarget`, `addObserver`, `installTap` or an `@objc`
 * method; `string` a literal in `Text(`, `Button(`, `Label(`,
 * `navigationTitle(`; `state` `@State`, `@Published`, `@AppStorage`,
 * `@Observable`; `animation` `withAnimation`, `.animation(`,
 * `.transition(`, `UIView.animate`, `CABasicAnimation`; `motion`
 * `reduceMotion` or `isReduceMotionEnabled`; `setting` a literal
 * `forKey:` or `@AppStorage("…")`. A multi-line Swift expression counts at
 * its matching line only. The web manifest's `name`, `short_name` and
 * `description` are its `string` items.
 *
 * `bun tools/ledger-check.ts [<ledger>]` from `apps/hymnal`; the ledger
 * defaults to the run's `one3-ledger.md`. It prints each item no row covers
 * as `uncovered <class> <file>:<line> <text>`, and each "Not a behaviour"
 * entry with no reason as `unreasoned <entry>`.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { Option, Predicate } from 'effect';
import {
  type Argument,
  type CallExpression,
  type Expression,
  type JSXAttribute,
  type JSXChild,
  type JSXText,
  type ObjectExpression,
  type ObjectProperty,
  type Program,
  type PropertyKey,
  type StringLiteral,
  type TemplateLiteral,
  type VariableDeclarator,
  parseSync,
  Visitor,
} from 'oxc-parser';

export type ItemClass =
  | 'a11y'
  | 'handler'
  | 'string'
  | 'state'
  | 'animation'
  | 'motion'
  | 'setting';

export interface Item {
  readonly cls: ItemClass;
  readonly file: string;
  readonly line: number;
  readonly text: string;
}

/** Where an object literal stands: a plain one, a gesture's config, or an Effect call's cases. */
type Place = 'object' | 'gesture' | 'effect';

type Shown = StringLiteral | TemplateLiteral;

const lineStarts = (source: string): ReadonlyArray<number> => {
  const starts = [0];
  for (let i = 0; i < source.length; i++) if (source[i] === '\n') starts.push(i + 1);
  return starts;
};

const lineAt = (starts: ReadonlyArray<number>, offset: number): number => {
  let lo = 0;
  let hi = starts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if ((starts[mid] ?? 0) <= offset) lo = mid;
    else hi = mid - 1;
  }
  return lo + 1;
};

const squeeze = (text: string): string => {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= 100) return flat;
  return flat.slice(0, 97) + '...';
};

const unwrap = (node: Expression): Expression => {
  switch (node.type) {
    case 'ParenthesizedExpression':
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSNonNullExpression':
      return unwrap(node.expression);
    default:
      return node;
  }
};

const keyName = (key: PropertyKey): string => {
  if (key.type === 'Identifier' || key.type === 'PrivateIdentifier') return key.name;
  if (key.type === 'Literal' && Predicate.isString(key.value)) return key.value;
  return '';
};

/** The dotted path of a callee: `Atom.make`, `withTiming`, `FadeIn.duration`. */
const pathOf = (node: Expression): string => {
  switch (node.type) {
    case 'Identifier':
      return node.name;
    case 'MemberExpression':
      if (node.property.type === 'Identifier' || node.property.type === 'PrivateIdentifier')
        return pathOf(node.object) + '.' + node.property.name;
      return pathOf(node.object) + '.';
    case 'CallExpression':
      return pathOf(node.callee) + '()';
    case 'ParenthesizedExpression':
    case 'TSNonNullExpression':
      return pathOf(node.expression);
    default:
      return '';
  }
};

const lastName = (path: string): string => path.slice(path.lastIndexOf('.') + 1);

/** The literal texts an expression can show: through conditionals, fallbacks, `+` and templates. */
const shown = (expression: Expression): ReadonlyArray<Shown> => {
  const node = unwrap(expression);
  switch (node.type) {
    case 'Literal':
      if (Predicate.isString(node.value)) return [{ ...node, value: node.value }];
      return [];
    case 'TemplateLiteral':
      return [node];
    case 'ConditionalExpression':
      return [...shown(node.consequent), ...shown(node.alternate)];
    case 'LogicalExpression':
      return [...shown(node.left), ...shown(node.right)];
    case 'BinaryExpression':
      if (node.operator !== '+') return [];
      return [...shown(node.left), ...shown(node.right)];
    default:
      return [];
  }
};

const textOf = (source: string, node: Shown): string => {
  if (node.type === 'Literal') return node.value;
  return source.slice(node.start + 1, node.end - 1);
};

/** The numbers an initializer holds, each named by its property's path. */
const numbers = (
  expression: Expression,
  name: string,
): ReadonlyArray<{ readonly start: number; readonly name: string }> => {
  const node = unwrap(expression);
  if (node.type === 'Literal' && Predicate.isNumber(node.value))
    return [{ start: node.start, name: name + ' ' + String(node.value) }];
  if (node.type === 'UnaryExpression' && node.operator === '-')
    return numbers(node.argument, name + ' -');
  if (node.type !== 'ObjectExpression') return [];
  return node.properties.flatMap((property) => {
    if (property.type !== 'Property') return [];
    return numbers(property.value, name + ' ' + keyName(property.key));
  });
};

const A11Y =
  /^(aria-.+|role|accessible|accessibility.*|importantForAccessibility|onAccessibility.*)$/;
const HANDLER = /^on[A-Z]/;
const EVENT =
  /^on(Press(In|Out)?|LongPress|Change(Text)?|Layout|Scroll(BeginDrag|EndDrag)?|MomentumScroll(Begin|End)|Begin|Start|Update|End|Finalize|Activate|Deactivate|Touch(Start|Move|End|Cancel)|Submit(Editing)?|Focus|Blur|Key(Press|Down|Up)|Pointer\w+|Mouse\w+|Click|Select\w*|Dismiss|Load\w*|Error|Toggle|Wheel|Hover\w*|Responder\w+|\w*ShouldSetResponder\w*|ContentSizeChange|ViewableItemsChanged|EndReached|Refresh|Accessibility\w+)$/;
const SHOWN_KEY =
  /(label|title|caption|placeholder|hint|heading|subtitle|description|microphone)$/i;
const MANIFEST_KEY = /^(name|short_name)$/;
const STATE_CALL = /^(useState|useReducer|useSharedValue|Atom\.(make|family|kvs|writable|fn))$/;
const ANIMATION_CALL =
  /^(withTiming|withSpring|withDecay|withDelay|withRepeat|withSequence|Animated\.\w+|LayoutAnimation\.\w+)$/;
const BUILDER = /^(duration|delay|springify)$/;
const STYLE_MOTION = /^(transition\w*|animation\w*)$/;
const TIMING_NAME =
  /(duration|delay|time|times|travel|slide|fade|spring|damping|stiffness|easing)$/i;
const TIMING_MS = /(Ms|_MS)$|^ms$/;
const MOTION = /reduced?.?motion|prefers-reduced-motion/i;
const CSS_MOTION = /transition:|animation:|@keyframes/;
const GESTURE_CALL = /^use\w*Gesture$|^Gesture\.|^PanResponder\.create$/;
const EFFECT_CALL =
  /^(Option|Effect|Exit|Either|Result|Match|Cause|Stream|Fiber|Schedule|Layer|Array|Record|Predicate|Data|Schema)\.|(^|\.)match\w*$/;
const STORAGE = /^(window\.)?(localStorage|sessionStorage)\.(getItem|setItem|removeItem)$/;
const FUNCTION = /^(ArrowFunctionExpression|FunctionExpression)$/;

const literalKey = (argument: Argument | undefined): Option.Option<Shown> => {
  if (argument === undefined || argument.type === 'SpreadElement') return Option.none();
  const node = unwrap(argument);
  if (node.type === 'TemplateLiteral') return Option.some(node);
  if (node.type === 'Literal' && Predicate.isString(node.value))
    return Option.some({ ...node, value: node.value });
  return Option.none();
};

const placeOf = (path: string): Place => {
  if (/^use\w*Gesture$/.test(path)) return 'gesture';
  if (EFFECT_CALL.test(path)) return 'effect';
  return 'object';
};

/** Every item of a TypeScript or TSX source. */
export const extractTs = (file: string, source: string): ReadonlyArray<Item> => {
  const parsed = parseSync(file, source, { lang: (file.endsWith('.tsx') && 'tsx') || 'ts' });
  const failure = parsed.errors[0];
  if (failure !== undefined) throw new Error(file + ': ' + failure.message);
  const starts = lineStarts(source);
  const manifest = file === 'vite/app.ts';
  const items: Array<Item> = [];
  const add = (cls: ItemClass, start: number, text: string) =>
    items.push({ cls, file, line: lineAt(starts, start), text: squeeze(text) });
  const slice = (node: { readonly start: number; readonly end: number }) =>
    source.slice(node.start, node.end);
  const addShown = (expression: Expression, key: string) => {
    for (const literal of shown(expression)) {
      const text = textOf(source, literal);
      if (/[A-Za-z]/.test(text)) add('string', literal.start, key + ': ' + text);
    }
  };
  const keyed = (
    key: string,
    value: Expression | null,
    at: { readonly start: number; readonly end: number },
  ) => {
    if (SHOWN_KEY.test(key) || (manifest && MANIFEST_KEY.test(key)))
      if (value !== null) addShown(value, key);
    const literal = (value !== null && unwrap(value)) || undefined;
    const timed =
      (key === 'duration' || key === 'delay') &&
      literal?.type === 'Literal' &&
      Predicate.isNumber(literal.value);
    if (STYLE_MOTION.test(key) || timed) add('animation', at.start, slice(at));
  };
  const attribute = (node: JSXAttribute) => {
    const key = (node.name.type === 'JSXIdentifier' && node.name.name) || slice(node.name);
    if (A11Y.test(key)) add('a11y', node.start, slice(node));
    else if (HANDLER.test(key)) add('handler', node.start, key);
    const value = node.value;
    if (value === null) return;
    if (value.type === 'Literal') keyed(key, value, node);
    if (value.type !== 'JSXExpressionContainer' || value.expression.type === 'JSXEmptyExpression')
      return;
    keyed(key, value.expression, node);
    if (key === 'entering' || key === 'exiting' || key === 'layout')
      add('animation', node.start, slice(node));
  };
  const property = (node: ObjectProperty, place: Place) => {
    const key = keyName(node.key);
    if (place === 'object' && node.shorthand) return;
    const value = unwrap(node.value);
    const handler =
      place === 'gesture' || (place === 'object' && (FUNCTION.test(value.type) || EVENT.test(key)));
    if (A11Y.test(key)) add('a11y', node.start, slice(node));
    else if (HANDLER.test(key) && handler) add('handler', node.start, key);
    if (place === 'gesture' && key === 'enabled') add('handler', node.start, slice(node));
    keyed(key, node.value, node);
  };
  const call = (node: CallExpression) => {
    const path = pathOf(node.callee);
    const head = slice(node).split('\n')[0] ?? '';
    const name = lastName(path);
    if (path.startsWith('AccessibilityInfo.')) add('a11y', node.start, head);
    if (GESTURE_CALL.test(path) || name === 'addEventListener') add('handler', node.start, head);
    if (name === 'closest' || name === 'matches') add('handler', node.start, head);
    if (STATE_CALL.test(path)) add('state', node.start, head);
    const builder =
      node.callee.type === 'MemberExpression' && BUILDER.test(name) && !EFFECT_CALL.test(path);
    if (ANIMATION_CALL.test(path) || builder) add('animation', node.start, head);
    if (MOTION.test(name)) add('motion', node.start, head);
    if (path === 'Alert.alert')
      for (const argument of node.arguments)
        if (argument.type !== 'SpreadElement') addShown(argument, 'alert');
    if (path === 'setting' || STORAGE.test(path))
      for (const key of Option.toArray(literalKey(node.arguments[0])))
        add('setting', key.start, textOf(source, key));
  };
  const kvsKey = (node: CallExpression) => {
    const config = node.arguments[0];
    if (pathOf(node.callee) !== 'Atom.kvs' || config?.type !== 'ObjectExpression') return;
    for (const prop of config.properties)
      if (prop.type === 'Property' && keyName(prop.key) === 'key')
        for (const key of Option.toArray(literalKey(prop.value)))
          add('setting', key.start, textOf(source, key));
  };
  const children = (list: ReadonlyArray<JSXChild>) => {
    for (const child of list)
      if (child.type === 'JSXExpressionContainer' && child.expression.type !== 'JSXEmptyExpression')
        addShown(child.expression, 'text');
  };
  const text = (node: JSXText) => {
    if (node.value.trim() !== '') add('string', node.start, 'text: ' + node.value);
  };
  const declarator = (node: VariableDeclarator) => {
    if (node.id.type !== 'Identifier' || node.init === null) return;
    const id = node.id.name;
    if (!TIMING_NAME.test(id) && !TIMING_MS.test(id)) return;
    for (const n of numbers(node.init, id)) add('animation', n.start, n.name);
  };
  const literal = (node: Shown) => {
    const value = textOf(source, node);
    if (MOTION.test(value)) add('motion', node.start, value);
    if (CSS_MOTION.test(value)) add('animation', node.start, value);
  };
  const places = new Map<ObjectExpression, Place>();
  new Visitor({
    CallExpression: (node) => {
      call(node);
      kvsKey(node);
      const place = placeOf(pathOf(node.callee));
      for (const argument of node.arguments)
        if (argument.type === 'ObjectExpression') places.set(argument, place);
    },
    ObjectExpression: (node) => {
      const place = places.get(node) ?? 'object';
      for (const prop of node.properties) if (prop.type === 'Property') property(prop, place);
    },
    JSXAttribute: attribute,
    JSXText: text,
    JSXElement: (node) => children(node.children),
    JSXFragment: (node) => children(node.children),
    VariableDeclarator: declarator,
    Literal: (node) => {
      if (Predicate.isString(node.value)) literal({ ...node, value: node.value });
    },
    TemplateLiteral: literal,
  }).visit(parsed.program satisfies Program);
  return items;
};

const SWIFT: ReadonlyArray<readonly [ItemClass, RegExp]> = [
  ['a11y', /accessibility|UIAccessibility/],
  [
    'handler',
    /\.on[A-Z]\w*\s*[({]|Gesture\(|addTarget\(|addObserver\(|installTap\(|@objc\s+(private\s+)?func/,
  ],
  ['string', /\b(Text|Button|Label|navigationTitle)\(\s*"[^"]*[A-Za-z][^"]*"/],
  ['state', /@(State|Published|AppStorage|Observable)\b/],
  ['animation', /withAnimation|\.animation\(|\.transition\(|UIView\.animate|CABasicAnimation/],
  ['motion', /reduceMotion|isReduceMotionEnabled|ReduceMotion/],
  ['setting', /forKey:\s*"|@AppStorage\("/],
];

/** Every item of a Swift source, a line at a time by pattern. */
export const extractSwift = (file: string, source: string): ReadonlyArray<Item> =>
  source.split('\n').flatMap((text, i) => {
    if (/^\s*\/\//.test(text)) return [];
    return SWIFT.filter(([, pattern]) => pattern.test(text)).map(([cls]) => ({
      cls,
      file,
      line: i + 1,
      text: squeeze(text),
    }));
  });

/** The web manifest's shown names. */
export const extractManifest = (file: string, source: string): ReadonlyArray<Item> =>
  source.split('\n').flatMap((text, i) => {
    const match = /^\s*"(name|short_name|description)"\s*:\s*"([^"]*)"/.exec(text);
    if (match === null) return [];
    return [{ cls: 'string' as const, file, line: i + 1, text: match[1] + ': ' + match[2] }];
  });

const glob = (root: string, pattern: string): ReadonlyArray<string> =>
  Array.from(new Bun.Glob(pattern).scanSync({ cwd: root, onlyFiles: true }));

/** The v2 sources under `root`, relative to it, sorted. */
export const sources = (root: string): ReadonlyArray<string> =>
  [
    ...glob(root, 'src/**/*.{ts,tsx}'),
    ...glob(root, 'app/**/*.{ts,tsx}'),
    ...glob(root, 'native/*/*.swift'),
    ...glob(root, 'vite/app.ts'),
    ...glob(root, 'public/manifest.webmanifest'),
  ]
    .filter((file) => !/\.test\.|\.d\.ts$|^src\/test\//.test(file))
    .sort();

/** Every item of every source under `root`. */
export const extract = (root: string): ReadonlyArray<Item> =>
  sources(root).flatMap((file) => {
    const source = readFileSync(join(root, file), 'utf8');
    if (file.endsWith('.swift')) return extractSwift(file, source);
    if (file.endsWith('.webmanifest')) return extractManifest(file, source);
    return extractTs(file, source);
  });

export interface Cite {
  readonly path: string;
  readonly from: number;
  readonly to: number;
}

export interface Ledger {
  readonly rows: ReadonlyArray<Cite>;
  readonly notBehaviour: ReadonlyArray<Cite>;
  readonly unreasoned: ReadonlyArray<string>;
}

const CITE =
  /([\w.()[\]/-]+\.(?:tsx?|swift|webmanifest)):(\d+(?:\s*[-–]\s*\d+)?(?:\s*,\s*\d+(?:\s*[-–]\s*\d+)?)*)/g;

/** The files and line spans `text` cites, as `path:12`, `path:3-9` or `path:4,7-8`. */
export const cites = (text: string): ReadonlyArray<Cite> =>
  Array.from(text.matchAll(CITE)).flatMap((match) =>
    (match[2] ?? '').split(',').map((span) => {
      const [from, to] = span.split(/[-–]/).map((n) => Number(n.trim()));
      return { path: match[1] ?? '', from: from ?? 0, to: to ?? from ?? 0 };
    }),
  );

/**
 * The ledger's cover: each row's v2 cell (the third cell of a table row whose
 * first cell is a row id, before the appendices), and each entry of its
 * "Not a behaviour" section (a list item: its cites, then its reason).
 */
export const readLedger = (text: string): Ledger => {
  const rows: Array<Cite> = [];
  const notBehaviour: Array<Cite> = [];
  const unreasoned: Array<string> = [];
  let section = '';
  for (const line of text.split('\n')) {
    if (line.startsWith('## ')) {
      section = line.slice(3).trim();
      continue;
    }
    if (/^not a behaviour/i.test(section)) {
      if (!line.startsWith('- ')) continue;
      const found = cites(line);
      const reason = line
        .replace(/\x60[^\x60]*\x60/g, '')
        .replace(/^-\s*/, '')
        .replace(/^[\s:—–-]+/, '')
        .trim();
      if (found.length === 0 || !/[A-Za-z]{3}/.test(reason)) unreasoned.push(line);
      else notBehaviour.push(...found);
      continue;
    }
    if (/^appendix/i.test(section)) continue;
    const cells = line.split('|').map((cell) => cell.trim());
    if (cells.length < 5 || !/^[A-Z]\d+[a-z]?$/.test(cells[1] ?? '')) continue;
    rows.push(...cites(cells[3] ?? ''));
  }
  return { rows, notBehaviour, unreasoned };
};

const holds = (cite: Cite, item: Item): boolean =>
  (item.file === cite.path || item.file.endsWith('/' + cite.path)) &&
  item.line >= cite.from &&
  item.line <= cite.to;

/** The items neither a row nor a "Not a behaviour" entry covers. */
export const uncovered = (items: ReadonlyArray<Item>, ledger: Ledger): ReadonlyArray<Item> =>
  items.filter(
    (item) =>
      !ledger.rows.some((cite) => holds(cite, item)) &&
      !ledger.notBehaviour.some((cite) => holds(cite, item)),
  );

export interface Report {
  readonly ok: boolean;
  readonly lines: ReadonlyArray<string>;
}

/** The check's report lines and whether it passed. */
export const check = (root: string, ledgerText: string): Report => {
  const ledger = readLedger(ledgerText);
  const missing = uncovered(extract(root), ledger);
  const seen = new Set<string>();
  const lines = [
    ...missing
      .map((item) => `uncovered ${item.cls} ${item.file}:${item.line} ${item.text}`)
      .filter((line) => !seen.has(line) && seen.add(line)),
    ...ledger.unreasoned.map((line) => `unreasoned ${line.trim()}`),
  ];
  return { ok: lines.length === 0, lines };
};

if (import.meta.main) {
  const root = join(import.meta.dir, '..');
  const ledgerPath =
    process.argv[2] ?? '/Users/cvr/Developer/personal/manna/tmp/orchestrate/hymnapp/one3-ledger.md';
  const result = check(root, readFileSync(ledgerPath, 'utf8'));
  for (const line of result.lines) console.log(line);
  console.log(
    `ledger-check: ${result.lines.length} findings over ${sources(root).length} sources against ${ledgerPath}`,
  );
  process.exit(Number(!result.ok));
}
