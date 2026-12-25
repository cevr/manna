# Declared differences

## The names of attributes in SVG and MathML

- cheerio: `viewbox` becomes `viewBox`.
- Ergo: small letters, as in HTML. `xlink:href` is `href` in both.
- Guard: `parity/html-trees-record.ts` records names in small letters. No command reads such a name.

## parse5's own departures from the Standard

cheerio 1.2.0 uses parse5 7.3.0, so this package follows it, not the Standard, in these:

- A `<template>` does not end the scope of a table, so an end tag inside it can close a table outside it.
- An end tag that names one element to spare also closes open table parts.
- An end tag that no rule names closes an SVG or MathML element of that name.
- The scope of a `<select>` passes over SVG and MathML elements.
- A run of U+0000 inside SVG or MathML is one U+FFFD.

Guard: `TreesAreParse5s`, on 1,500 documents of each of two seeds. While it was written, 40,000 more documents of two other seeds gave no difference.
