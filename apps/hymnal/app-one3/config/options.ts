import { fileURLToPath } from 'node:url';

import type { OneProjectOptions } from 'one';

import { app as v2 } from '../../vite/app';
import { jsExtensionBrowserSources } from './js-extension';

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

/** A file v2's manifest (`vite/app.ts`) names from `apps/hymnal`, named from this app's folder, where One reads it. */
const above = (file: string) => file.replace(/^\.\//, '../');

/** A face of the icon or the launch screen, its picture named from this app's folder. */
const face = <A extends { readonly source: string }>(of: A) => ({
  ...of,
  source: above(of.source),
});

/** The app's bundle id, and the arguments of the `one` process that builds it. */
export interface AppBuild {
  readonly bundleId: string;
  readonly argv: ReadonlyArray<string>;
}

/**
 * Whether One's process, by its arguments, is the dev server. One takes its
 * command first, after the runtime and its own path, and refuses a flag before
 * it. `NODE_ENV` cannot tell: One's binary writes it into `one.config.ts` as
 * `development` when it was unset, for a build as for the dev server.
 */
const isDevServer = (argv: ReadonlyArray<string>) => argv[2] === 'dev';

/**
 * Every option One builds the app with, for what `one.config.ts` reads from
 * its process. The name, the icon and the launch screen are v2's
 * (`vite/app.ts`), so the two apps wear one face. Building them reads no variable and no generated file, so a
 * test reads the options whole; One takes their paths from the app's folder.
 * Only the dev server gets the browser's `.js` resolver: given to `one build`
 * it makes a random crash of One's more frequent, and that build needs none.
 */
export const oneOptions = ({ bundleId, argv }: AppBuild): OneProjectOptions => ({
  routesDirectory: 'routes',
  web: { defaultRenderMode: 'ssg' },
  config: { tsConfigPaths: true },
  alias: {
    web: { ...replaced, ...projectReact },
    native: replaced,
  },
  ...(isDevServer(argv) && { bun: { plugins: [jsExtensionBrowserSources(jsExtensionDirs)] } }),
  app: {
    name: v2.name,
    scheme: 'hymnal',
    icon: {
      ...face(v2.icon),
      dark: face(v2.icon.dark),
      tinted: face(v2.icon.tinted),
    },
  },
  native: {
    reactNative: false,
    app: {
      splash: { ...face(v2.splash), dark: face(v2.splash.dark) },
      ios: { bundleId, deploymentTarget: '17.0' },
      android: {
        applicationId: bundleId,
        adaptiveIcon: {
          ...v2.android.adaptiveIcon,
          foreground: above(v2.android.adaptiveIcon.foreground),
          monochrome: above(v2.android.adaptiveIcon.monochrome),
        },
      },
      audio: {
        background: true,
        microphone: 'Hymnal listens to your guitar to tune it. Nothing is recorded or kept.',
      },
    },
  },
});
