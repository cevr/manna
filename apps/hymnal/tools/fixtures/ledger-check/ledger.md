# Fixture ledger

## A. Row

| id  | part                             | v2                                | unit | check on One 3 | state |
| --- | -------------------------------- | --------------------------------- | ---- | -------------- | ----- |
| A1  | Row state, kept under `row.open` | `src/Row.tsx:8,10`                | u    | c              | open  |
| A2  | Row slide and Reduce Motion      | `src/Row.tsx:12-14`, `Row.tsx:25` | u    | c              | open  |
| A3  | Row button opens it              | `src/Row.tsx:17-23,28`            | u    | c              | open  |
| A4  | A press on a button is not a row | `src/Row.tsx:34`                  | u    | c              | open  |

## B. Tool

| id  | part        | v2                                                          | unit | check on One 3 | state |
| --- | ----------- | ----------------------------------------------------------- | ---- | -------------- | ----- |
| B1  | Tool switch | `native/tool/Tool.swift:4-6`, `native/tool/Tool.swift:9,11` | u    | c              | open  |

## Appendix 1: walk

| id  | part                           | v2                          | unit | check on One 3 | state |
| --- | ------------------------------ | --------------------------- | ---- | -------------- | ----- |
| B2  | An appendix row covers nothing | `native/tool/Tool.swift:10` | u    | c              | open  |

## Not a behaviour

- `public/manifest.webmanifest:2-3` the fixture's manifest names stand for no screen
- `native/tool/Tool.swift:10` the fixture's button stands for no control
