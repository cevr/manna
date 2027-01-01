#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Schema, Stdio, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { Mutant } from './suite.ts';

/** The output with the first two members of its first JSON object that
 *  opens with two plain values swapped: on one line, or as two adjacent
 *  indented lines. */
const reordered = (out: string): string => {
  const scalar = /"(?:[^"\\]|\\.)*"|-?\d[\d.eE+-]*|true|false|null/.source;
  const member = `"[^"]*":(?:${scalar})`;
  const compact = new RegExp(`\\{(${member}),(${member})(?=[,}])`);
  if (compact.test(out)) return out.replace(compact, '{$2,$1');
  const lines = out.split('\n');
  const indented = /^\s+"[^"]+": .*,$/;
  const at = lines.findIndex((line, i) => indented.test(line) && indented.test(lines[i + 1] ?? ''));
  if (at < 0) return out;
  return [...lines.slice(0, at), ...lines.slice(at, at + 2).reverse(), ...lines.slice(at + 2)].join(
    '\n',
  );
};

/** The output damaged in the mutant's way. */
const damaged = (mutant: typeof Mutant.Type, out: string): string => {
  switch (mutant) {
    case 'drop-newline':
      return out.replace(/\n$/, '');
    case 'reorder-keys':
      return reordered(out);
    case 'empty':
      return '';
    case 'none':
    case 'swap-status':
    case 'drop-stderr':
    case 'reorder-arguments':
      return out;
  }
};

/** How much of the output so far the mutant leaves alone whatever follows. That
 *  much is passed on at once: a step that is killed has said it. */
const settled = (mutant: typeof Mutant.Type, out: string): number => {
  switch (mutant) {
    case 'drop-newline':
      return out.replace(/\n$/, '').length;
    case 'reorder-keys':
      return `${out}{`.indexOf('{');
    case 'empty':
      return 0;
    case 'none':
    case 'swap-status':
    case 'drop-stderr':
    case 'reorder-arguments':
      return out.length;
  }
};

const damagedStream = <E>(mutant: typeof Mutant.Type, stream: Stream.Stream<Uint8Array, E>) => {
  let waiting = '';
  return Stream.decodeText(stream).pipe(
    Stream.map((some) => {
      const out = waiting + some;
      const at = settled(mutant, out);
      waiting = out.slice(at);
      return out.slice(0, at);
    }),
    Stream.concat(Stream.suspend(() => Stream.make(damaged(mutant, waiting)))),
  );
};

const statusAfter = (mutant: typeof Mutant.Type, code: number) => {
  if (mutant === 'swap-status') return [3, 0][Math.min(code, 1)] ?? 0;
  return code;
};

const errorsAfter = <E>(mutant: typeof Mutant.Type, stream: Stream.Stream<Uint8Array, E>) => {
  if (mutant === 'drop-stderr') return Stream.filter(stream, () => false);
  return stream;
};

/** The arguments in the order this mutant hands them on. */
const handedOn = (mutant: typeof Mutant.Type, args: ReadonlyArray<string>) => {
  if (mutant === 'reorder-arguments') return args.toReversed();
  return args;
};

/** `mutate.ts <mutant> <candidate...> -- <args...>`: runs the candidate on the
 *  arguments and passes its result on, damaged in one named way. */
Effect.gen(function* () {
  const stdio = yield* Stdio.Stdio;
  const spawner = yield* ChildProcessSpawner;
  const [name = '', ...rest] = yield* stdio.args;
  const mutant = yield* Schema.decodeUnknownEffect(Mutant)(name);
  const split = rest.indexOf('--');
  const [command = '', ...prefix] = rest.slice(0, split);
  const child = yield* spawner.spawn(
    ChildProcess.make(command, [...prefix, ...handedOn(mutant, rest.slice(split + 1))], {
      detached: false,
      stdin: 'inherit',
      forceKillAfter: '5 seconds',
    }),
  );
  const [code] = yield* Effect.all(
    [
      child.exitCode,
      Stream.run(damagedStream(mutant, child.stdout), stdio.stdout()),
      Stream.run(errorsAfter(mutant, child.stderr), stdio.stderr()),
    ],
    { concurrency: 3 },
  );
  yield* Effect.sync(() => {
    process.exitCode = statusAfter(mutant, Number(code));
  });
}).pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
