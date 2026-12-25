# Gaps

## The native compiler overflows its stack on this driver

`ergo-self build -o x ./cmd/egw-text` ends in `fatal error: stack overflow` of the compiler, with no line of the program named. A driver of the two readers alone (`nodes` and `definition`) built at a866168bdf, as an image of 1,426,578 bytes, and gave the same answers. The smallest program that shows the overflow is not found. Seen at 5b4af7e2ab.

## Reading a JSON string is slow beside the HTML reader

Of the 2.2 s the driver takes for 623,910 Webster definitions (174 MB of questions), 1.3 s is `json.Decode` of the questions. Shown by the driver's `kinds` question over the same texts, which reads no HTML. Measured at a866168bdf.
