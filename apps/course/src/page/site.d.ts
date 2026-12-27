declare module 'virtual:course-site' {
  import type { Home } from '../content/schema.ts';

  /** The course's home file, compiled into the opening script. */
  export const home: typeof Home.Encoded;
  /** One mark of what every served file holds, in each file's address. */
  export const mark: string;
}

declare module '*.css';
