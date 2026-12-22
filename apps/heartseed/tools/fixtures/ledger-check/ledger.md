# A fixture ledger

## A. The word

| id  | part                                                           | v2                                                                         | unit | check on One 3 | state  |
| --- | -------------------------------------------------------------- | -------------------------------------------------------------------------- | ---- | -------------- | ------ |
| A1  | A word pressed: it is felt, and the voice stops after the hold | `src/word.tsx:7-8,16,19-20,22-25,30`, `native/voice/deep/Voice.swift:2-3`  | hs-a | unit test      | open   |
| A2  | What a word says                                               | `src/word.tsx:11-12`                                                       | hs-a | simulator      | open   |
| A3  | Left of the port                                               | `exact/voice.d.ts:1`, `package.json:3`, `src/left.ts:1`, `vite/first.ts:1` | hs-b | unit test      | remove |
| A4  | A word dims while pressed                                      | `src/word.tsx:30`                                                          | hs-a | unit test      | open   |

## Not a behaviour

- `src/word.tsx:21` the press's own body

## Rows held

- A: A1 bb2a74a3, A2 6ee8ddfd, A3 ba8e7464, A4 b9f51fb1
