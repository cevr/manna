# Gaps

## `std/regex` has no lookahead and no lookbehind

js-yaml's test for a plain text is `/^(?:[-+]?(?:0|[1-9][0-9_]*)…$/` and the like, and gray-matter's edges use them too. `regex.MustCompile("a(?!b)")` is refused, so `scalar.ergo` and `document.ergo` read by hand. Seen at ergo-main-651.

## std has no YAML

`read_yaml.ergo` and `write_yaml.ergo` are js-yaml 3.15.2's rules (<https://github.com/nodeca/js-yaml>, MIT) in this port's own code; `document.ergo` is gray-matter 4.0.3's (MIT). A std reader would follow YAML 1.2, and js-yaml 3 does not (`yes` is a text to it and still quoted, `017` is octal), so the port would keep its own.
