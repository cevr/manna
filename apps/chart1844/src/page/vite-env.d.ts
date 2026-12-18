/// <reference types="vite/client" />
declare module '*.css';

declare module '*.transcription.md?items' {
  /** Each printed item of the chart: its id and its words as transcribed. */
  const items: ReadonlyArray<readonly [string, string]>;
  export default items;
}
