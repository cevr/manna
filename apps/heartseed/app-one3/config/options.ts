import { fileURLToPath } from 'node:url';

import type { OneProjectOptions } from 'one';

import { app as v2 } from '../../vite/app';
import { generated } from '../../vite/one3-gen';
import { BESIDE } from './beside';
import { jsExtensionBrowserSources } from './js-extension';

/** The workspace sources the app reads whose imports carry a `.js` extension (`js-extension.ts`). */
const jsExtensionDirs = [
  fileURLToPath(new URL('../../../../packages/core/src/bible', import.meta.url)),
];

/** The bundled texts' files (`bun vite/one3-gen.ts`), read in place of v2's virtual modules. */
const replaced = Object.fromEntries(
  Object.entries(generated).map(([name, [, file]]) => [name, `../.one-heartseed/${file}`]),
);

/** The React modules the app and One's web code import, each the workspace's own, so a page is never drawn with two Reacts. */
const projectReact = Object.fromEntries(
  ['react', 'react-dom', 'react-dom/client', 'react-dom/server.edge'].map((name) => [name, name]),
);

/** A picture v2's manifest (`vite/app.ts`) names from `apps/heartseed`, named from this app's folder, where One reads it. */
const above = (file: string) => file.replace(/^\.\//, '../');

const face = <A extends { readonly source: string }>(of: A) => ({
  ...of,
  source: above(of.source),
});

/** Whether `argv`, One's own, builds the app for a phone (`one build --target ios`), not for a simulator, the web or the dev server. */
const forPhone = (argv: ReadonlyArray<string>) =>
  argv[2] === 'build' && argv[argv.indexOf('--target') + 1] === 'ios';

/** v2's name and bundle id, or, for a phone, the ones beside them. */
const identity = (argv: ReadonlyArray<string>) =>
  (forPhone(argv) && BESIDE) || { name: v2.name, bundleId: v2.ios.bundleId };

/** Whether `argv` starts the dev server. */
const isDevServer = (argv: ReadonlyArray<string>) => argv[2] === 'dev';

/** The module that says whether the build is a development one (`virtual.d.ts`). */
const buildModule = (argv: ReadonlyArray<string>) => {
  if (isDevServer(argv)) return './live/build/dev.ts';
  return './live/build/release.ts';
};

/**
 * Every option One, run as `argv`, builds the app with. The icon, the launch screen and the
 * least iOS are v2's (`vite/app.ts`), and so are the name and the bundle id
 * but in the device build, which stands beside v2. Only the dev server gets
 * the browser's `.js` resolver; `one build` needs none.
 */
export const oneOptions = (argv: ReadonlyArray<string>): OneProjectOptions => {
  const { name, bundleId } = identity(argv);
  const modules = { ...replaced, 'virtual:heartseed-build': buildModule(argv) };
  return {
    routesDirectory: 'routes',
    web: { defaultRenderMode: 'spa' },
    config: { tsConfigPaths: true },
    alias: { web: { ...modules, ...projectReact }, native: modules },
    ...(isDevServer(argv) && {
      bun: { plugins: [jsExtensionBrowserSources(jsExtensionDirs)] },
    }),
    app: {
      name,
      scheme: 'heartseed',
      icon: { ...face(v2.icon), dark: face(v2.icon.dark), tinted: face(v2.icon.tinted) },
    },
    native: {
      reactNative: false,
      app: {
        splash: { ...face(v2.splash), dark: face(v2.splash.dark) },
        ios: { bundleId, deploymentTarget: v2.ios.deploymentTarget },
        android: {
          applicationId: bundleId,
          adaptiveIcon: {
            ...v2.android.adaptiveIcon,
            foreground: above(v2.android.adaptiveIcon.foreground),
            monochrome: above(v2.android.adaptiveIcon.monochrome),
          },
        },
      },
    },
  };
};
