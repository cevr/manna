# Declared differences

## Where the account comes from

- TypeScript: the environment, else what the build put into the binary from `packages/cli/.env`.
- Ergo: the environment, else that same file, read at each run beside the TypeScript CLI that `manna-ts` leads to. Nothing of it is in the binary, so a copy of the binary holds no secret. A change to the file counts without a build.
- Guard: `SettingsAreTheEnvironmentsFirst`; the `nobody` session of `egw-catalog` for an account that is set and empty.

## A failure's words

- TypeScript: a log line with the time and a stack trace on stdout.
- Ergo: `manna: …` on stderr. What was logged before it, and the words kept in the store, are the same.
- Guard: `fails` steps compare the exit status and all that was printed before; the store's rows are compared whole.

## The token file that cannot be written

- TypeScript: a defect with a stack trace.
- Ergo: `manna: the library cannot answer: cannot write …`. Both end with status 1 and ask for no book.
- Guard: none.

## How the library is reached

- TypeScript: Bun's `fetch`, which keeps connections open and asks for `gzip, deflate, br, zstd`.
- Ergo: a run of curl for each request, which asks for gzip alone. The address, the method, the body and the other headers are the same. The account and the token go to curl's standard input, never on its command line.
- Guard: the requests that the fixture library of `parity/egw-library.ts` was asked are compared, and `TheAddressIsTheLastArgument`.
