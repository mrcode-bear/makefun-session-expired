#!/bin/sh
# Local test: run main.ts and verify /output/entry.txt is 1-199 chars, one line.
set -eu
node main.ts
python3 -c "import pathlib; p=pathlib.Path('/output/entry.txt'); t=p.read_text(encoding='utf-8'); print('chars:', len(t)); print('content:', t); assert 1 <= len(t) <= 199, 'length out of gate range'; assert chr(10) not in t, 'must be exactly one line'; assert t.strip() == t and t.strip() != '', 'must not be only whitespace'; print('GATE PASS')"
