import { fileURLToPath } from 'node:url';

import type { OneProjectOptions } from 'one';

import { ensureHymnalData } from './config/hymnal-data';
import { jsExtensionAliases } from './config/js-extension';

ensureHymnalData();

const root = fileURLToPath(new URL('.', import.meta.url));
/** The workspace sources the native build reads whose imports carry a `.js` extension (`config/js-extension.ts`). */
const jsExtensionDirs = ['../../../packages/hymnal/src', '../../../packages/core/src/bible'].map(
  (dir) => fileURLToPath(new URL(dir, import.meta.url)),
);

/**
 * The bundled hymnal's replaced modules (`bun vite/hymnal-gen.ts`), read in
 * place of v2's virtual modules, and One 3's key-value store in place of v2's
 * (`state/key-value.ts`).
 */
const replaced = {
  '~/key-value': './state/key-value.ts',
  'virtual:hymnal': '../.one-hymnal/hymnal.js',
  'virtual:hymnal-chords': '../.one-hymnal/hymnal-chords.js',
  'virtual:hymnal-timing': '../.one-hymnal/hymnal-timing.js',
  'virtual:hymnal-indexes': '../.one-hymnal/hymnal-indexes.js',
};

export default {
  routesDirectory: 'routes',
  web: { defaultRenderMode: 'ssg' },
  config: { tsConfigPaths: true },
  alias: {
    web: replaced,
    native: { ...replaced, ...jsExtensionAliases(root, jsExtensionDirs) },
  },
  app: { name: 'Hymnal 3', scheme: 'hymnal' },
  native: {
    reactNative: false,
    app: {
      ios: { bundleId: 'im.cvr.hymnal.one3', deploymentTarget: '17.0' },
      audio: { background: true },
    },
  },
} satisfies OneProjectOptions;
