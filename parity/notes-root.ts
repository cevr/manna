/* oxlint-disable effect/noAsyncFunction, effect/noGlobals -- a preload runs inside the TypeScript CLI's process, before any runtime of its own. */
import { plugin } from 'bun';

/** Preloaded into the TypeScript CLI by the suites of the commands that keep
 *  documents: from source it reads `packages/cli/outputs`, and this makes that
 *  the `outputs` of the folder that MANNA_CLI_ROOT names, as in the port. */
plugin({
  name: 'manna-cli-root',
  setup(build) {
    build.onLoad({ filter: /\/packages\/cli\/src\/lib\/paths\.ts$/ }, async ({ path }) => ({
      loader: 'ts',
      contents: (await Bun.file(path).text()).replace(
        "[getCliRoot(), 'outputs'",
        "[process.env['MANNA_CLI_ROOT'] ?? getCliRoot(), 'outputs'",
      ),
    }));
  },
});
