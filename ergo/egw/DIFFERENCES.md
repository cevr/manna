# Declared differences

## A count or id of an API record that is no whole number

- TypeScript: reads 1.5.
- Ergo: refuses it.
- Guard: the generated records hold whole numbers only.

## A paragraph record without a `para_id` or `refcode_short` key

- TypeScript: refuses it, against its own comment.
- Ergo: reads the key as no value.
- Guard: none.

## A reference number too long for an int

- TypeScript: a JavaScript number.
- Ergo: the greatest int.
- Guard: none.
