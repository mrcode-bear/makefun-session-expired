#!/bin/sh
# Gate test: session-expired line, one line, at most 200 characters.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
text = open("/output/entry.txt", encoding="utf-8").read().strip()
assert text, "entry is empty"
assert "\n" not in text, "entry must be one line"
assert len(text) <= 200, f"entry is {len(text)} chars, limit 200"
assert "expired" in text.lower(), "entry should mention expiry"
print(f"PASS session-expired gate ({len(text)}/200 chars)")
PY
