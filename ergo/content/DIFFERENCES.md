# Declared differences

## A topics file whose `meta` has a negative generation, an empty revision or a malformed digest

- TypeScript: fails.
- Ergo: reads as no generation, or as not installed.
- Guard: none: no install writes one.

## A manifest address in a spelling only browsers repair (`https:\\github.com/x`, `https:github.com/x`)

- TypeScript: is read.
- Ergo: `manifest address is not an allowed release origin`.
- Guard: none: `ReadIsTheReference` holds the usual spellings.
