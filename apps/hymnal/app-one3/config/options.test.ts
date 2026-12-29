/* oxlint-disable effect/noNodeBuiltinImport -- the test looks on disk for the pictures the config names. */

import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { expect, test } from 'bun:test';

import { app as v2 } from '../../vite/app';
import { oneOptions } from './options';

const options = oneOptions({ bundleId: 'given.id', argv: [] });

/** v2's pictures, from the One 3 app's folder. */
const pictures = {
  light: '../assets/icon/ios-light.png',
  dark: '../assets/icon/ios-dark.png',
  tinted: '../assets/icon/ios-tinted.png',
  foreground: '../assets/icon/android-foreground.png',
  monochrome: '../assets/icon/android-monochrome.png',
  splash: '../public/splash.png',
  splashDark: '../public/splash-dark.png',
};

test('the app takes the bundle id it is given, on iOS and Android', () => {
  expect(options).toMatchObject({
    native: { app: { ios: { bundleId: 'given.id' }, android: { applicationId: 'given.id' } } },
  });
});

test("the app is named the hymnal's proper name, v2's", () => {
  expect(v2.name).toBe('Hymnal');
  expect(options).toMatchObject({ app: { name: 'Hymnal' } });
});

test("the icon is v2's: light, dark and tinted, and Android's layers", () => {
  expect(options).toMatchObject({
    app: {
      icon: {
        ...v2.icon,
        source: pictures.light,
        dark: { ...v2.icon.dark, source: pictures.dark },
        tinted: { ...v2.icon.tinted, source: pictures.tinted },
      },
    },
    native: {
      app: {
        android: {
          adaptiveIcon: {
            ...v2.android.adaptiveIcon,
            foreground: pictures.foreground,
            monochrome: pictures.monochrome,
          },
        },
      },
    },
  });
});

test("the launch screen is v2's, light and dark", () => {
  expect(options).toMatchObject({
    native: {
      app: {
        splash: {
          ...v2.splash,
          source: pictures.splash,
          dark: { ...v2.splash.dark, source: pictures.splashDark },
        },
      },
    },
  });
});

test('every picture the config names is on disk', () => {
  const app = join(import.meta.dir, '..');
  expect(Object.values(pictures).filter((file) => !existsSync(join(app, file)))).toEqual([]);
});
