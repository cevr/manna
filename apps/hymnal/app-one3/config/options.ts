import { fileURLToPath } from 'node:url';

import type { OneProjectOptions } from 'one';

import { jsExtensionBrowserSources, jsExtensionSources } from './js-extension';

/** The workspace sources the app reads whose imports carry a `.js` extension (`js-extension.ts`). */
const jsExtensionDirs = [
  '../../../../packages/hymnal/src',
  '../../../../packages/core/src/bible',
].map((dir) => fileURLToPath(new URL(dir, import.meta.url)));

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

/**
 * The React modules the app and One's web code import, each the workspace's
 * own. One's dev server gives its own code the React copy inside the `one`
 * binary and the app the workspace's, and a page rendered with two Reacts is
 * a 500; `one build` takes the workspace's for both. `react/jsx-runtime`
 * stays One's: its web runtime wraps React's.
 */
const projectReact = Object.fromEntries(
  ['react', 'react-dom', 'react-dom/client', 'react-dom/server.edge'].map((name) => [name, name]),
);

/** The app's home-screen name and its bundle id, and the `one` command that builds it (`dev`, `build`). */
export interface AppBuild {
  readonly name: string;
  readonly bundleId: string;
  readonly command: string;
}

/**
 * Every option One builds the app with, for what `one.config.ts` reads from
 * its process. Building them reads no variable and no generated file, so a
 * test reads the options whole; One takes their paths from the app's folder.
 * Only the dev server gets the browser's `.js` resolver: given to `one build`
 * it makes a random crash of One's more frequent, and that build needs none.
 */
export const oneOptions = ({ name, bundleId, command }: AppBuild): OneProjectOptions => ({
  routesDirectory: 'routes',
  web: { defaultRenderMode: 'ssg' },
  config: { tsConfigPaths: true },
  alias: {
    web: { ...replaced, ...projectReact },
    native: replaced,
  },
  nativeCompiler: { plugins: [jsExtensionSources(jsExtensionDirs)] },
  ...(command === 'dev' && { bun: { plugins: [jsExtensionBrowserSources(jsExtensionDirs)] } }),
  app: { name, scheme: 'hymnal' },
  native: {
    reactNative: false,
    app: {
      ios: { bundleId, deploymentTarget: '17.0' },
      audio: {
        background: true,
        microphone: 'Hymnal listens to your guitar to tune it. Nothing is recorded or kept.',
      },
    },
  },
});
