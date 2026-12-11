declare namespace NodeJS {
  interface ProcessEnv {
    /** The repository the app was built from, set by `scripts/build.ts`; its `inbox/` is the default inbox. */
    ONE_PUBLIC_SLATE_REPO?: string;
  }
}
