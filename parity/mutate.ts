#!/usr/bin/env bun

import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, Schema, Stdio, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import type { Result } from './process.ts';
import { Mutant } from './suite.ts';

const text = <E>(stream: Stream.Stream<Uint8Array, E>) =>
  Stream.mkString(Stream.decodeText(stream));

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

/** A result damaged in the mutant's way. */
const damaged = (mutant: typeof Mutant.Type, result: typeof Result.Type): typeof Result.Type => {
  switch (mutant) {
    case 'drop-newline':
      return { ...result, out: result.out.replace(/\n$/, '') };
    case 'swap-status':
      return { ...result, code: [3, 0][Math.min(result.code, 1)] ?? 0 };
    case 'reorder-keys':
      return { ...result, out: reordered(result.out) };
    case 'drop-stderr':
      return { ...result, err: '' };
    case 'empty':
      return { ...result, out: '' };
    case 'none':
    case 'reorder-arguments':
      return result;
  }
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
  const [out, err, code] = yield* Effect.all(
    [text(child.stdout), text(child.stderr), child.exitCode],
    { concurrency: 3 },
  );
  const result = damaged(mutant, { out, err, code: Number(code) });
  yield* Stream.run(Stream.make(result.out), stdio.stdout());
  yield* Stream.run(Stream.make(result.err), stdio.stderr());
  yield* Effect.sync(() => {
    process.exitCode = result.code;
  });
}).pipe(Effect.scoped, Effect.provide(BunServices.layer), BunRuntime.runMain);
