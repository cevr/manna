# Declared differences

- The digest a store is stamped with (`meta.corpus_digest`) is of the file's bytes, in both. Where SQLite wrote those bytes during the install, it is another number in Ergo, whose SQLite is another build than Bun's: a store shipped with a log of writes beside it, which is taken in first, and a dictionary that `init --force` installs again from a file that an install stamped. No release has such a digest to agree with, and nothing compares it. Guard: `parity/init-packaged.ts` compares every other row of a store shipped with a log.
- A failure is worded in one line on standard error, where the TypeScript CLI logs its stack. Guard: the `fails` steps of `parity/suites/init*.ts`.
