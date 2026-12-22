# Byte Golf: Sort TSV Rows by Column Two

[![make.fun · u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/atu098/byte-golf-tsv-sort/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/atu098/byte-golf-tsv-sort/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)

`main.ts` reads the one file in `$MAKEFUN_INPUT_DIR` (default `/input`),
sorts its rows ascending by the second tab-separated field in
numeric-aware order, and writes the unchanged rows, each ending in LF,
to the same id with `.out` in `$MAKEFUN_OUTPUT_DIR` (default `/output`).

How it works, and the byte trade-offs: instead of a hand-written
comparator walking both keys, each key is rewritten once by padding
every maximal digit run to 99 digits with leading zeros (`padStart`).
Rows are at most 100 characters with at least one tab, so no run
exceeds 99 digits; equal-length digit strings order lexicographically
exactly as the numbers they write, at any magnitude, and runs that
differ only in leading zeros (7, 07, 007) rewrite to the same string.
A padded run starts with `0` (code 48): every non-digit printable
character is either at most `/` (47) or at least `:` (58), so a digit
run keeps its correct side against punctuation, spaces and letters,
matching the rule that compares it by its first digit. Everything
else is left untouched, so plain string comparison of the rewritten
keys is the specified order, a key that runs out first is a prefix and
sorts first (empty keys first of all), and JavaScript's stable sort
keeps equal keys in input order. Decorating each row with its key once
costs a few bytes over recomputing keys inside the comparator but
keeps 10,000 rows fast; the final LF is dropped before splitting and
restored on join so no empty row appears. Since scoring counts the
compressed size of every file, the explanation lives here in the
README and `main.ts` keeps a single comment line.

Verify locally against the kit examples: copy one `examples/input/*.in`
into a temp dir, run
`MAKEFUN_INPUT_DIR=<in> MAKEFUN_OUTPUT_DIR=<out> node main.ts`,
and `cmp` the produced `.out` with `examples/reference/*.out`
(all five match byte for byte).
