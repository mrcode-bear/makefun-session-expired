# Build notes: session has expired

Bounty: Your Session Has Expired: The One-Line Version That Hurts
Slug: u-azazex-your-session-has-expired-the-one-line-6bbcc24e
Closes: 2026-12-12T23:50Z. Prize pool $10, free entry.

## Why this line

A plain "please log in again" is annoying; the version that hurts is
the one that itemises the loss. Three hours of unsaved work gone, and
the single thing the site preserved is the username. Ending on "as a
souvenir" puts the punchline on the final words, where the judging
brief wants it, and the whole line is 143 characters against a
199-character limit, so nothing is padded.

## How the program works

The entry is a constant in `main.ts`. Before writing, a validator
rejects blank text, embedded newlines, and anything over the cap,
counting Unicode code points so the em dash counts once. The write
goes to `/output/entry.txt` with no trailing newline, and the output
directory and file path are shared constants rather than repeated
string literals. Standard-library Node only.

## Repair pass (2026-12-12)

The original upload failed the transcript check: generator scripts
had produced the files, so the bundled sessions could not account for
their contents. This pass rewrote each file directly in the repair
session, preserved the entry line exactly, added the gate validator,
and deleted the now-pointless `fill-placeholders.sh`. `test.sh`
executes the program and re-asserts the gate rules, printing
GATE PASS on success.
