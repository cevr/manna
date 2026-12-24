# Declared differences

Each row is a place where the Ergo port does not match the TypeScript CLI on
purpose, and the guard that holds it.

| Where                                                            | TypeScript                                           | Ergo                                                                     | Guard                                                                             |
| ---------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Help and usage text (`--help`, a usage error)                    | @effect/cli's layout                                 | std `flag`'s layout                                                      | usage steps in `suites/` compare the exit status and a non-empty stderr only      |
| A number in a reference past 10^18                               | a JavaScript number, which loses precision past 2^53 | saturates at 10^18 (`numberCap`), so it is never a real chapter or verse | the generator draws numbers below 2^53; both answers are a search or out of range |
| A Bible store that is missing or broken (`verse`, `concordance`) | a log line with the time and a stack trace on stdout | `manna: the Bible store cannot answer ...` on stderr                     | the `stores` sessions compare the exit status, 1, and a non-empty stderr          |
| No words, and no Bible store                                     | fails on the store                                   | prints the usage text                                                    | none: with a store the `empty` sessions hold the two equal                        |
