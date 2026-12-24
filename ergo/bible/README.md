# bible

`canon.ergo` is generated from `packages/core/src/bible/canon.ts` by `scripts/ergo-canon.ts`. `parse.ergo` is the reference parser's rules as a typed scanner; `ParseIsTheReference` (`reference.ergo`) checks it against the TypeScript parser's recorded answers (`testdata/parse-42.tsv`, by `parity/parse-record.ts`). `query/` reads the arguments of `verse` and `concordance`, `concordance/` is Strong's concordance and its `Lexicon` contract, and `sqlite/` is both contracts over `bible.db`.
