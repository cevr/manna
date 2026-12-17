import { describe, expect, it } from 'effect-bun-test';
import { Effect, Layer } from 'effect';
import { Command } from 'effect/cli';

import { find } from '../../src/commands/find.js';
import { CliProcess } from '../../src/services/process.js';
import { runCli } from '../lib/run-cli.js';

const command = find.pipe(
  Command.provide(() =>
    Layer.succeed(CliProcess, CliProcess.of({ exitFailure: Effect.die('exit 1'), pid: 0 })),
  ),
);

describe('manna find', () => {
  it.effect('names the build command in one line when no index is built', () =>
    Effect.gen(function* () {
      const result = yield* runCli(command, ['grace', 'for', 'the', 'sinner']);
      expect(result.success).toBe(false);
      expect(result.stdout).toBe('');
      expect(result.stderr.split('\n')).toHaveLength(1);
      expect(result.stderr).toContain('manna find --build');
    }),
  );

  it.effect('refuses a Bible book it cannot name', () =>
    Effect.gen(function* () {
      const result = yield* runCli(command, ['grace', '--book', 'Hezekiah']);
      expect(result.success).toBe(false);
      expect(result.stderr).toBe('manna find: no Bible book named "Hezekiah"');
    }),
  );
});
