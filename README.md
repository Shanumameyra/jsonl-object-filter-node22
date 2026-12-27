# JSONL Object Filter (Node 22)

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/Shanumameyra/jsonl-object-filter-node22/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/Shanumameyra/jsonl-object-filter-node22/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program (`main.ts`) that filters a JSON Lines file, keeping only
the lines that are exactly one JSON object per RFC 8259.

It reads the single `/input/<id>.in` file (or `$MAKEFUN_INPUT_DIR` under the
local process driver) and writes each passing line's original bytes,
unchanged and in input order, followed by one LF, to `/output/<id>.out`.
A line ends at LF and nowhere else, so a CR stays part of its line and a
final line without an LF is still handled. Arrays, strings, numbers,
booleans, `null`, malformed JSON and blank lines are dropped. When nothing
passes, an empty output file is still written.

Validation uses `JSON.parse`, which implements the RFC 8259 grammar
exactly; lines that cannot open an object after JSON white space are
skipped without parsing. No dependencies, standard library only.
