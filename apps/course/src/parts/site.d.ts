declare module 'virtual:course-site' {
  import type { Home } from '../content/schema.ts';

  /** The workshop's home file, compiled into its opening script. */
  export const home: typeof Home.Encoded;
}

declare module 'virtual:course-front' {
  import type { Front } from '../content/schema.ts';

  /** The reader's front page, compiled into its opening script. */
  export const front: typeof Front.Encoded;
}

declare module 'virtual:course-mark' {
  /** One mark of what every served file holds, in each file's address. */
  export const mark: string;
}

declare module '*.css';
