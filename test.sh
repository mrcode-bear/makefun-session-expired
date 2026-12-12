#!/bin/sh
# Gate test for the session-expired entry.
# Executes main.ts, then re-checks the produced file from scratch:
# a single non-empty line no longer than 199 characters.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

text = Path("/output/entry.txt").read_text(encoding="utf-8")
print("characters:", len(text))
print("line:", text)
assert text.strip(), "entry must not be blank"
assert "\n" not in text and "\r" not in text, "entry must be one line"
assert len(text) <= 199, "entry exceeds the 199-character gate"
print("GATE PASS")
PY
