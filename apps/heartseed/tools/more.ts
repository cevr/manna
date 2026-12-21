/* oxlint-disable effect/noNullish -- a repo tool at a host boundary: it reads the parser's own nodes, whose absent parts are null. */

/**
 * What Heartseed's ledger check reads beyond the shared reading
 * (`@manna/sim/ledger`), so a part that carries no role, handler or name of
 * its own is still an item. It reads a TypeScript source once more:
 * - `feel`: a JSX attribute that shapes how a control or a surface answers
 *   (`FEEL_ATTRIBUTE`: `hitSlop`, `disabled`, `scrollEnabled`,
 *   `presentationStyle`, …); a style under `pressed`; a call of
 *   `useSafeAreaInsets` or `scrollTo`; and each of the app's own components
 *   where it is drawn, with its props (`<Pulse busy />`). A style that sizes
 *   or colours a part at rest is not seen.
 * - `native`: a member read on `One`, on one of React Native's `HOST` names
 *   (`Appearance`, `AppState`, `Linking`, `Vibration`, `StatusBar`, …), on a
 *   name imported from a `.swift` source, or on one from a package outside
 *   `KNOWN_SOURCE`; a call of such a package's name, and either kind drawn
 *   as JSX. Another React Native component is not seen as native.
 * - `state`: a call of `runtime.atom`, `runtime.fn`, `Atom.runtime`,
 *   `useRef`, `useTransition`, `MutableRef.make` or
 *   `SubscriptionRef.make`, a React hook that holds state called through its
 *   namespace (`React.useState`), and a module's own `let`. A `Map` or
 *   `Set` a module holds is not seen.
 * - `animation`: a `setTimeout`, an `Effect.sleep`, `timeout` or `delay`,
 *   a `Duration` or `Schedule` made; a `transform` or an `opacity` in a style
 *   or a keyframe; and each number bound to a constant, whatever its name:
 *   the bare number of any `const`, those of an object named in capitals or by
 *   `TIMED`. A number written where it is used is not seen, but on a line
 *   that is an item otherwise.
 * - `setting`: the text a `*_KEY` or `*_PREFIX` constant holds, the literal
 *   key of a store's call (`AsyncStorage.setItem`, `kv.set`), and any text in
 *   the shape of a key of this app (`heartseed/…`).
 * - `string`: a phrase (words with a space between them, or a value and a
 *   word) wherever it is written, and a capitalized word a function or an
 *   arrow returns, a conditional gives or a property other than a tag holds.
 *   A log line is not seen, nor is a lower-case word alone.
 *
 * What a cited line says is held beside this, by `./held.ts`.
 *
 * Swift is read a line at a time: `native` is a `func` a module offers, an
 * audio session, a permission, a download, a system sound or a system
 * notification; `animation` a wait or a timeout; `string` a phrase.
 */

import {
  type Item,
  type ItemClass,
  extractSwift,
  extractTs,
  keyName,
  lineAt,
  lineStarts,
  numbers,
  pathOf,
  shown,
  squeeze,
  textOf,
  unwrap,
} from '@manna/sim/ledger';
import { Predicate } from 'effect';
import {
  type CallExpression,
  type Expression,
  type ImportDeclaration,
  type JSXOpeningElement,
  type ObjectProperty,
  type VariableDeclarator,
  parseSync,
  Visitor,
} from 'oxc-parser';

const FEEL_ATTRIBUTE =
  /^(hitSlop|disabled|scrollEnabled|contentOffset|scrollEventThrottle|animationType|presentationStyle|allowSwipeDismissal|backdropColor|visible|defaultSource|resizeMode|keyboard\w+|numberOfLines|adjustsFontSizeToFit|allowFontScaling|maxFontSizeMultiplier)$/;
const FEEL_CALL = /(^useSafeAreaInsets|\.scrollTo\w*)$/;
const STATE_CALL =
  /^(runtime\.(atom|fn)|Atom\.runtime|useRef|useTransition|MutableRef\.make|SubscriptionRef\.make|\w+\.use(State|Reducer|Ref|Transition|SharedValue|SyncExternalStore))$/;
const TIMED_CALL = /^(setTimeout|Effect\.(sleep|timeout|delay)|Duration\.\w+|Schedule\.\w+)$/;
const TIMED =
  /(^(hold|rest|fade|cycle)$|MOTION|LONG_PRESS|WAIT|GRACE|ATTEMPTS|RESTS|SPEEDS|SECONDS|EDGE_KEEP|GAP|PEEK_CAP)/;
const HOST = /^(One|Appearance|AppState|Linking|Vibration|StatusBar|Share|Keyboard|Settings)$/;
const HOST_SOURCE = /^(one|react-native)$/;
const KNOWN_SOURCE =
  /^(\.|react$|react-native(-reanimated|-gesture-handler|-safe-area-context)?$|one$|effect(\/|$)|@effect\/|@manna\/|virtual:|node:|ts-fsrs$)/;
const STORED_NAME = /(_KEY|_PREFIX)$/;
const TAG_KEY = /^(_tag|type|status|kind|id|testID|weight|cause)$/;
const STORED_KEY = /^heartseed\/[a-z][a-z/]*$/;
const STORE_CALL =
  /(^|\.)(getItem|setItem|removeItem)$|(kv|store|storage|settings|prefs|defaults)\.(get|set|remove|delete|has|modify)$/i;
const PHRASE = /[\p{L}’'}][,.?!:;]* [\p{L}$·‹]/u;
const CONSTANT = /^[A-Z][A-Z0-9_]*$/;
const STYLE_VALUE = /^(transform|opacity)$/;
const WORD_SHOWN = /^[A-Z][a-z]+$/;
const LOG = /^Effect\.(log\w*|annotateLogs|die\w*)$/;

const SWIFT: ReadonlyArray<readonly [ItemClass, RegExp]> = [
  [
    'native',
    /^ {2}(static )?func |AVAudioSession|AVAudioEngine\(|requestRecordPermission|requestAuthorization|URLSessionConfiguration|isExcludedFromBackup|AudioServices\w+\(|didReceiveMemoryWarning/,
  ],
  ['animation', /Task\.sleep|asyncAfter|timeInterval|timeoutInterval/],
];

/** The items Heartseed's check adds to a TypeScript source's shared ones. */
export const extractMore = (file: string, source: string): ReadonlyArray<Item> => {
  const parsed = parseSync(file, source, { lang: (file.endsWith('.tsx') && 'tsx') || 'ts' });
  const starts = lineStarts(source);
  const items: Array<Item> = [];
  const native = new Set<string>();
  const packaged = new Set<string>();
  const drawn = new Set<string>();
  const quiet = new Set<number>();
  const children: Array<JSXOpeningElement> = [];
  const keys: Array<{ readonly start: number; readonly text: string }> = [];
  const add = (cls: ItemClass, start: number, text: string) =>
    items.push({ cls, file, line: lineAt(starts, start), text: squeeze(text) });
  const slice = (node: { readonly start: number; readonly end: number }) =>
    source.slice(node.start, node.end);
  const words = (expression: Expression) => {
    for (const literal of shown(expression)) {
      const text = textOf(source, literal);
      if (WORD_SHOWN.test(text)) add('string', literal.start, 'word: ' + text);
    }
  };
  const phrase = (start: number, text: string) => {
    if (!quiet.has(start) && PHRASE.test(text)) add('string', start, 'phrase: ' + text);
  };
  const imported = (node: ImportDeclaration) => {
    const from = node.source.value;
    for (const each of node.specifiers) {
      const name = each.local.name;
      if (from.endsWith('.swift') || (HOST_SOURCE.test(from) && HOST.test(name))) native.add(name);
      if (!KNOWN_SOURCE.test(from) && !from.endsWith('.swift')) packaged.add(name);
      if (from.startsWith('.') && !from.endsWith('.swift')) drawn.add(name);
    }
  };
  const call = (node: CallExpression) => {
    const path = pathOf(node.callee);
    const head = slice(node).split('\n')[0] ?? '';
    if (FEEL_CALL.test(path)) add('feel', node.start, head);
    if (STATE_CALL.test(path)) add('state', node.start, head);
    if (TIMED_CALL.test(path)) add('animation', node.start, head);
    if (packaged.has(path)) add('native', node.start, head);
    const key = node.arguments[0];
    if (STORE_CALL.test(path) && key?.type === 'Literal' && Predicate.isString(key.value))
      keys.push({ start: key.start, text: key.value });
    if (LOG.test(path)) for (const argument of node.arguments) quiet.add(argument.start);
  };
  const declarator = (node: VariableDeclarator) => {
    if (node.id.type !== 'Identifier' || node.init === null) return;
    const id = node.id.name;
    const init = unwrap(node.init);
    const bare = init.type === 'Literal' || init.type === 'UnaryExpression';
    if (bare || CONSTANT.test(id) || TIMED.test(id))
      for (const n of numbers(node.init, id))
        if (CONSTANT.test(id) || !n.name.endsWith(' 0')) add('animation', n.start, n.name);
    if (/^[A-Z]/.test(id)) drawn.add(id);
    if (!STORED_NAME.test(id)) return;
    for (const key of shown(node.init)) keys.push({ start: key.start, text: textOf(source, key) });
  };
  const property = (node: ObjectProperty) => {
    const key = keyName(node.key);
    if (STYLE_VALUE.test(key)) add('animation', node.start, slice(node));
    if (TAG_KEY.test(key)) return;
    words(node.value);
  };
  new Visitor({
    ImportDeclaration: imported,
    CallExpression: call,
    VariableDeclarator: declarator,
    MemberExpression: (node) => {
      const object = unwrap(node.object);
      if (object.type !== 'Identifier') return;
      if (native.has(object.name) || packaged.has(object.name))
        add('native', node.start, slice(node));
    },
    JSXAttribute: (node) => {
      if (node.name.type === 'JSXIdentifier' && FEEL_ATTRIBUTE.test(node.name.name))
        add('feel', node.start, slice(node));
    },
    LogicalExpression: (node) => {
      if (node.left.type === 'Identifier' && node.left.name === 'pressed')
        add('feel', node.start, slice(node));
    },
    ObjectExpression: (node) => {
      for (const each of node.properties) if (each.type === 'Property') property(each);
    },
    ReturnStatement: (node) => {
      if (node.argument !== null) words(node.argument);
    },
    ArrowFunctionExpression: (node) => {
      if (node.body.type !== 'BlockStatement') words(node.body);
    },
    ConditionalExpression: words,
    Literal: (node) => {
      if (!Predicate.isString(node.value)) return;
      phrase(node.start, node.value);
      if (STORED_KEY.test(node.value)) keys.push({ start: node.start, text: node.value });
    },
    TemplateLiteral: (node) => phrase(node.start, slice(node)),
    FunctionDeclaration: (node) => {
      if (node.id !== null) drawn.add(node.id.name);
    },
    JSXOpeningElement: (node) => {
      if (node.name.type === 'JSXIdentifier' && /^[A-Z]/.test(node.name.name)) children.push(node);
    },
  }).visit(parsed.program);
  for (const node of children) {
    const name = slice(node.name);
    if (drawn.has(name)) add('feel', node.start, slice(node));
    if (native.has(name) || packaged.has(name)) add('native', node.start, slice(node));
  }
  for (const node of parsed.program.body)
    if (node.type === 'VariableDeclaration' && node.kind === 'let')
      add('state', node.start, slice(node));
  const stored = new Map(keys.map((key) => [key.start, key.text]));
  for (const [start, text] of stored) add('setting', start, text);
  return items;
};

const swiftMore = (file: string, source: string): ReadonlyArray<Item> =>
  source.split('\n').flatMap((text, i) => {
    if (/^\s*\/\//.test(text)) return [];
    return SWIFT.filter(([, pattern]) => pattern.test(text)).map(([cls]) => ({
      cls,
      file,
      line: i + 1,
      text: squeeze(text),
    }));
  });

/** Every item of one source, shared and Heartseed's own. */
export const extractAll = (file: string, source: string): ReadonlyArray<Item> => {
  if (file.endsWith('.swift')) return [...extractSwift(file, source), ...swiftMore(file, source)];
  return [...extractTs(file, source), ...extractMore(file, source)];
};
