import type { OneProjectOptions } from 'one';

export default {
  routesDirectory: 'app',
  web: { defaultRenderMode: 'ssg' },
  config: { tsConfigPaths: true },
  alias: {
    web: {
      'react-native': 'react-native-web',
      'virtual:hymnal': './.one-hymnal/hymnal.js',
      'virtual:hymnal-chords': './.one-hymnal/hymnal-chords.js',
      'virtual:hymnal-timing': './.one-hymnal/hymnal-timing.js',
      'virtual:hymnal-indexes': './.one-hymnal/hymnal-indexes.js',
    },
  },
  app: { name: 'Hymnal' },
} satisfies OneProjectOptions;
