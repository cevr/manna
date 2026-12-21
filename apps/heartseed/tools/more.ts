/* oxlint-disable effect/noNullish -- a repo tool at a host boundary: it reads the parser's own nodes, whose absent parts are null. */

/**
 * What Heartseed's ledger check reads beyond the shared reading
 * (`@manna/sim/ledger`), so a part that carries no role, handler or name of
 * its own is still an item. It reads a TypeScript source once more:
 * - `feel`: a JSX attribute that shapes how a control or a surface answers
 *   (`FEEL_ATTRIBUTE`: `hitSlop`, `disabled`, `scrollEnabled`,
 *   `presentationStyle`, …); a style under `pressed`; a call of
 *   `useSafeAreaInsets` or `scrollTo`. A style that sizes or colours a part
 *   at rest is not seen.
 * - `native`: a member read on `One`, on React Native's `Appearance` or
 *   `AppState`, or on a name imported from a `.swift` source. A React
 *   Native component is not seen as native.
 * - `state`: a call of `runtime.atom`, `runtime.fn`, `Atom.runtime`,
 *   `useRef`, `useTransition`, `MutableRef.make` or
 *   `SubscriptionRef.make`.
 * - `animation`: a `setTimeout`, an `Effect.sleep`, `timeout` or `delay`,
 *   a `Duration` or `Schedule` made, and each number bound to a name of
 *   `TIMED` (`LONG_PRESS`, `MOTION`, `RESTS`, `hold`, …).
 * - `setting`: the text a `*_KEY` or `*_PREFIX` constant holds.
 * - `string`: a phrase (words with a space between them) wherever it is
 *   written, and a capitalized word a function returns, a conditional
 *   gives or a property other than a tag holds. A log line is not seen, nor
 *   is a lower-case word alone.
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
  type ObjectProperty,
  type VariableDeclarator,
  parseSync,
  Visitor,
} from 'oxc-parser';

const FEEL_ATTRIBUTE =
  /^(hitSlop|disabled|scrollEnabled|contentOffset|scrollEventThrottle|animationType|presentationStyle|allowSwipeDismissal|backdropColor|visible|defaultSource|resizeMode|keyboard\w+|numberOfLines|adjustsFontSizeToFit|allowFontScaling|maxFontSizeMultiplier)$/;
const FEEL_CALL = /(^useSafeAreaInsets|\.scrollTo\w*)$/;
const STATE_CALL =
  /^(runtime\.(atom|fn)|Atom\.runtime|useRef|useTransition|MutableRef\.make|SubscriptionRef\.make)$/;
const TIMED_CALL = /^(setTimeout|Effect\.(sleep|timeout|delay)|Duration\.\w+|Schedule\.\w+)$/;
const TIMED =
  /(^(hold|rest|fade|cycle)$|MOTION|LONG_PRESS|WAIT|GRACE|ATTEMPTS|RESTS|SPEEDS|SECONDS|EDGE_KEEP|GAP|PEEK_CAP)/;
const HOST = /^(One|Appearance|AppState)$/;
const HOST_SOURCE = /^(one|react-native)$/;
const STORED_NAME = /(_KEY|_PREFIX)$/;
const TAG_KEY = /^(_tag|type|status|kind|id|testID|weight|cause)$/;
const PHRASE = /[\p{L}’'}][,.?!:;]* [\p{L}$·‹]/u;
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
  const quiet = new Set<number>();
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
    }
  };
  const call = (node: CallExpression) => {
    const path = pathOf(node.callee);
    const head = slice(node).split('\n')[0] ?? '';
    if (FEEL_CALL.test(path)) add('feel', node.start, head);
    if (STATE_CALL.test(path)) add('state', node.start, head);
    if (TIMED_CALL.test(path)) add('animation', node.start, head);
    if (LOG.test(path)) for (const argument of node.arguments) quiet.add(argument.start);
  };
  const declarator = (node: VariableDeclarator) => {
    if (node.id.type !== 'Identifier' || node.init === null) return;
    const id = node.id.name;
    if (TIMED.test(id)) for (const n of numbers(node.init, id)) add('animation', n.start, n.name);
    if (!STORED_NAME.test(id)) return;
    for (const key of shown(node.init)) add('setting', key.start, textOf(source, key));
  };
  const property = (node: ObjectProperty) => {
    if (node.key.type === 'Identifier' && TAG_KEY.test(node.key.name)) return;
    words(node.value);
  };
  new Visitor({
    ImportDeclaration: imported,
    CallExpression: call,
    VariableDeclarator: declarator,
    MemberExpression: (node) => {
      const object = unwrap(node.object);
      if (object.type !== 'Identifier') return;
      if (native.has(object.name)) add('native', node.start, slice(node));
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
    ConditionalExpression: words,
    Literal: (node) => {
      if (Predicate.isString(node.value)) phrase(node.start, node.value);
    },
    TemplateLiteral: (node) => phrase(node.start, slice(node)),
  }).visit(parsed.program);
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
