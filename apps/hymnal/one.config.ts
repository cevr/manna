import type { OneProjectOptions } from 'one';

export default {
  routesDirectory: 'app',
  web: { defaultRenderMode: 'ssg' },
  config: { tsConfigPaths: true },
  alias: {
    web: {
      'react-native': 'react-native-web',
      '~/key-value': './vite/key-value.one3.js',
      '~/audio-session': './vite/audio-session.one3.js',
      'virtual:hymnal': './.one-hymnal/hymnal.js',
      'virtual:hymnal-chords': './.one-hymnal/hymnal-chords.js',
      'virtual:hymnal-timing': './.one-hymnal/hymnal-timing.js',
      'virtual:hymnal-indexes': './.one-hymnal/hymnal-indexes.js',
    },
  },
  app: { name: 'Hymnal' },
  native: {
    reactNative: true,
    app: {
      ios: { bundleId: 'im.cvr.hymnal', deploymentTarget: '17.0' },
      audio: {
        background: true,
        microphone: 'Hymnal listens to your guitar to tune it. Nothing is recorded or kept.',
      },
    },
  },
} satisfies OneProjectOptions;
