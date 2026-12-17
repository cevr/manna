import type { BunPlugin } from 'bun';
import { dirname, join, resolve } from 'node:path';

import { sourceReaderStamp } from '@manna/core/find/bun';

import { cliDefines } from './cli-defines.js';

/** How transformers.js's node build loads its ONNX runtime: a `createRequire` call the bundler
 *  cannot follow, so a compiled binary would carry no onnxruntime-node and every embedding (find's
 *  and search's vector leg) would fail with "Cannot find module 'onnxruntime-node'". */
const HIDDEN_ONNX_REQUIRE = 'requireFromHere("onnxruntime-node")';

/** The same load as a plain `require`, which the bundler embeds, native binding and all. */
const VISIBLE_ONNX_REQUIRE = 'require("onnxruntime-node")';

/** The plugins every compile of the CLI runs: onnxruntime-node made visible to the bundler, and
 *  sharp (an image library transformers.js imports and the CLI never calls) stubbed. */
export const compilePlugins = (cliRoot: string): BunPlugin[] => [
  {
    name: 'bundle-onnxruntime-node',
    setup(builder) {
      builder.onLoad({ filter: /transformers\.node\.mjs$/u }, async (args) => {
        const source = await Bun.file(args.path).text();
        if (!source.includes(HIDDEN_ONNX_REQUIRE)) {
          throw new Error(
            `${args.path} no longer loads onnxruntime-node by ${HIDDEN_ONNX_REQUIRE}`,
          );
        }
        return {
          contents: source.replace(HIDDEN_ONNX_REQUIRE, VISIBLE_ONNX_REQUIRE),
          loader: 'js',
        };
      });
    },
  },
  {
    name: 'stub-sharp',
    setup(builder) {
      builder.onResolve({ filter: /^sharp$/u }, () => ({
        path: join(cliRoot, 'scripts', 'sharp-stub.ts'),
      }));
    },
  },
];

/** The globals a compiled CLI carries: its commit, and the pioneer reader's stamp as computed from
 *  source, so the find index a binary builds and the one a source run builds read current in both. */
export const compileDefines = (commit: string) => ({
  ...cliDefines(commit),
  'globalThis.__MANNA_FIND_READER_STAMP__': JSON.stringify(sourceReaderStamp()),
});

/** Where the installed onnxruntime-node keeps its native dylibs for this platform: the version the
 *  embedded binding was built against. */
export const onnxNativeDir = (cliRoot: string): string => {
  const transformers = Bun.resolveSync(
    '@huggingface/transformers/package.json',
    resolve(cliRoot, '..', 'core'),
  );
  const onnx = Bun.resolveSync('onnxruntime-node/package.json', dirname(transformers));
  return join(dirname(onnx), 'bin', 'napi-v6', 'darwin', 'arm64');
};
