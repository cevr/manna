/* oxlint-disable effect/noNodeBuiltinImport, effect/noNullish, effect/noTernary -- a source scan: it reads the steps' modules from disk. */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import {
  type Argument,
  type ParamPattern,
  type PropertyKey as Key,
  type MemberExpression,
  type TemplateLiteral,
  Visitor,
  parseSync,
} from 'oxc-parser';

/** A module allowed to start processes: what it runs, in a sentence, each command as written with `*` for a part filled in as it runs, and whether it also fetches. */
export interface Starter {
  readonly runs: string;
  readonly commands: ReadonlyArray<string>;
  readonly fetches?: boolean;
}

/** The names a module may use without binding them: the language's own and data types. Anything else of the host, any way to look one up by name, and any way to run text as code is a finding. */
const names = new Set(
  'Array Boolean Buffer Date Error Infinity JSON Map Math NaN Number Object Promise RegExp Response Set String URL URLSearchParams Uint8Array console undefined'.split(
    ' ',
  ),
);
/** The members of a host object a module may use; the object itself is never passed on. */
const members = new Map([
  ['Bun', new Set(['env', 'argv', 'file', 'write', 'sleep', 'serve'])],
  ['process', new Set(['exit'])],
]);
/** The names no module binds: a bound one would hide the host's. */
const host = new Set(
  'Bun process globalThis global self window eval Function require module fetch $'.split(' '),
);
/** The packages a module may import: data, pure code, and files. */
const packages = new Set([
  'effect',
  '@manna/hymnal/chord',
  '@manna/hymnal/recordings',
  'node:fs',
  'node:fs/promises',
]);
/** The properties that reach a function's maker, which runs text as code. */
const makers = new Set(['constructor', '__proto__', 'prototype']);

const boundIn = (pattern: ParamPattern | null | undefined): string[] => {
  if (!pattern) return [];
  if (pattern.type === 'Identifier') return [pattern.name];
  if (pattern.type === 'AssignmentPattern') return boundIn(pattern.left);
  if (pattern.type === 'RestElement') return boundIn(pattern.argument);
  if (pattern.type === 'TSParameterProperty') return boundIn(pattern.parameter);
  if (pattern.type === 'ArrayPattern') return pattern.elements.flatMap(boundIn);
  return pattern.properties.flatMap((e) => boundIn(e.type === 'RestElement' ? e : e.value));
};

const template = (t: TemplateLiteral) => t.quasis.map((q) => q.value.cooked ?? '*').join('*');
const word = (e: Argument | Key) => {
  if (e.type === 'Literal') return String(e.value);
  return e.type === 'TemplateLiteral' ? template(e) : '*';
};
/** A property's name, written plainly or as a text in brackets. */
const nameOf = (key: Key, computed: boolean) => {
  if (key.type === 'PrivateIdentifier') return key.name;
  return key.type === 'Identifier' && !computed ? key.name : word(key);
};
const propertyOf = (m: MemberExpression) => nameOf(m.property, m.computed);

interface Scan {
  readonly findings: ReadonlyArray<string>;
  readonly commands: ReadonlyArray<string>;
  readonly imports: ReadonlyArray<string>;
}

/** The module's own answer: what it does that it may not, the commands it starts, and the relative modules it imports. */
const scan = (source: string, starter: Starter | undefined): Scan => {
  const findings = new Set<string>();
  const commands: string[] = [];
  const imports: string[] = [];
  const mine = new Set<string>();
  const uses: string[] = [];
  /** The identifiers a parent has already read: a property's name, a started command's `$`, a host object at its allowed member. */
  const read = new Set<unknown>();
  let typing = 0;
  const typed = () => void typing++;
  const untyped = () => void typing--;
  const bind = (found: ReadonlyArray<string>) => {
    for (const name of found) {
      mine.add(name);
      if (host.has(name)) findings.add(`binds ${name}`);
    }
  };
  const from = (specifier: string, dollar: boolean) => {
    if (specifier.startsWith('.')) imports.push(specifier);
    else if (!packages.has(specifier) && !(dollar && starter !== undefined))
      findings.add(`imports ${specifier}`);
  };
  const member = (m: MemberExpression) => {
    if (!m.computed) read.add(m.property);
    const property = propertyOf(m);
    if (makers.has(property)) findings.add(`reads .${property}`);
    const of = m.object.type === 'Identifier' ? m.object.name : '';
    if (!m.computed && members.get(of)?.has(property)) read.add(m.object);
    if (m.object.type === 'MetaProperty' && !m.computed && ['url', 'dir'].includes(property))
      read.add(m.object);
  };
  const { program, errors } = parseSync('module.ts', source);
  if (errors.length > 0) findings.add('does not parse');
  new Visitor({
    ImportDeclaration: (n) => {
      const dollar =
        n.source.value === 'bun' &&
        n.specifiers.every(
          (s) =>
            s.type === 'ImportSpecifier' &&
            s.imported.type === 'Identifier' &&
            s.imported.name === '$' &&
            s.local.name === '$',
        );
      for (const s of n.specifiers) {
        read.add(s.local);
        if (s.type === 'ImportSpecifier') read.add(s.imported);
      }
      if (n.importKind === 'type') return;
      from(n.source.value, dollar);
      for (const s of n.specifiers) {
        if (s.type === 'ImportSpecifier' && s.importKind === 'type') continue;
        if (!(dollar && starter !== undefined)) bind([s.local.name]);
      }
    },
    ExportNamedDeclaration: (n) => {
      if (n.source !== null && n.exportKind !== 'type') from(n.source.value, false);
      for (const s of n.specifiers) {
        read.add(s.exported);
        if (n.source !== null) read.add(s.local);
      }
    },
    ExportAllDeclaration: (n) => {
      from(n.source.value, false);
      read.add(n.exported);
    },
    ImportExpression: () => void findings.add('imports as it runs'),
    TSImportEqualsDeclaration: () => void findings.add('imports as it runs'),
    MetaProperty: (n) => {
      read.add(n.meta);
      read.add(n.property);
      if (!read.has(n)) findings.add('uses import.meta');
    },
    VariableDeclarator: (n) => bind(boundIn(n.id)),
    FunctionDeclaration: (n) => bind([...boundIn(n.id), ...n.params.flatMap(boundIn)]),
    FunctionExpression: (n) => bind([...boundIn(n.id), ...n.params.flatMap(boundIn)]),
    ArrowFunctionExpression: (n) => bind(n.params.flatMap(boundIn)),
    ClassDeclaration: (n) => bind(boundIn(n.id)),
    ClassExpression: (n) => bind(boundIn(n.id)),
    CatchClause: (n) => bind(boundIn(n.param)),
    MemberExpression: member,
    Property: (n) => {
      if (!n.computed) read.add(n.key);
      const key = nameOf(n.key, n.computed);
      if (makers.has(key)) findings.add(`reads .${key}`);
    },
    MethodDefinition: (n) => void (!n.computed && read.add(n.key)),
    PropertyDefinition: (n) => void (!n.computed && read.add(n.key)),
    LabeledStatement: (n) => void read.add(n.label),
    BreakStatement: (n) => void read.add(n.label),
    ContinueStatement: (n) => void read.add(n.label),
    TaggedTemplateExpression: (n) => {
      if (starter === undefined || n.tag.type !== 'Identifier' || n.tag.name !== '$') return;
      read.add(n.tag);
      commands.push(template(n.quasi));
    },
    CallExpression: (n) => {
      const [argv] = n.arguments;
      const called = n.callee;
      if (starter === undefined || called.type !== 'MemberExpression' || called.computed) return;
      if (called.object.type !== 'Identifier' || called.object.name !== 'Bun') return;
      if (propertyOf(called) !== 'spawn' || argv?.type !== 'ArrayExpression') return;
      read.add(called.object);
      commands.push(
        argv.elements
          .map((e) => (e === null || e.type === 'SpreadElement' ? '*' : word(e)))
          .join(' '),
      );
    },
    TSTypeAnnotation: typed,
    'TSTypeAnnotation:exit': untyped,
    TSTypeReference: typed,
    'TSTypeReference:exit': untyped,
    TSTypeQuery: typed,
    'TSTypeQuery:exit': untyped,
    TSFunctionType: typed,
    'TSFunctionType:exit': untyped,
    TSInterfaceDeclaration: typed,
    'TSInterfaceDeclaration:exit': untyped,
    TSTypeAliasDeclaration: typed,
    'TSTypeAliasDeclaration:exit': untyped,
    TSTypeParameterInstantiation: typed,
    'TSTypeParameterInstantiation:exit': untyped,
    TSTypeParameterDeclaration: typed,
    'TSTypeParameterDeclaration:exit': untyped,
    TSTypeLiteral: typed,
    'TSTypeLiteral:exit': untyped,
    Identifier: (n) => {
      if (typing === 0 && !read.has(n)) uses.push(n.name);
    },
  }).visit(program);
  for (const name of uses)
    if (
      (!mine.has(name) && !names.has(name) && !(name === 'fetch' && starter?.fetches)) ||
      (host.has(name) && name !== 'fetch')
    )
      findings.add(`uses ${name}`);
  return { findings: [...findings], commands, imports };
};

/** The file a relative import names, by the endings the bundlers try. */
const fileOf = (from: string, specifier: string, has: (file: string) => boolean) =>
  ['', '.ts', '.tsx', '.ios.ts', '.ios.tsx', '.json', '/index.ts']
    .map((end) => resolve(dirname(from), specifier) + end)
    .find(has);

/**
 * Every finding in the modules `entries` reach by their imports, the
 * entries among them: a module off the `starters` list may start no process
 * and name nothing that could, and one on it runs its listed commands and no
 * other. `written` stands in for files on disk.
 */
export const processFindings = (
  entries: ReadonlyArray<string>,
  starters: ReadonlyMap<string, Starter>,
  written: ReadonlyMap<string, string> = new Map(),
) => {
  const has = (file: string) =>
    written.has(file) || (/\.(tsx?|json)$/.test(file) && existsSync(file));
  const reached = new Set<string>(entries);
  const findings: string[] = [];
  for (const file of reached) {
    if (file.endsWith('.json')) continue;
    const starter = starters.get(file);
    const found = scan(written.get(file) ?? readFileSync(file, 'utf8'), starter);
    const listed = starter?.commands ?? [];
    const next = found.imports.map((specifier) => ({
      specifier,
      to: fileOf(file, specifier, has),
    }));
    findings.push(
      ...[
        ...found.findings,
        ...found.commands.filter((c) => !listed.includes(c)).map((c) => `runs ${c}`),
        ...listed.filter((c) => !found.commands.includes(c)).map((c) => `never runs ${c}`),
        ...next
          .filter(({ to }) => to === undefined)
          .map(({ specifier }) => `imports ${specifier}, not found`),
      ].map((f) => `${file}: ${f}`),
    );
    for (const { to } of next) if (to !== undefined) reached.add(to);
  }
  return { findings, reached: [...reached] };
};
